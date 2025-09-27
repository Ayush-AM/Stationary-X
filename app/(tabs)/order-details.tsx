// In app/order-details.tsx

import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import React, { useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { BackHandler } from 'react-native';

// Mock data for a single order's details
const orderDetails = {
  orderNumber: '#23456789',
  date: 'May 20, 2023',
  total: '$35.50',
  paymentMethod: 'Credit/Debit Card',
  status: 'Completed',
  items: [
    { 
      id: '1', 
      name: 'Notebook', 
      quantity: 1, 
      price: '$10.00', 
      image: require('@/assets/images/sn.png') // Replace with your actual image path
    },
    { 
      id: '2', 
      name: 'Pens', 
      quantity: 2, 
      price: '$5.00', 
      image: require('@/assets/images/bpp.png') // Replace with your actual image path
    },
    { 
      id: '3', 
      name: 'Backpack', 
      quantity: 1, 
      price: '$15.50', 
      image: require('@/assets/images/df.png') // Replace with your actual image path
    },
  ],
  deliveryAddress: '123 University Ave, Anytown, USA',
  deliveryMethod: 'Standard Delivery',
};

// A reusable component for info sections
const InfoRow = ({ label, value }: { label: string, value: string }) => (
  <View>
    <Text className="text-sm text-gray-500 mb-1">{label}</Text>
    <Text className="text-base font-medium text-black">{value}</Text>
  </View>
);

export default function OrderDetails() {
  // Handle hardware back button
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        router.push('/order-history');
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription?.remove();
    }, [])
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-200">
        <TouchableOpacity onPress={() => router.push('/order-history')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">Order Details</Text>
        <View className="w-6" />
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
        <View className="p-4 bg-white">
          <Text className="text-lg font-bold text-black mb-4">
            Order {orderDetails.orderNumber}
          </Text>

          <View className="border-b border-gray-200" />
          
          <View className="flex-row justify-between py-4">
            <InfoRow label="Order" value={orderDetails.date} />
            <InfoRow label="Total" value={orderDetails.total} />
          </View>
          
          <View className="border-b border-gray-200" />
          
          <View className="flex-row justify-between pt-4">
            <InfoRow label="Payment" value={orderDetails.paymentMethod} />
            <InfoRow label="Status" value={orderDetails.status} />
          </View>
        </View>

        {/* Items Section */}
        <View className="mt-3 p-4 bg-white">
          <Text className="text-lg font-bold text-black mb-4">Items</Text>
          {orderDetails.items.map((item, index) => (
            <View key={item.id} className={`flex-row items-center ${index !== orderDetails.items.length - 1 ? 'mb-4' : ''}`}>
              <Image 
                source={item.image} 
                className="w-14 h-14 rounded-lg bg-orange-50"
                resizeMode="contain"
              />
              <View className="flex-1 ml-4">
                <Text className="text-base font-medium text-black">{item.name}</Text>
                <Text className="text-sm text-gray-500">
                  {item.quantity}x ${parseFloat(item.price.replace('$', '')).toFixed(2)}
                </Text>
              </View>
              <Text className="text-base font-semibold text-black">${(item.quantity * parseFloat(item.price.replace('$', ''))).toFixed(2)}</Text>
            </View>
          ))}
        </View>

        {/* Delivery Section */}
        <View className="mt-3 p-4 bg-white">
          <Text className="text-lg font-bold text-black mb-4">Delivery</Text>
          <View className="border-b border-gray-200" />
          <View className="flex-row justify-between pt-4">
            <InfoRow label="Delivery Address" value={orderDetails.deliveryAddress} />
            <InfoRow label="Delivery Method" value={orderDetails.deliveryMethod} />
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