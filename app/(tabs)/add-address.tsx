import { View, Text, TextInput, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import React, { useState, useCallback } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function AddAddress() {
  const [recipientName, setRecipientName] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isDefault, setIsDefault] = useState(false);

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

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-4 pt-2.5 pb-2.5">
        <TouchableOpacity onPress={() => router.push('/saved-addresses')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">Add Address</Text>
        <View className="w-6" />
      </View>

      <View className="flex-1 px-6 mt-4">
        <Text className="text-lg text-black mb-1">Recipient Name</Text>
        <TextInput
          value={recipientName}
          onChangeText={setRecipientName}
          className="bg-gray-100 rounded-md p-3 mb-4"
        />

        <Text className="text-lg text-black mb-1">Street Address</Text>
        <TextInput
          value={streetAddress}
          onChangeText={setStreetAddress}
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

        <Text className="text-lg text-black mb-1">Phone Number</Text>
        <TextInput
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
          className="bg-gray-100 rounded-md p-3 mb-4"
        />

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
          onPress={() => {
            console.log('Save Address');
            router.push('/saved-addresses');
          }}
          className="bg-red-500 px-6 py-3 rounded-lg flex-1 ml-2"
        >
          <Text className="text-white font-semibold text-base text-center">Save Address</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
