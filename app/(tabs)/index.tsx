import React from "react";
import {
  Text,
  View,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from "react-native";
import { icons } from "@/constants/icons";

// Category items for the grid
const categoryItems = [
  { icon: icons.pens, name: "Pens" },
  { icon: icons.notebooks, name: "Notebooks" },
  { icon: icons.files, name: "Files" },
  { icon: icons.print, name: "Print" },
  { icon: icons.rulers, name: "Rulers" },
  { icon: icons.scissors, name: "Scissors" },
  { icon: icons.paperclips, name: "Paperclips" },
  { icon: icons.calculators, name: "Calculators" },
];

// Reorder items for horizontal scroll
const reorderItems = [
  { image: require("@/assets/images/sn.png"), name: "Spiral Notebook" },
  { image: require("@/assets/images/bpp.png"), name: "Ballpoint Pen" },
  { image: require("@/assets/images/df.png"), name: "Document Folder" },
];

// Recommended items for grid
const recommendedItems = [
  { image: require("@/assets/images/sc.png"), name: "Scientific Calculator" },
  { image: require("@/assets/images/cs.png"), name: "Craft Scissors" },
  { image: require("@/assets/images/ap.png"), name: "Assorted Paperclips" },
];

// Deals items for horizontal scroll
const dealsItems = [
  { image: require("@/assets/images/ss.png"), name: "Stationery Set" },
  { image: require("@/assets/images/pv.png"), name: "Print Voucher" },
  { image: require("@/assets/images/os.png"), name: "Office Supplies" },
];

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row justify-between items-center px-4 pt-2 mt-10">
          {/* Left placeholder for spacing */}
          <View className="w-8" />

          {/* Centered Title */}
          <Text className="text-lg font-semibold">Stationery & Print</Text>

          {/* Right Icon */}
          <TouchableOpacity>
            <Image source={icons.cart} className="w-8 h-6" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center mx-4 mt-4 px-3 py-2 bg-gray-100 rounded-lg">
          <Image source={icons.search} className="w-4 h-4 mr-2" />
          <TextInput
            placeholder="Search Stationery or Print Services"
            className="flex-1 text-sm"
          />
        </View>

        {/* Categories Grid */}
        <View className="mt-6 px-4">
          {/* Adjusted padding here for overall grid centering */}
          <View className="flex-row flex-wrap justify-between">
            {categoryItems.map((item, index) => (
              <View
                key={index}
                className="w-[48%] mb-4" // Each item takes roughly half width, adjust as needed
              >
                <TouchableOpacity className="flex-row items-center bg-gray-50 rounded-lg p-4 shadow-sm">
                  <Image source={item.icon} className="w-6 h-6 mr-3" />
                  <Text className="text-base font-medium">{item.name}</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

{/* Back to School Sale Banner */}
        <View className="mt-2">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
          >
            {/* Item 1: Back to School Sale */}
            <View className="mr-4">
              <Image
                source={require("@/assets/images/btss.png")}
                // Use valid and larger width/height classes
                className="w-60 h-33 rounded-lg"
                resizeMode="cover"
              />
              <Text className="mt-2 text-lg font-medium">
                Back to School Sale
              </Text>
            </View>

            {/* Item 2: Student Discount */}
            <View className="mr-4">
              <Image
                source={require("@/assets/images/sd.png")}
                // Use valid and larger width/height classes
                className="w-60 h-33 rounded-lg"
                resizeMode="cover"
              />
              <Text className="mt-2 text-lg font-medium">Student Discount</Text>
            </View>
          </ScrollView>
        </View>

{/* Calendar Promotional Banner */}
        <View className="mt-6 mx-4"> {/* Removed bg-orange-100 and overflow-hidden from here */}
          <View className="rounded-lg overflow-hidden"> {/* Added a new View for consistent rounding */}
            <Image
              source={require("@/assets/images/calander.png")}
              className="w-full h-58 rounded-lg" // Increased height, added rounded-lg to image
              resizeMode="cover"
            />
          </View>
          <View className="flex-row justify-between items-center mt-4"> {/* Adjusted margin-top */}
            <TouchableOpacity className="flex-1 bg-red-500 px-4 py-3 rounded-full mr-2 items-center"> {/* Increased padding, full round, flex-1 */}
              <Text className="text-white text-base font-medium"> {/* Increased font size */}
                Schedule Order
              </Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-gray-100 px-4 py-3 rounded-full ml-2 items-center"> {/* Changed background, increased padding, full round, flex-1 */}
              <Text className="text-gray-800 text-base font-medium"> {/* Increased font size */}
                Browse Items
              </Text>
            </TouchableOpacity>
          </View>
        </View>

{/* Reorder Section */}
        <View className="mt-6">
          <Text className="px-4 text-lg font-medium mb-3">Reorder</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
          >
            {reorderItems.map((item, index) => (
              <View key={index} className="mr-4">
                <Image
                  source={item.image}
                  className="w-43 h-30 rounded-lg"
                  resizeMode="cover"
                />
                <Text className="mt-2 text-xs w-43">{item.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

{/* Recommended for You Section */}
        <View className="mt-6">
          <Text className="px-4 text-lg font-medium mb-3">
            Recommended for You
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
          >
            {recommendedItems.map((item, index) => (
              <View key={index} className="mr-4">
                <Image
                  source={item.image}
                  className="w-43 h-30 rounded-lg"
                  resizeMode="cover"
                />
                <Text className="mt-2 text-xs w-43">{item.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

{/* Deals of the Day Section */}
        <View className="mt-4 mb-8">
          <Text className="px-4 text-lg font-medium mb-3">
            Deals of the Day
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
          >
            {dealsItems.map((item, index) => (
              <View key={index} className="mr-4">
                <Image
                  source={item.image}
                  className="w-43 h-30 rounded-lg"
                  resizeMode="cover"
                />
                <Text className="mt-2 text-xs w-43">{item.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
