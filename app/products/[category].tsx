import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Feather } from '@expo/vector-icons';

const productData = {
  notebooks: [
    { id: 1, name: 'Spiral Notebook', image: require('@/assets/images/sn.png') },
    { id: 2, name: 'Hardcover Notebook', image: require('@/assets/images/sn.png') },
    { id: 3, name: 'Composition Notebook', image: require('@/assets/images/sn.png') },
    { id: 4, name: 'Sketchbook', image: require('@/assets/images/sn.png') },
  ],
  pens: [
    { id: 1, name: 'Ballpoint Pen', image: require('@/assets/images/bpp.png') },
    { id: 2, name: 'Gel Pen', image: require('@/assets/images/bpp.png') },
    { id: 3, name: 'Marker Pen', image: require('@/assets/images/bpp.png') },
    { id: 4, name: 'Fountain Pen', image: require('@/assets/images/bpp.png') },
  ],
  files: [
    { id: 1, name: 'Document Folder', image: require('@/assets/images/df.png') },
    { id: 2, name: 'Ring Binder', image: require('@/assets/images/df.png') },
    { id: 3, name: 'Accordion File', image: require('@/assets/images/df.png') },
    { id: 4, name: 'Hanging File', image: require('@/assets/images/df.png') },
  ],
  rulers: [
    { id: 1, name: 'Plastic Ruler', image: require('@/assets/images/df.png') },
    { id: 2, name: 'Metal Ruler', image: require('@/assets/images/df.png') },
    { id: 3, name: 'Wooden Ruler', image: require('@/assets/images/df.png') },
    { id: 4, name: 'Flexible Ruler', image: require('@/assets/images/df.png') },
  ],
  scissors: [
    { id: 1, name: 'Craft Scissors', image: require('@/assets/images/cs.png') },
    { id: 2, name: 'Office Scissors', image: require('@/assets/images/cs.png') },
    { id: 3, name: 'Safety Scissors', image: require('@/assets/images/cs.png') },
    { id: 4, name: 'Fabric Scissors', image: require('@/assets/images/cs.png') },
  ],
  paperclips: [
    { id: 1, name: 'Standard Paperclips', image: require('@/assets/images/ap.png') },
    { id: 2, name: 'Colored Paperclips', image: require('@/assets/images/ap.png') },
    { id: 3, name: 'Large Paperclips', image: require('@/assets/images/ap.png') },
    { id: 4, name: 'Decorative Clips', image: require('@/assets/images/ap.png') },
  ],
  calculators: [
    { id: 1, name: 'Scientific Calculator', image: require('@/assets/images/sc.png') },
    { id: 2, name: 'Basic Calculator', image: require('@/assets/images/sc.png') },
    { id: 3, name: 'Graphing Calculator', image: require('@/assets/images/sc.png') },
    { id: 4, name: 'Financial Calculator', image: require('@/assets/images/sc.png') },
  ],
  paper: [
    { id: 1, name: 'Copy Paper', image: require('@/assets/images/sn.png') },
    { id: 2, name: 'Construction Paper', image: require('@/assets/images/sn.png') },
    { id: 3, name: 'Graph Paper', image: require('@/assets/images/sn.png') },
    { id: 4, name: 'Sticky Notes', image: require('@/assets/images/sn.png') },
  ],
  binders: [
    { id: 1, name: '3-Ring Binder', image: require('@/assets/images/df.png') },
    { id: 2, name: 'D-Ring Binder', image: require('@/assets/images/df.png') },
    { id: 3, name: 'Mini Binder', image: require('@/assets/images/df.png') },
    { id: 4, name: 'Presentation Binder', image: require('@/assets/images/df.png') },
  ],
};


export default function ProductCategory() {
  const { category } = useLocalSearchParams();
  const [selectedFilter, setSelectedFilter] = useState('All');
  
  const categoryName = typeof category === 'string' ? category : 'Products';
  const allProducts = productData[categoryName.toLowerCase() as keyof typeof productData] || [];
  
  const getFilters = (categoryName: string) => {
    switch (categoryName.toLowerCase()) {
      case 'notebooks': return ['All', 'Spiral', 'Hardcover'];
      case 'pens': return ['All', 'Ballpoint', 'Gel'];
      case 'files': return ['All', 'Folder', 'Binder'];
      case 'rulers': return ['All', 'Plastic', 'Metal'];
      case 'scissors': return ['All', 'Craft', 'Office'];
      case 'paperclips': return ['All', 'Standard', 'Colored'];
      case 'calculators': return ['All', 'Scientific', 'Basic'];
      case 'paper': return ['All', 'Copy', 'Construction'];
      case 'binders': return ['All', '3-Ring', 'D-Ring'];
      default: return ['All'];
    }
  };

  const filters = getFilters(categoryName);

  // Filter products based on selected filter
  const filteredProducts = selectedFilter === 'All' 
    ? allProducts 
    : allProducts.filter(product => 
        product.name.toLowerCase().includes(selectedFilter.toLowerCase())
      );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-4 py-3 border-b border-gray-100">
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center capitalize mr-6">{categoryName}</Text>
      </View>

      <View className="px-4 py-4">
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12 }}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setSelectedFilter(filter)}
              className={`px-5 py-2 rounded-full ${
                selectedFilter === filter 
                  ? 'bg-gray-800' 
                  : 'bg-gray-100'
              }`}
            >
              <Text className={`font-semibold text-sm ${
                selectedFilter === filter 
                  ? 'text-white' 
                  : 'text-gray-900'
              }`}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16 }}>
        <View className="flex-row flex-wrap justify-between">
          {filteredProducts.map((product) => (
            <View key={product.id} className="w-[48%] mb-6">
              <View className="bg-orange-100 rounded-2xl aspect-square items-center justify-center overflow-hidden">
                <Image 
                  source={product.image}
                  className="w-full h-full"
                  resizeMode="cover"
                />
              </View>
              <Text className="mt-2 text-base font-medium text-gray-800">
                {product.name}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
