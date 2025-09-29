import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { getToken } from '@/utils/tokenStorage';

type OrderItem = {
  id: string;
  totalCents: number;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
  scheduledFor: string;
  deliverySlot: string;
  createdAt: string;
  items: {
    id: string;
    qty: number;
    priceCents: number;
    product: {
      id: string;
      name: string;
      images: string[];
      category: string;
    };
  }[];
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    pin: string;
  };
};

export default function OrderHistory() {
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(false);
      
      const token = await getToken();
      if (!token) {
        setError(true);
        return;
      }

      const response = await fetch('https://stationaryx-bd.onrender.com/api/v1/orders/my', {
        method: 'GET',
        headers: {
          'Authorization': token,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Orders data:', data);
      
      // Handle the API response structure
      if (data.success && data.orders) {
        setOrders(data.orders);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        router.push('/Profile');
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription?.remove();
    }, [])
  );

  const renderOrderItem = ({ item }: { item: OrderItem }) => {
  const firstProductImage = item.items[0]?.product?.images[0] || '';
  const totalAmount = (item.totalCents / 100).toFixed(2);
  const orderDate = new Date(item.createdAt).toLocaleDateString();
  const firstProductName = item.items[0]?.product?.name || 'Unknown Product';
  
  return (
    <TouchableOpacity
      className="flex-row items-center p-4 border-b border-gray-100"
      onPress={() => router.push(`/order-details?id=${item.id}`)}
    >
      <Image 
        source={{ uri: firstProductImage }} 
        className="w-16 h-16 rounded-lg mr-4 bg-gray-100" 
      />

      <View className="flex-1">
        <Text className="text-base font-bold text-gray-800">{firstProductName}</Text>
        <Text className="text-sm text-gray-500 mt-1">Order #{item.id.slice(-8)}</Text>
        <Text className="text-sm text-gray-500">Date: {orderDate}</Text>
        <Text className="text-sm text-gray-500">Total: ${totalAmount}</Text>
        <Text className="text-xs text-blue-600 mt-1">{item.status} • {item.paymentStatus}</Text>
      </View>

      <Feather name="chevron-right" size={24} color="#9CA3AF" />
    </TouchableOpacity>
  );
};


  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.push('/Profile')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-xl font-bold">Order History</Text>
        <TouchableOpacity>
          <Feather name="calendar" size={22} color="black" />
        </TouchableOpacity>
      </View>

      {/* Orders List */}
      {loading ? (
        <View className="flex-1 justify-center items-center">
          <Text className="text-lg text-gray-600">Loading orders...</Text>
        </View>
      ) : error ? (
        <View className="flex-1 justify-center items-center">
          <Text className="text-lg text-red-600">Failed to load orders</Text>
          <TouchableOpacity 
            className="mt-4 bg-red-600 px-6 py-3 rounded-lg"
            onPress={fetchOrders}
          >
            <Text className="text-white font-bold">Retry</Text>
          </TouchableOpacity>
        </View>
      ) : orders.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <Text className="text-lg text-gray-600">No orders found</Text>
          <Text className="text-sm text-gray-500 mt-2">Your order history will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          renderItem={renderOrderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingVertical: 8 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}