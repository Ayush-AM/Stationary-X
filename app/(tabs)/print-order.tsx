import { View, Text, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Feather, Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { getToken, getData } from '@/utils/tokenStorage';

// --- Types ---
type PrintFile = {
  id: string;
  name: string;
  type: string;
  color: 'COLOR' | 'BW';
  copies: number;
  size: 'A4' | 'A5' | 'LETTER';
  binding: 'STAPLE' | 'SPIRAL' | 'NONE';
  fileUri?: string;
};

// --- Main Component ---
export default function PrintOrder() {
  // --- State ---
  // Mock data to represent uploaded files, matching the provided image
  const [files, setFiles] = useState<PrintFile[]>([
    { id: '1', name: 'File 1', type: 'Document.pdf', color: 'COLOR', copies: 2, size: 'A4', binding: 'NONE' },
  ]);
  const [loading, setLoading] = useState(false);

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
          color: 'BW',
          copies: 1,
          size: 'A4',
          binding: 'NONE',
          fileUri: result.assets[0].uri,
        };
        setFiles([...files, newFile]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to upload file');
    }
  };

  const handlePrintNow = async () => {
    if (files.length === 0) {
      Alert.alert('Error', 'Please upload at least one file');
      return;
    }

    setLoading(true);
    const token = await getToken();
    if (!token) {
      Alert.alert('Error', 'Authentication required');
      setLoading(false);
      return;
    }

    try {
      // Get dynamic order ID from user's orders
      let orderId = null;
      
      // Fetch user's orders to get the latest order ID
      const ordersResponse = await fetch('https://stationaryx-bd.onrender.com/api/v1/orders/my', {
        method: 'GET',
        headers: {
          'Authorization': token,
          'Content-Type': 'application/json',
        },
      });
      
      if (ordersResponse.ok) {
        const ordersData = await ordersResponse.json();
        if (ordersData.success && ordersData.orders && ordersData.orders.length > 0) {
          // Use the most recent order ID
          orderId = ordersData.orders[0].id;
        }
      }
      
      if (!orderId) {
        Alert.alert('Error', 'No orders found. Please create an order first.');
        setLoading(false);
        return;
      }

      // Process each file
      for (const file of files) {
        const printJobData = {
          orderId: orderId,
          fileUrl: 'https://example.com/uploads/document.pdf',
          fileSizeBytes: 1048576,
          settings: {
            color: file.color,
            copies: file.copies,
            size: file.size,
            binding: file.binding,
            duplex: true
          }
        };

        const response = await fetch('https://stationaryx-bd.onrender.com/api/v1/print', {
          method: 'POST',
          headers: {
            'Authorization': token,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(printJobData),
        });

        if (!response.ok) {
          throw new Error(`Failed to submit print job for ${file.name}`);
        }
      }

      router.push('/(tabs)/upload-success');
    } catch (error) {
      Alert.alert('Error', 'Failed to submit print jobs');
    } finally {
      setLoading(false);
    }
  };

  const updateFileOption = (fileId: string, field: keyof PrintFile, value: any) => {
    setFiles(currentFiles =>
      currentFiles.map(file =>
        file.id === fileId ? { ...file, [field]: value } : file
      )
    );
  };

  const toggleColor = (fileId: string, currentColor: 'COLOR' | 'BW') => {
    updateFileOption(fileId, 'color', currentColor === 'COLOR' ? 'BW' : 'COLOR');
  };

  const toggleSize = (fileId: string, currentSize: 'A4' | 'A5' | 'LETTER') => {
    const sizes: ('A4' | 'A5' | 'LETTER')[] = ['A4', 'A5', 'LETTER'];
    const currentIndex = sizes.indexOf(currentSize);
    const nextIndex = (currentIndex + 1) % sizes.length;
    updateFileOption(fileId, 'size', sizes[nextIndex]);
  };

  const toggleBinding = (fileId: string, currentBinding: 'STAPLE' | 'SPIRAL' | 'NONE') => {
    const bindings: ('STAPLE' | 'SPIRAL' | 'NONE')[] = ['NONE', 'STAPLE', 'SPIRAL'];
    const currentIndex = bindings.indexOf(currentBinding);
    const nextIndex = (currentIndex + 1) % bindings.length;
    updateFileOption(fileId, 'binding', bindings[nextIndex]);
  };

  const changeCopies = (fileId: string, increment: boolean) => {
    setFiles(currentFiles =>
      currentFiles.map(file => {
        if (file.id === fileId) {
          const newCopies = increment ? file.copies + 1 : Math.max(1, file.copies - 1);
          return { ...file, copies: newCopies };
        }
        return file;
      })
    );
  };

  // --- Reusable Components ---
  const TouchableOptionRow = ({ label, value, onPress }: { label: string; value: string | number; onPress: () => void }) => (
    <TouchableOpacity className="flex-row justify-between items-center py-3" onPress={onPress}>
      <Text className="text-base text-gray-500">{label}</Text>
      <View className="flex-row items-center">
        <Text className="text-base font-medium text-gray-800 mr-2">{value}</Text>
        <Feather name="chevron-right" size={16} color="#9CA3AF" />
      </View>
    </TouchableOpacity>
  );

  const CopiesRow = ({ label, value, onDecrease, onIncrease }: { label: string; value: number; onDecrease: () => void; onIncrease: () => void }) => (
    <View className="flex-row justify-between items-center py-3">
      <Text className="text-base text-gray-500">{label}</Text>
      <View className="flex-row items-center">
        <TouchableOpacity onPress={onDecrease} className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center">
          <Feather name="minus" size={16} color="#374151" />
        </TouchableOpacity>
        <Text className="text-base font-medium text-gray-800 mx-4">{value}</Text>
        <TouchableOpacity onPress={onIncrease} className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center">
          <Feather name="plus" size={16} color="#374151" />
        </TouchableOpacity>
      </View>
    </View>
  );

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
        <Text className="flex-1 text-xl font-bold text-center">Print Order</Text>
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
              <TouchableOptionRow 
                label="Color/BW" 
                value={file.color === 'COLOR' ? 'Color' : 'B&W'} 
                onPress={() => toggleColor(file.id, file.color)}
              />
              <CopiesRow 
                label="Copies" 
                value={file.copies}
                onDecrease={() => changeCopies(file.id, false)}
                onIncrease={() => changeCopies(file.id, true)}
              />
              <TouchableOptionRow 
                label="Size" 
                value={file.size} 
                onPress={() => toggleSize(file.id, file.size)}
              />
              <TouchableOptionRow 
                label="Binding" 
                value={file.binding} 
                onPress={() => toggleBinding(file.id, file.binding)}
              />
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
          disabled={loading}
        >
          <Text className="text-white text-lg font-bold">{loading ? 'Processing...' : 'Print Now'}</Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 bg-gray-100 py-4 rounded-full items-center justify-center ml-2">
          <Text className="text-gray-800 text-lg font-bold">Schedule Print</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}