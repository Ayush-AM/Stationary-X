import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { getToken } from '@/utils/tokenStorage';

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
    const token = await getToken();
    if (!token) {
      console.error('No token found');
      setLoading(false);
      return;
    }
    
    try {
      const response = await fetch('https://stationaryx-bd.onrender.com/api/v1/address', {
        headers: {
          'Authorization': `${token}`,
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

  const handleEditAddress = (address: Address) => {
    router.push({
      pathname: '/add-address',
      params: {
        editMode: 'true',
        addressId: address.id,
        line1: address.line1,
        line2: address.line2,
        city: address.city,
        state: address.state,
        pin: address.pin
      }
    });
  };

  const handleDeleteAddress = (addressId: string) => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to delete this address?',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteAddress(addressId)
        }
      ]
    );
  };

  const deleteAddress = async (addressId: string) => {
    const token = await getToken();
    if (!token) {
      Alert.alert('Error', 'Authentication token not found');
      return;
    }
    
    try {
      const response = await fetch('https://stationaryx-bd.onrender.com/api/v1/address', {
        method: 'DELETE',
        headers: {
          'Authorization': ` ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          addressId: addressId
        })
      });
      
      if (response.ok) {
        Alert.alert('Success', 'Address deleted successfully!');
        fetchAddresses();
      } else {
        const errorText = await response.text();
        Alert.alert('Error', errorText || 'Failed to delete address');
      }
    } catch (error) {
      console.error('Failed to delete address:', error);
      Alert.alert('Error', 'Network error. Please try again.');
    }
  };

  const setDefaultAddress = async (addressId: string) => {
    const token = await getToken();
    if (!token) {
      Alert.alert('Error', 'Authentication token not found');
      return;
    }
    
    try {
      const response = await fetch('https://stationaryx-bd.onrender.com/api/v1/default-address', {
        method: 'PATCH',
        headers: {
          'Authorization': token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          addressId: addressId
        })
      });
      
      if (response.ok) {
        Alert.alert('Success', 'Default address updated successfully!');
        fetchAddresses();
      } else {
        const errorText = await response.text();
        Alert.alert('Error', errorText || 'Failed to set default address');
      }
    } catch (error) {
      console.error('Failed to set default address:', error);
      Alert.alert('Error', 'Network error. Please try again.');
    }
  };

  const renderAddress = ({ item }: { item: Address }) => (
    <View className="bg-gray-50 p-4 mb-3 rounded-lg">
      <View className="flex-row justify-between items-start">
        <View className="flex-1">
          <Text className="text-base font-semibold text-gray-900">{item.line1}</Text>
          {item.line2 && <Text className="text-sm text-gray-600">{item.line2}</Text>}
          <Text className="text-sm text-gray-600">{item.city}, {item.state} - {item.pin}</Text>
          <View className="mt-2 flex-row items-center">
            {item.isDefault ? (
              <Text className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">Default</Text>
            ) : (
              <TouchableOpacity 
                onPress={() => setDefaultAddress(item.id)}
                className="bg-blue-500 px-3 py-1 rounded"
              >
                <Text className="text-xs text-white font-medium">Set as Default</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        <View className="flex-row ml-2">
          <TouchableOpacity className="p-2" onPress={() => handleEditAddress(item)}>
            <Feather name="edit-2" size={18} color="#6b7280" />
          </TouchableOpacity>
          <TouchableOpacity className="p-2" onPress={() => handleDeleteAddress(item.id)}>
            <Feather name="trash-2" size={18} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>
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
