import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function SavedAddresses() {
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

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-4 pt-2.5 pb-2.5">
        <TouchableOpacity onPress={() => router.push('/Profile')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">Saved Addresses</Text>
        <View className="w-6" />
      </View>
      
      <View className="flex-1 justify-center items-center">
        <Text className="text-lg">No addresses saved yet</Text>
      </View>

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
