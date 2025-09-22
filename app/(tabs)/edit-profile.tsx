import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import React, { useState, useCallback } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function EditProfile() {
  const [name, setName] = useState('Sophia Carter');
  const [email, setEmail] = useState('sophia.carter@email.com');
  const [phone, setPhone] = useState('+1 234 567 890');
  const [password, setPassword] = useState('');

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

  const handleSaveChanges = () => {
    console.log({ name, email, phone });
    router.push('/Profile');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-4 pt-2.5 pb-2.5">
        <TouchableOpacity onPress={() => router.push('/Profile')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">Edit Profile</Text>
        <View className="w-6" />
      </View>

      <View className="flex-1 p-4">
        <Text className="text-base text-gray-600 mb-2">Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          className="bg-gray-100 rounded-lg p-4 mb-4 text-base"
        />

        <Text className="text-base text-gray-600 mb-2">Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          className="bg-gray-100 rounded-lg p-4 mb-4 text-base"
        />

        <Text className="text-base text-gray-600 mb-2">Phone Number</Text>
        <TextInput
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          className="bg-gray-100 rounded-lg p-4 mb-4 text-base"
        />

        <Text className="text-base text-gray-600 mb-2">Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          className="bg-gray-100 rounded-lg p-4 mb-8 text-base"
        />

        <View className="flex-row justify-between items-center">
          <TouchableOpacity
            onPress={() => router.push('/Profile')}
            className="bg-gray-200 px-8 py-4 rounded-lg"
          >
            <Text className="text-base text-black font-semibold">Discard</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSaveChanges}
            className="bg-red-500 px-6 py-4 rounded-lg"
          >
            <Text className="text-white font-semibold text-base">Save Changes</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
