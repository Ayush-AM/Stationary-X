import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const Welcome = () => {
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-white p-6 mt-12">
      {/* Welcome Text */}
      <Text className="text-2xl font-bold text-center text-black ">Welcome</Text>

      {/* Input Field */}
      <View className="mt-4">
        <TextInput
          placeholder="Mobile number or email"
          className="bg-gray-100 rounded-xl py-4 px-6 text-gray-700"
          placeholderTextColor="#a0a0a0"
        />
      </View>

      {/* Continue Button */}
      <TouchableOpacity
        className="bg-red-500 rounded-full py-3 mt-3"
        onPress={() => {
          // Add your continue logic here, e.g., navigation.navigate('NextScreen')
        }}
      >
        <Text className="text-white font-semibold text-lg text-center">Continue</Text>
      </TouchableOpacity>

      {/* Or continue with */}
      <Text className="text-gray-600 text-center mt-6">Or continue with</Text>

      {/* Continue with Google Button */}
      <TouchableOpacity
        className="bg-gray-100 rounded-full py-4 mt-4 flex-row items-center justify-center"
        onPress={() => {
          // Add your Google sign-in logic here
        }}
      >
        <Image
          source={{
            uri: 'https://img.icons8.com/color/30/000000/google-logo.png',
          }}
          style={{ width: 24, height: 24, marginRight: 8 }}
        />
        <Text className="text-gray-700 font-semibold text-lg">Continue with Google</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Welcome;