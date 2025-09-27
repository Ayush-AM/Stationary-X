import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import React, { useState, useCallback, useEffect } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { getToken } from '@/utils/tokenStorage';

export default function EditProfile() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCurrentUserData();
  }, []);

  const fetchCurrentUserData = async () => {
    const token = await getToken();
    if (!token) return;

    try {
      const response = await fetch('https://stationaryx-bd.onrender.com/api/v1/user', {
        headers: {
          'Authorization': `${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setName(data.user.name);
        setEmail(data.user.email);
      }
    } catch (error) {
      console.error('Failed to fetch user data:', error);
    }
  };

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

  const handleSaveChanges = async () => {
    setLoading(true);
    try {
      const token = await getToken();
      if (!token) {
        Alert.alert('Error', 'User token not found.');
        return;
      }

      const response = await fetch('https://stationaryx-bd.onrender.com/api/v1/user', {
        method: 'PATCH',
        headers: {
          'Authorization': `${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email }),
      });

      if (response.ok) {
        Alert.alert('Success', 'Profile updated successfully!');
        router.push('/Profile');
      } else {
        const errorText = await response.text();
        Alert.alert('Error', errorText);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Something went wrong while updating profile.');
    } finally {
      setLoading(false);
    }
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
            <Text className="text-white font-semibold text-base">
              {loading ? 'Saving...' : 'Save Changes'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
