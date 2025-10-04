import { View, Text, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState, useEffect } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { getToken, saveData, getData } from '@/utils/tokenStorage';

type ScheduledOrder = {
  id: string;
  totalCents: number;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
  scheduledFor: string;
  deliverySlot: string;
  createdAt: string;
  slotDetails?: any;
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

const fetchSlotDetails = async (date: string) => {
  const token = await getToken();
  if (!token) return null;

  try {
    const response = await fetch(`https://stationaryx-bd.onrender.com/api/v1/slots/${date}`, {
      method: 'GET',
      headers: {
        'Authorization': token,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error('Failed to fetch slot details:', error);
  }
  return null;
};

const fetchOrderById = async (orderId: string): Promise<ScheduledOrder | null> => {
  const token = await getToken();
  if (!token) {
    throw new Error('No authentication token found');
  }

  // --- FIX IS HERE ---
  // The URL now correctly uses the orderId variable
  const response = await fetch(`https://stationaryx-bd.onrender.com/api/v1/orders/${orderId}`, {
    method: 'GET',
    headers: {
      'Authorization': token,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const orderData = await response.json();
  
  // Fetch slot details if scheduledFor exists
  if (orderData.scheduledFor) {
    const scheduledDate = new Date(orderData.scheduledFor).toISOString().split('T')[0];
    const slotDetails = await fetchSlotDetails(scheduledDate);
    orderData.slotDetails = slotDetails;
  }
  
  return orderData;
};

const fetchScheduledOrders = async (): Promise<ScheduledOrder[]> => {
  const token = await getToken();
  if (!token) {
    throw new Error('No authentication token found');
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
  
  if (data.success && data.orders) {
    // Filter orders with status "SCHEDULED"
    const scheduledOrders = data.orders.filter((order: any) => order.status === 'SCHEDULED');
    
    // Store scheduled order IDs in secure storage
    const scheduledOrderIds = scheduledOrders.map((order: any) => order.id);
    await saveData('scheduledOrderIds', JSON.stringify(scheduledOrderIds));
    
    // Fetch detailed data for each scheduled order
    const detailedOrders = await Promise.all(
      scheduledOrderIds.map(async (orderId: string) => {
        try {
          return await fetchOrderById(orderId);
        } catch (error) {
          console.error(`Failed to fetch order ${orderId}:`, error);
          return null;
        }
      })
    );
    
    return detailedOrders.filter((order): order is ScheduledOrder => order !== null);
  }
  
  return [];
};

export default function ScheduledOrders() {
  // State to hold the list of orders
  const [orders, setOrders] = useState<ScheduledOrder[]>([]);
  // State to manage loading status
  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState(false);

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      setError(false);
      const data = await fetchScheduledOrders();
      setOrders(data);
    } catch (err) {
      console.error('Failed to fetch scheduled orders:', err);
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  useFocusEffect(
    useCallback(() => {
      // Refresh orders when screen comes into focus
      loadOrders();
      
      const onBackPress = () => {
        router.push('/Profile');
        return true;
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [])
  );

  const renderOrderItem = ({ item }: { item: ScheduledOrder }) => {
  const scheduledDate = new Date(item.scheduledFor).toLocaleDateString();
  const totalAmount = (item.totalCents / 100).toFixed(2);
  const itemCount = item.items.reduce((sum, orderItem) => sum + orderItem.qty, 0);
  const firstProductName = item.items[0]?.product?.name || 'Unknown Product';
  
  // Use slot details if available, otherwise fallback to deliverySlot
  const slotInfo = item.slotDetails && item.slotDetails.startTime && item.slotDetails.endTime ? 
    `${item.slotDetails.startTime} - ${item.slotDetails.endTime}` : 
    item.deliverySlot;
  
  return (
    <View className="bg-white p-4 rounded-xl mb-3 border border-gray-100">
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1">
          <Text className="text-base font-bold text-gray-800">{firstProductName}</Text>
          <Text className="text-sm text-gray-500">Order #{item.id.slice(-8)}</Text>
          <Text className="text-sm text-gray-500">{itemCount} items • ${totalAmount}</Text>
        </View>
        <View className="items-end">
          <Text className="text-sm font-medium text-blue-600">{item.status}</Text>
          <Text className="text-xs text-gray-500">{item.paymentStatus}</Text>
        </View>
      </View>
      
      <View className="flex-row justify-between items-center mt-3 pt-3 border-t border-gray-100">
        <View>
          <Text className="text-sm text-gray-600">Scheduled for</Text>
          <Text className="text-sm font-medium text-gray-800">{scheduledDate}</Text>
          <Text className="text-xs text-gray-500">{slotInfo}</Text>
        </View>
        <TouchableOpacity 
          className="bg-red-600 px-6 py-2.5 rounded-lg"
          onPress={() => router.push(`/scheduled-order-details?id=${item.id}`)}
        >
          <Text className="text-base font-medium text-white">Reschedule</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

  
const renderContent = () => {
    if (isLoading) {
      return (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#ef4444" />
          <Text className="text-gray-600 mt-2">Loading scheduled orders...</Text>
        </View>
      );
    }
    
    if (error) {
      return (
        <View className="flex-1 justify-center items-center">
          <Text className="text-lg text-red-600 mb-4">Failed to load orders</Text>
          <TouchableOpacity 
            className="bg-red-600 px-6 py-3 rounded-lg"
            onPress={loadOrders}
          >
            <Text className="text-white font-bold">Retry</Text>
          </TouchableOpacity>
        </View>
      );
    }
    
    return (
      <FlatList
        data={orders}
        renderItem={renderOrderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center py-20">
            <Feather name="calendar" size={48} color="#9CA3AF" />
            <Text className="text-lg text-gray-600 mt-4">No scheduled orders</Text>
            <Text className="text-sm text-gray-500 mt-2 text-center">Your upcoming orders will appear here</Text>
          </View>
        }
      />
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.push('/Profile')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center mr-6">
          Scheduled Orders
        </Text>
      </View>

      {/* Dynamic Content Area */}
      <View className="flex-1 px-6 pt-6">
        <Text className="text-2xl font-bold mb-6">Upcoming</Text>
        {renderContent()}
      </View>
    </SafeAreaView>
  );
}