// filepath: c:\Ayush\Desktop\Stationary-X\app\(tabs)\Intro.tsx
import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { images } from '@/constants/images';
import { useNavigation } from '@react-navigation/native'; // Import useNavigation
import type { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  Welcome: undefined;
  // add other screens here if needed
};

const Intro = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList, 'Welcome'>>(); // Get the navigation object

  return (
    <View className="flex-1 bg-white">
      {/* Image */}
      <Image source={images.launch} className="mt-14 w-full h-80 resize-contain" />

      {/* Text Section */}
      <View className="px-6 mt-6">
        <Text className="text-4xl font-bold text-center text-black">
          Welcome to StudyHub
        </Text>
        <Text className="text-lg text-gray-600 text-center mt-5 px-7 ">
          Order stationery online, print instantly, or schedule for later.
          Your academic needs, simplified.
        </Text>
      </View>

      {/* Button */}
      <View className="mt-8 px-6">
        <TouchableOpacity
          className="bg-red-500 rounded-full py-4 w-full"
          onPress={() => navigation.navigate('Welcome')} // Navigate to Welcome
        >
          <Text className="text-white font-semibold text-lg text-center">Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Intro;