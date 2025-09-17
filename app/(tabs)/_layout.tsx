import { View, Text, Image } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { images } from '@/constants/images'
import { icons } from '@/constants/icons'

const _layout = () => {
  return (
    <Tabs>
      <Tabs.Screen name="Intro" options={{ headerShown: false, title: 'Intro' ,
        tabBarIcon: ({ focused }) => (
          <>
          <Image source={icons.home} tintColor="#151312" className='size-5'/>
          </>

        )}
      }
       />
      <Tabs.Screen name="Welcome" options={{ headerShown: false, title: 'Welcome' ,
        tabBarIcon: ({ focused }) => (
          <>
          <Image source={icons.home} tintColor="#151312" className='size-5'/>
          </>

        )}
      }
       />
      <Tabs.Screen name="index" options={{ headerShown: false, title: 'Home' ,
        tabBarIcon: ({ focused }) => (
          <>
          <Image source={icons.home} tintColor="#151312" className='size-5'/>
          </>

        )}
      }
       />
      <Tabs.Screen name="Categories" options={{ headerShown: false, title: 'Categories' ,
       tabBarIcon: ({ focused }) => (
          <>
          <Image source={icons.categories} tintColor="#151312" className='size-5'/>
          </>
       ) 
      }}
      />
      <Tabs.Screen name="Cart" options={{ headerShown: false, title: 'Cart',
       tabBarIcon: ({ focused }) => (
          <>
          <Image source={icons.cart} tintColor="#151312" className='size-5'/>
          </>
       ) 
      }}
      />
      <Tabs.Screen name="Profile" options={{ headerShown: false, title: 'Profile' ,
       tabBarIcon: ({ focused }) => (
          <>
          <Image source={icons.person} tintColor="#151312" className='size-5'/>
          </>
       ) 
      }}
      />
    </Tabs>
  )
}

export default _layout