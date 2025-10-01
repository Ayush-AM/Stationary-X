import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import React from 'react';
import { Feather } from '@expo/vector-icons';

export default function PrintPreview() {
  const handleConfirmPrint = () => {
    // Navigate to the next step, like order confirmation or payment
    console.log("Print confirmed");
  };

  // An array to generate placeholder lines for the preview
  const previewLines = [1, 1, 0.9, 1, 0.6, 1, 1, 0.95, 0.8, 1, 0.7];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* --- Header --- */}
      <View className="flex-row items-center px-4 py-3 bg-gray-50 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.push('/(tabs)/upload-success')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">Print Preview</Text>
        <View className="w-6" />
      </View>

      {/* Using flex-1 to push the footer to the bottom */}
      <View className="flex-1 justify-between">
        <ScrollView>
          <View className="p-5">
            {/* --- Document Preview --- */}
            <View className="bg-rose-100 rounded-2xl items-center justify-center p-8 mt-4">
              <View className="bg-white shadow-lg rounded-lg w-full p-6">
                {/* Generating mock text lines */}
                {previewLines.map((widthScale, index) => (
                  <View
                    key={index}
                    style={{ width: `${widthScale * 100}%` }}
                    className="h-2 bg-gray-200 rounded-full mb-3"
                  />
                ))}
              </View>
            </View>

            {/* --- Print Settings --- */}
            <Text className="text-xl font-bold text-gray-800 mt-8 mb-3">Print Settings</Text>
            <View className="bg-white rounded-xl p-2">
                <View className="flex-row justify-between items-center p-4">
                    <Text className="text-base text-gray-600">Orientation</Text>
                    <Text className="text-base font-semibold text-gray-900">Portrait</Text>
                </View>
                <View className="border-t border-gray-100" />
                <View className="flex-row justify-between items-center p-4">
                    <Text className="text-base text-gray-600">Page Range</Text>
                    <Text className="text-base font-semibold text-gray-900">All</Text>
                </View>
            </View>
          </View>
        </ScrollView>

        {/* --- Footer Buttons --- */}
        <View className="flex-row items-center p-4 bg-gray-50 border-t border-gray-200">
          <TouchableOpacity
            className="flex-1 bg-gray-200 py-4 rounded-full items-center justify-center mr-2"
            onPress={() => router.push('/(tabs)/upload-success')}
          >
            <Text className="text-gray-800 text-lg font-bold">Go Back to Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="flex-1 bg-red-600 py-4 rounded-full items-center justify-center ml-2"
            onPress={handleConfirmPrint}
          >
            <Text className="text-white text-lg font-bold">Confirm Print</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}