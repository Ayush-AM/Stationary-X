import { View, Text, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import React from 'react';
import { router } from 'expo-router';
import { images } from '@/constants/images';
import { icons } from '@/constants/icons';

const Profile = () => {
const menuItems = [
  { title: 'Edit Profile', route: '/edit-profile' },
  { title: 'Saved Addresses', route: '/saved-addresses' },
  { title: 'Order History', route: '/order-history' },
  { title: 'Scheduled Orders', route: '/scheduled-orders' },
];


  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pt-2.5 pb-2.5 mt-9">
        <TouchableOpacity className="w-10 h-10 items-center justify-center">
        </TouchableOpacity>
        <Text className="text-xl font-bold text-neutral-800">Profile</Text>
        <View className="w-10 h-10" />
      </View>

      <View className="items-center py-5 border-b border-neutral-200">
        <Image
          source={images.profile}
          className="w-[120px] h-[120px] rounded-full mb-4"
          resizeMode="cover"
        />
        <Text className="text-2xl font-bold text-neutral-900">Sophia Carter</Text>
        <Text className="text-base text-gray-500 mt-1">sophia.carter@email.com</Text>
      </View>

      <View className="px-6 mt-5">
        <Text className="text-base font-bold text-neutral-700 mb-2.5">Account</Text>
        {menuItems.map((item, index) => (
          <TouchableOpacity 
            key={index} 
            className="flex-row justify-between items-center py-[18px] border-b border-neutral-200"
            onPress={() => router.push({ pathname: item.route as any })}
          >
            <View className="flex-row items-center">
              <Text className="text-base text-neutral-700">{item.title}</Text>
            </View>
            <Image 
              source={icons.rightarrow} 
              className="w-[20px] h-[20px]"
              style={{ tintColor: '#888' }} 
            />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

export default Profile;
