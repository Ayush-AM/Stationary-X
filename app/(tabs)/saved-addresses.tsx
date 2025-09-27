import { View, Text, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';

interface Address {
  id: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pin: string;
  coords: string;
  userId: string;
  shopId: string | null;
  isDefault: boolean;
}

export default function SavedAddresses() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      fetchAddresses();
      
      const onBackPress = () => {
        router.push('/Profile');
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription?.remove();
    }, [])
  );

  const fetchAddresses = async () => {
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZDY4Y2Y5Y2FkMjBiZWY5YTYzODgxMCIsImlhdCI6MTc1ODg5Mjg1NywiZXhwIjoxNzU4OTc5MjU3fQ.Njznmu8y-wxQKUo2CaFjro3sTWT24OdIegeAwfW5U1Q';
    
    try {
      const response = await fetch('https://stationaryx-bd.onrender.com/api/v1/address', {
        headers: {
          'Authorization': token,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setAddresses(data.address);
      }
    } catch (error) {
      console.error('Failed to fetch addresses:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderAddress = ({ item }: { item: Address }) => (
    <View className="bg-gray-50 p-4 mb-3 rounded-lg">
      <Text className="text-base font-semibold text-gray-900">{item.line1}</Text>
      {item.line2 && <Text className="text-sm text-gray-600">{item.line2}</Text>}
      <Text className="text-sm text-gray-600">{item.city}, {item.state} - {item.pin}</Text>
      {item.isDefault && (
        <View className="mt-2">
          <Text className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded self-start">Default</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-4 pt-2.5 pb-2.5">
        <TouchableOpacity onPress={() => router.push('/Profile')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">Saved Addresses</Text>
        <View className="w-6" />
      </View>
      
      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#ef4444" />
        </View>
      ) : addresses.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <Text className="text-lg text-gray-500">No addresses saved yet</Text>
        </View>
      ) : (
        <FlatList
          data={addresses}
          renderItem={renderAddress}
          keyExtractor={(item) => item.id}
          className="flex-1 px-4 pt-4"
          showsVerticalScrollIndicator={false}
        />
      )}

      <View className="px-6 pb-6">
        <TouchableOpacity
          onPress={() => router.push('/add-address')}
          className="bg-red-500 py-4 rounded-lg"
        >
          <Text className="text-white font-semibold text-lg text-center">Add New Address</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
