import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

const recentSearches = ['Notebooks', 'Pens', 'Paper', 'Binders'];
const popularSearches = ['Notebooks', 'Pens', 'Files', 'Calculators'];

// Main categories only
const allProducts = [
  'Notebooks', 'Pens', 'Paper', 'Binders', 'Files', 'Rulers', 
  'Scissors', 'Paperclips', 'Calculators'
];

// Mapping for subcategories to main categories
const searchMapping: { [key: string]: string } = {
  'spiral': 'notebooks',
  'hardcover': 'notebooks',
  'composition': 'notebooks',
  'sketchbook': 'notebooks',
  'ballpoint': 'pens',
  'gel': 'pens',
  'marker': 'pens',
  'fountain': 'pens',
  'document': 'files',
  'folder': 'files',
  'binder': 'binders',
  'scientific': 'calculators',
  'basic': 'calculators',
  'craft': 'scissors',
  'office': 'scissors',
  'plastic': 'rulers',
  'metal': 'rulers',
};

const SearchSuggestionItem = ({ text }: { text: string }) => {
  return (
    <TouchableOpacity 
      className="flex-row items-center py-3"
      onPress={() => router.push({
        pathname: '/products/[category]',
        params: { category: text.toLowerCase() }
      })}
    >
      <View className="bg-gray-100 p-2 rounded-lg">
        <Feather name="search" size={20} color="#6B7280" />
      </View>
      <Text className="ml-4 text-base text-gray-700">{text}</Text>
    </TouchableOpacity>
  );
};

const Categories = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<string[]>([]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const lowerQuery = query.toLowerCase();
      
      // Check if it's a subcategory that should map to main category
      const mappedCategory = searchMapping[lowerQuery];
      if (mappedCategory) {
        setFilteredProducts([mappedCategory.charAt(0).toUpperCase() + mappedCategory.slice(1)]);
        return;
      }
      
      // Otherwise filter main categories
      const filtered = allProducts.filter(product =>
        product.toLowerCase().includes(lowerQuery)
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts([]);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 pt-4 pb-2 mt-12">
        <View className="flex-1" />
        <TouchableOpacity>
          <Feather name="shopping-cart" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <View className="px-4 mt-2">
        <View className="flex-row items-center bg-gray-100 rounded-lg p-3">
          <Feather name="search" size={20} color="#9CA3AF" />
          <TextInput
            placeholder="Search"
            placeholderTextColor="#9CA3AF"
            className="flex-1 ml-3 text-base"
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Search Results */}
        {searchQuery.trim() && filteredProducts.length > 0 && (
          <View className="mt-6 px-4">
            <Text className="text-lg font-bold text-gray-800 mb-2">Search Results</Text>
            {filteredProducts.map((item) => (
              <SearchSuggestionItem key={item} text={item} />
            ))}
          </View>
        )}

        {/* No Results */}
        {searchQuery.trim() && filteredProducts.length === 0 && (
          <View className="mt-6 px-4">
            <Text className="text-lg font-bold text-gray-800 mb-2">No Results Found</Text>
            <Text className="text-gray-500">Try searching for notebooks, pens, or other stationery items</Text>
          </View>
        )}

        {/* Recent Searches - only show when not searching */}
        {!searchQuery.trim() && (
          <View className="mt-6 px-4">
            <Text className="text-lg font-bold text-gray-800 mb-2">Recent Searches</Text>
            {recentSearches.map((item) => (
              <SearchSuggestionItem key={item} text={item} />
            ))}
          </View>
        )}

        {/* Popular Searches - only show when not searching */}
        {!searchQuery.trim() && (
          <View className="mt-6 px-4">
            <Text className="text-lg font-bold text-gray-800 mb-2">Popular Searches</Text>
            {popularSearches.map((item) => (
              <SearchSuggestionItem key={item} text={item} />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Categories;