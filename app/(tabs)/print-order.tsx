import { View, Text, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Feather, Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';

// --- Types ---
type PrintFile = {
  id: string;
  name: string;
  type: string;
  color: 'Color' | 'B&W';
  copies: number;
  size: string;
  binding: boolean;
};

// --- Main Component ---
export default function PrintOrder() {
  // --- State ---
  // Mock data to represent uploaded files, matching the provided image
  const [files, setFiles] = useState<PrintFile[]>([
    { id: '1', name: 'File 1', type: 'Document.pdf', color: 'Color', copies: 2, size: 'A4', binding: false },
    { id: '2', name: 'File 2', type: 'Presentation.pptx', color: 'Color', copies: 2, size: 'A4', binding: false },
  ]);

  // --- Handlers ---
  const handleFileUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'],
        copyToCacheDirectory: true,
      });
      
      if (!result.canceled && result.assets[0]) {
        const newFile: PrintFile = {
          id: Date.now().toString(),
          name: `File ${files.length + 1}`,
          type: result.assets[0].name,
          color: 'B&W',
          copies: 1,
          size: 'A4',
          binding: false,
        };
        setFiles([...files, newFile]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to upload file');
    }
  };

  const handlePrintNow = () => {
    router.push('/(tabs)/upload-success');
  };

  const handleBindingChange = (fileId: string, value: boolean) => {
    setFiles(currentFiles =>
      currentFiles.map(file =>
        file.id === fileId ? { ...file, binding: value } : file
      )
    );
  };

  // --- Reusable Components ---
  const FileOptionsRow = ({ label, value }: { label: string; value: string | number }) => (
    <View className="flex-row justify-between items-center py-3">
      <Text className="text-base text-gray-500">{label}</Text>
      <Text className="text-base font-medium text-gray-800">{value}</Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* --- Header --- */}
      <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">Print Order</Text>
        <View className="w-6" />
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        <View className="px-5 pt-6">
          
          {/* --- Upload Files Section --- */}
          <Text className="text-xl font-bold text-gray-800 mb-3">Upload Files</Text>
          <TouchableOpacity 
            className="bg-green-50 border-2 border-dashed border-green-200 rounded-xl items-center justify-center py-8 mb-6"
            onPress={handleFileUpload}
          >
            <View className="w-16 h-16 bg-white rounded-full items-center justify-center shadow-sm">
              <Feather name="upload-cloud" size={32} color="#4ade80" />
            </View>
            <Text className="text-base text-gray-500 mt-4">Drag and drop or browse files to upload</Text>
          </TouchableOpacity>

          {/* --- Files List Section --- */}
          {files.map((file, index) => (
            <View key={file.id} className="bg-gray-50 rounded-lg p-4 mb-4">
              {/* File Header */}
              <View className="flex-row justify-between items-center">
                <View className="flex-row items-center">
                  <Ionicons name="document-text-outline" size={24} color="#6B7280" />
                  <View className="ml-3">
                    <Text className="text-base font-bold text-gray-800">{file.name}</Text>
                    <Text className="text-sm text-gray-500">{file.type}</Text>
                  </View>
                </View>
                <Feather name="chevron-down" size={22} color="#6B7280" />
              </View>

              {/* Divider */}
              <View className="border-b border-gray-200 my-3" />

              {/* File Options */}
              <FileOptionsRow label="Color/BW" value={file.color} />
              <FileOptionsRow label="Copies" value={file.copies} />
              <FileOptionsRow label="Size" value={file.size} />
              
              {/* Binding Option with Switch */}
              <View className="flex-row justify-between items-center py-2">
                <Text className="text-base text-gray-500">Binding</Text>
                <Switch
                  trackColor={{ false: '#E5E7EB', true: '#FCA5A5' }}
                  thumbColor={file.binding ? '#EF4444' : '#f4f3f4'}
                  ios_backgroundColor="#3e3e3e"
                  onValueChange={(value) => handleBindingChange(file.id, value)}
                  value={file.binding}
                />
              </View>
            </View>
          ))}

          {/* --- Price Calculator Section --- */}
          <Text className="text-xl font-bold text-gray-800 mt-5 mb-3">Price Calculator</Text>
          <View className="bg-white rounded-lg p-4 border border-gray-100">
            <FileOptionsRow label="Subtotal" value="$12.50" />
            <FileOptionsRow label="Tax" value="$1.25" />
            <View className="border-t border-dashed border-gray-200 my-2" />
            <View className="flex-row justify-between items-center py-2">
                <Text className="text-lg font-bold text-gray-800">Total</Text>
                <Text className="text-lg font-bold text-gray-800">$13.75</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* --- Sticky Footer Buttons --- */}
      <View className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex-row items-center">
        <TouchableOpacity 
          className="flex-1 bg-red-600 py-4 rounded-full items-center justify-center mr-2"
          onPress={handlePrintNow}
        >
          <Text className="text-white text-lg font-bold">Print Now</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 bg-gray-100 py-4 rounded-full items-center justify-center ml-2">
          <Text className="text-gray-800 text-lg font-bold">Schedule Print</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}