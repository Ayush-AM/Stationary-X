import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { Feather } from '@expo/vector-icons'

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#000',
        tabBarInactiveTintColor: '#9CA3AF',
      }}
    >
      <Tabs.Screen name="index" options={{ headerShown: false, title: 'Home' ,
        tabBarIcon: ({ focused }) => (
          <Feather name="home" size={20} color={focused ? "#000" : "#9CA3AF"} />
        )}
      } />
      <Tabs.Screen name="Categories" options={{ headerShown: false, title: 'Categories' ,
       tabBarIcon: ({ focused }) => (
          <Feather name="grid" size={20} color={focused ? "#000" : "#9CA3AF"} />
       ) 
      }} />
      <Tabs.Screen name="Cart" options={{ headerShown: false, title: 'Cart',
       tabBarIcon: ({ focused }) => (
          <Feather name="shopping-cart" size={20} color={focused ? "#000" : "#9CA3AF"} />
       ) 
      }} />
      <Tabs.Screen name="print-order" options={{ headerShown: false, title: 'Print',
       tabBarIcon: ({ focused }) => (
          <Feather name="printer" size={20} color={focused ? "#000" : "#9CA3AF"} />
       ) 
      }} />
      <Tabs.Screen name="Profile" options={{ headerShown: false, title: 'Profile' ,
       tabBarIcon: ({ focused }) => (
          <Feather name="user" size={20} color={focused ? "#000" : "#9CA3AF"} />
       ) 
      }} />

      <Tabs.Screen name="../products/[category]" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="scheduled-order-details" options={{ href: null, headerShown: false }} />

      {/* Hidden screens with headerShown: false */}
      <Tabs.Screen name="edit-profile" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="saved-addresses" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="add-address" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="order-history" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="scheduled-orders" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="order-details" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="upload-success" options={{ href: null, headerShown: false }} />
      <Tabs.Screen name="print-preview" options={{ href: null, headerShown: false }} />
    </Tabs>
  )
}

export default _layout
