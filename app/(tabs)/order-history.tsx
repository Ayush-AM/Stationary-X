import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons'; // Import an icon library

// Mock data to simulate a list of past orders
// In a real app, you would fetch this from an API
const pastOrders = [
  {
    id: '1',
    orderNumber: '#20231115-001',
    date: 'Nov 15, 2023',
    total: '$25.50',
    imageUrl: 'https://i.imgur.com/gAmf5gU.png', // Placeholder image
  },
  {
    id: '2',
    orderNumber: '#20231028-002',
    date: 'Oct 28, 2023',
    total: '$18.75',
    imageUrl: 'https://i.imgur.com/e225iR1.png', // Placeholder image
  },
  {
    id: '3',
    orderNumber: '#20230912-003',
    date: 'Sep 12, 2023',
    total: '$32.00',
    imageUrl: 'https://i.imgur.com/mKe2w2J.png', // Placeholder image
  },
  {
    id: '4',
    orderNumber: '#20230805-004',
    date: 'Aug 5, 2023',
    total: '$12.99',
    imageUrl: 'https://i.imgur.com/F325G5W.png', // Placeholder image
  },
];

type OrderItem = {
  id: string;
  orderNumber: string;
  date: string;
  total: string;
  imageUrl: string;
};

export default function OrderHistory() {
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

  // This function defines how each item in the list should look
const renderOrderItem = ({ item }: { item: OrderItem }) => (
  <TouchableOpacity
    className="flex-row items-center p-4"
    onPress={() => console.log('Order selected:', item.id)}
  >
    <Image 
      source={{ uri: item.imageUrl }} 
      className="w-16 h-16 rounded-lg mr-4 bg-gray-100" 
    />

    <View className="flex-1">
      <Text className="text-base font-bold text-gray-800">Order {item.orderNumber}</Text>
      <Text className="text-sm text-gray-500 mt-1">Date: {item.date}</Text>
      <Text className="text-sm text-gray-500">Total: {item.total}</Text>
    </View>

    <Feather name="chevron-right" size={24} color="#9CA3AF" />
  </TouchableOpacity>
);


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
      <FlatList
        data={pastOrders}
        renderItem={renderOrderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: 8 }}
      />
    </SafeAreaView>
  );
}