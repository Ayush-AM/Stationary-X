import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import React from 'react';
import { Feather, Ionicons } from '@expo/vector-icons';

export default function UploadSuccess() {

  // --- Handlers for Navigation ---
  const handleAddAnother = () => {
    // Navigates back to the print order screen to add more files
    router.push('/(tabs)/print-order');
  };

  const handleCheckout = () => {
    router.push('/(tabs)/print-preview');
  };

  const handleViewJobs = () => {
    // In a real app, this would navigate to a list of print jobs
    console.log("Viewing Print Jobs...");
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* --- Header --- */}
      <View className="flex-row items-center px-4 py-3 bg-gray-50">
        <TouchableOpacity onPress={() => router.push('/(tabs)/print-order')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">Upload Successful</Text>
        <View className="w-6" />
      </View>

      <View className="flex-1 justify-between p-6">
        <View>
          {/* --- Success Illustration --- */}
          <View className="items-center justify-center bg-orange-50 rounded-2xl py-16 px-8 mt-4">
            <View className="bg-white p-6 rounded-lg shadow-sm">
                <Ionicons name="document-text-outline" size={80} color="#D1D5DB" />
            </View>
          </View>

          {/* --- Success Message --- */}
          <Text className="text-2xl font-bold text-center text-gray-800 mt-8">
            Your document has been successfully uploaded!
          </Text>
          <Text className="text-base text-gray-500 text-center mt-3">
            You can now add more documents or proceed to checkout.
          </Text>

          {/* --- Document Summary --- */}
          <Text className="text-lg font-bold text-gray-800 mt-10 mb-3">Document Summary</Text>
          <View className="bg-white p-4 rounded-xl flex-row items-center border border-gray-100">
             <View className="w-10 h-10 bg-gray-100 rounded-lg items-center justify-center">
                <Ionicons name="document-outline" size={22} color="#6B7280" />
             </View>
             <View className="ml-4">
                <Text className="text-base font-semibold text-gray-800">Essay.pdf</Text>
                <Text className="text-sm text-gray-500">1 page</Text>
             </View>
          </View>
        </View>

        {/* --- Action Buttons --- */}
        <View className="space-y-3 pb-4">
            <TouchableOpacity 
                className="bg-gray-200 py-4 rounded-full items-center justify-center"
                onPress={handleAddAnother}
            >
                <Text className="text-gray-800 text-lg font-bold">Add Another Document</Text>
            </TouchableOpacity>
            <TouchableOpacity 
                className="bg-red-600 py-4 rounded-full items-center justify-center"
                onPress={handleCheckout}
            >
                <Text className="text-white text-lg font-bold">Proceed to Checkout</Text>
            </TouchableOpacity>
            <TouchableOpacity 
                className="py-3 items-center justify-center"
                onPress={handleViewJobs}
            >
                <Text className="text-gray-600 text-base font-medium">View My Print Jobs</Text>
            </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}