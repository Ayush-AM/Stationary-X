// In app/order-details.tsx

import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { BackHandler } from 'react-native';
import { getToken } from '@/utils/tokenStorage';

type OrderDetails = {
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
      description: string;
    };
  }[];
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    pin: string;
  };
  user: {
    name: string;
    email: string;
    phone: string;
  };
  shop: {
    name: string;
    contactPhone: string;
  };
};

// A reusable component for info sections
const InfoRow = ({ label, value }: { label: string, value: string }) => (
  <View>
    <Text className="text-sm text-gray-500 mb-1">{label}</Text>
    <Text className="text-base font-medium text-black">{value}</Text>
  </View>
);

export default function OrderDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      if (!id) return;
      
      try {
        const token = await getToken();
        if (!token) {
          setError(true);
          return;
        }

        const response = await fetch(`https://stationaryx-bd.onrender.com/api/v1/orders/${id}`, {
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
        console.log('Order details:', data);
        setOrderDetails(data);
      } catch (err) {
        console.error('Error fetching order details:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [id]);

  // Handle hardware back button
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        router.push('/(tabs)/order-history');
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription?.remove();
    }, [])
  );

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center items-center">
          <Text className="text-lg">Loading order details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !orderDetails) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center items-center">
          <Text className="text-lg text-red-600">Failed to load order details</Text>
          <TouchableOpacity 
            className="mt-4 bg-red-600 px-6 py-3 rounded-lg"
            onPress={() => router.push('/(tabs)/order-history')}
          >
            <Text className="text-white font-bold">Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const totalAmount = (orderDetails.totalCents / 100).toFixed(2);
  const orderDate = new Date(orderDetails.createdAt).toLocaleDateString();
  const scheduledDate = new Date(orderDetails.scheduledFor).toLocaleDateString();
  const fullAddress = `${orderDetails.address.line1}, ${orderDetails.address.line2}, ${orderDetails.address.city}, ${orderDetails.address.state} ${orderDetails.address.pin}`;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-200">
        <TouchableOpacity onPress={() => router.push('/(tabs)/order-history')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">Order Details</Text>
        <View className="w-6" />
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
        <View className="p-4 bg-white">
          <Text className="text-lg font-bold text-black mb-4">
            Order #{orderDetails.id.slice(-8)}
          </Text>

          <View className="border-b border-gray-200" />
          
          <View className="flex-row justify-between py-4">
            <InfoRow label="Order Date" value={orderDate} />
            <InfoRow label="Total" value={`$${totalAmount}`} />
          </View>
          
          <View className="border-b border-gray-200" />
          
          <View className="flex-row justify-between pt-4">
            <InfoRow label="Payment" value={orderDetails.paymentMethod} />
            <InfoRow label="Status" value={`${orderDetails.status} • ${orderDetails.paymentStatus}`} />
          </View>
          
          <View className="border-b border-gray-200" />
          
          <View className="flex-row justify-between pt-4">
            <InfoRow label="Scheduled For" value={scheduledDate} />
            <InfoRow label="Delivery Slot" value={orderDetails.deliverySlot} />
          </View>
        </View>

        {/* Items Section */}
        <View className="mt-3 p-4 bg-white">
          <Text className="text-lg font-bold text-black mb-4">Items</Text>
          {orderDetails.items.map((item, index) => {
            const itemPrice = (item.priceCents / 100).toFixed(2);
            const totalItemPrice = (item.qty * item.priceCents / 100).toFixed(2);
            return (
              <View key={item.id} className={`flex-row items-center ${index !== orderDetails.items.length - 1 ? 'mb-4' : ''}`}>
                <Image 
                  source={{ uri: item.product.images[0] || '' }} 
                  className="w-14 h-14 rounded-lg bg-gray-100"
                  resizeMode="contain"
                />
                <View className="flex-1 ml-4">
                  <Text className="text-base font-medium text-black">{item.product.name}</Text>
                  <Text className="text-sm text-gray-500">
                    {item.qty}x ${itemPrice}
                  </Text>
                  <Text className="text-xs text-gray-400">{item.product.category}</Text>
                </View>
                <Text className="text-base font-semibold text-black">${totalItemPrice}</Text>
              </View>
            );
          })}
        </View>

        {/* Delivery Section */}
        <View className="mt-3 p-4 bg-white">
          <Text className="text-lg font-bold text-black mb-4">Delivery & Contact</Text>
          <View className="space-y-4">
            <InfoRow label="Delivery Address" value={fullAddress} />
            <InfoRow label="Shop" value={orderDetails.shop.name} />
            <InfoRow label="Shop Contact" value={orderDetails.shop.contactPhone} />
            <InfoRow label="Customer" value={`${orderDetails.user.name} (${orderDetails.user.phone})`} />
          </View>
        </View>

        {/* Action Buttons */}
        <View className="px-4 mt-6">
          <TouchableOpacity className="bg-red-600 py-4 rounded-full items-center justify-center mb-3">
            <Text className="text-white text-base font-bold">Reorder</Text>
          </TouchableOpacity>
          <View className="flex-row space-x-3">
            <TouchableOpacity className="flex-1 bg-gray-200 py-4 rounded-full items-center justify-center">
              <Text className="text-black text-base font-bold">Contact Support</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-gray-200 py-4 rounded-full items-center justify-center">
              <Text className="text-black text-base font-bold">Report Issue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}