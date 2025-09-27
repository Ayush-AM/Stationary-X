import { View, Text, TextInput, TouchableOpacity, Switch, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import React, { useState, useCallback, useEffect } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { getToken } from '@/utils/tokenStorage';

interface AddressRequest {
  line1: string;
  line2: string;
  city: string;
  state: string;
  pin: string;
}

export default function AddAddress() {
  const params = useLocalSearchParams();
  const isEditMode = params.editMode === 'true';
  const addressId = params.addressId as string;
  
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [isDefault, setIsDefault] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      setLine1(params.line1 as string || '');
      setLine2(params.line2 as string || '');
      setCity(params.city as string || '');
      setState(params.state as string || '');
      setZipCode(params.pin as string || '');
    } else {
      setLine1('');
      setLine2('');
      setCity('');
      setState('');
      setZipCode('');
      setIsDefault(false);
    }
  }, [addressId]);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        router.push('/saved-addresses');
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription?.remove();
    }, [])
  );

  const handleSaveAddress = async () => {
    if (!line1 || !city || !state || !zipCode) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    setLoading(true);
    const token = await getToken();
    if (!token) {
      Alert.alert('Error', 'Authentication token not found');
      setLoading(false);
      return;
    }
    
    const addressData: AddressRequest = {
      line1,
      line2,
      city,
      state,
      pin: zipCode
    };

    try {
      const url = isEditMode 
        ? `https://stationaryx-bd.onrender.com/api/v1/address/${addressId}`
        : 'https://stationaryx-bd.onrender.com/api/v1/address';
      
      const method = isEditMode ? 'PATCH' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(addressData)
      }).then(response => {
        if (response.ok) {
          const successMessage = isEditMode ? 'Address updated successfully!' : 'Address added successfully!';
          Alert.alert('Success', successMessage);
          router.push('/saved-addresses');
        } else {
          return response.text().then(errorText => {
            Alert.alert('Error', errorText || 'Failed to save address');
          });
        }
      });
    } catch (error) {
      console.error('Error saving address:', error);
      Alert.alert('Error', 'Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-4 pt-2.5 pb-2.5">
        <TouchableOpacity onPress={() => router.push('/saved-addresses')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">{isEditMode ? 'Edit Address' : 'Add Address'}</Text>
        <View className="w-6" />
      </View>

      <View className="flex-1 px-6 mt-4">
        {/* <Text className="text-lg text-black mb-1">Recipient Name</Text>
        <TextInput
          value={recipientName}
          onChangeText={setRecipientName}
          className="bg-gray-100 rounded-md p-3 mb-4"
        /> */}

        <Text className="text-lg text-black mb-1">Line 1</Text>
        <TextInput
          value={line1}
          onChangeText={setLine1}
          className="bg-gray-100 rounded-md p-3 mb-4"
        />

        <Text className="text-lg text-black mb-1">Line 2 (optional)</Text>
        <TextInput
          value={line2}
          onChangeText={setLine2}
          className="bg-gray-100 rounded-md p-3 mb-4"
        />

        <Text className="text-lg text-black mb-1">City</Text>
        <TextInput
          value={city}
          onChangeText={setCity}
          className="bg-gray-100 rounded-md p-3 mb-4"
        />

        <Text className="text-lg text-black mb-1">State</Text>
        <TextInput
          value={state}
          onChangeText={setState}
          className="bg-gray-100 rounded-md p-3 mb-4"
        />

        <Text className="text-lg text-black mb-1">Zip Code</Text>
        <TextInput
          value={zipCode}
          onChangeText={setZipCode}
          keyboardType="numeric"
          className="bg-gray-100 rounded-md p-3 mb-4"
        />

        {/* <Text className="text-lg text-black mb-1">Phone Number</Text>
        <TextInput
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
          className="bg-gray-100 rounded-md p-3 mb-4"
        /> */}

        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-lg text-black">Set as default address</Text>
          <Switch
            value={isDefault}
            onValueChange={setIsDefault}
            trackColor={{ false: '#767577', true: '#ef4444' }}
            thumbColor={isDefault ? '#ffffff' : '#f4f3f4'}
          />
        </View>
      </View>

      <View className="flex-row justify-between px-6 pb-6">
        <TouchableOpacity
          onPress={() => router.push('/saved-addresses')}
          className="bg-gray-700 px-6 py-3 rounded-lg flex-1 mr-2"
        >
          <Text className="text-white font-semibold text-base text-center">Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleSaveAddress}
          disabled={loading}
          className={`px-6 py-3 rounded-lg flex-1 ml-2 ${loading ? 'bg-gray-400' : 'bg-red-500'}`}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-semibold text-base text-center">{isEditMode ? 'Update Address' : 'Save Address'}</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
