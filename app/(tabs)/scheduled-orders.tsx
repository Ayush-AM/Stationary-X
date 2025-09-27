import { View, Text, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState, useEffect } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';

// Define the type for a scheduled order item
type ScheduledOrder = {
  id: string;
  items: number;
};

// This is a fake API call function to simulate fetching data
const fetchOrdersFromAPI = async (): Promise<ScheduledOrder[]> => {
  console.log('Fetching data...');
  // Simulate a network delay of 2 seconds
  await new Promise(resolve => setTimeout(resolve, 2000));
  // Return some dynamic data
  return [
    { id: '101', items: 8 },
    { id: '102', items: 3 },
    { id: '103', items: 15 },
    { id: '104', items: 2 },
  ];
};

export default function ScheduledOrders() {
  // State to hold the list of orders
  const [orders, setOrders] = useState<ScheduledOrder[]>([]);
  // State to manage loading status
  const [isLoading, setIsLoading] = useState(true);

  // useEffect runs once when the component mounts to fetch data
  useEffect(() => {
    fetchOrdersFromAPI()
      .then((data) => {
        setOrders(data); // Store the fetched data in state
      })
      .catch((error) => {
        console.error("Failed to fetch orders:", error);
        // You could also set an error state here
      })
      .finally(() => {
        setIsLoading(false); // Stop loading, whether successful or not
      });
  }, []); // The empty array [] means this effect runs only once

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        router.push('/Profile');
        return true;
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [])
  );

  // Component to render each item in the list
const renderOrderItem = ({ item }: { item: ScheduledOrder }) => (
  <View className="flex-row justify-between items-center mb-4">
    <View>
      <Text className="text-base text-black">Scheduled for</Text>
      <Text className="text-sm text-gray-500">{item.items} items</Text>
    </View>
    <TouchableOpacity 
      className="bg-gray-100 px-8 py-2.5 rounded-lg"
      onPress={() => router.push({
        pathname: '/scheduled-order-details',
        params: { orderId: item.id }
      })}
    >
      <Text className="text-base font-medium text-gray-800">View</Text>
    </TouchableOpacity>
  </View>
);

  
  // Conditionally render a loading spinner or the list
  const renderContent = () => {
    if (isLoading) {
      return (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#ef4444" />
        </View>
      );
    }
    
    return (
      <FlatList
        data={orders}
        renderItem={renderOrderItem}
        keyExtractor={(item) => item.id}
        // You can also add a message for when there are no orders
        ListEmptyComponent={<Text className="text-center text-gray-500">No upcoming orders found.</Text>}
      />
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.push('/Profile')}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center mr-6">
          Scheduled Orders
        </Text>
      </View>

      {/* Dynamic Content Area */}
      <View className="flex-1 px-6 pt-6">
        <Text className="text-2xl font-bold mb-6">Upcoming</Text>
        {renderContent()}
      </View>
    </SafeAreaView>
  );
}