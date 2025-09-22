import React, { useState } from "react";
import {
  Text,
  View,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  StyleSheet,
  Alert,
} from "react-native";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";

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

const reorderItems = [
  { image: require("@/assets/images/sn.png"), name: "Spiral Notebook" },
  { image: require("@/assets/images/bpp.png"), name: "Ballpoint Pen" },
  { image: require("@/assets/images/df.png"), name: "Document Folder" },
];

const recommendedItems = [
  { image: require("@/assets/images/sc.png"), name: "Scientific Calculator" },
  { image: require("@/assets/images/cs.png"), name: "Craft Scissors" },
  { image: require("@/assets/images/ap.png"), name: "Assorted Paperclips" },
];

const dealsItems = [
  { image: require("@/assets/images/ss.png"), name: "Stationery Set" },
  { image: require("@/assets/images/pv.png"), name: "Print Voucher" },
  { image: require("@/assets/images/os.png"), name: "Office Supplies" },
];

export default function Index() {
  const [currentScreen, setCurrentScreen] = useState('intro');
  const [phoneNumber, setPhoneNumber] = useState('+91');
  const [otp, setOtp] = useState('');
  const [isOtpModalVisible, setIsOtpModalVisible] = useState(false);

  const handleContinue = () => {
    const regex = /^\+91[0-9]{10}$/;
    if (regex.test(phoneNumber)) {
      setIsOtpModalVisible(true);
    } else {
      Alert.alert('Invalid Phone Number', 'Please enter a valid 10-digit phone number starting with +91');
    }
  };

  const handleVerifyOtp = () => {
    if (otp === '123456') {
      setIsOtpModalVisible(false);
      setCurrentScreen('home');
    } else {
      Alert.alert('Incorrect OTP', 'Please try again.');
    }
  };

  if (currentScreen === 'intro') {
    return (
      <View className="flex-1 bg-white">
        <Image source={images.launch} className="mt-14 w-full h-80 resize-contain" />
        <View className="px-6 mt-6">
          <Text className="text-4xl font-bold text-center text-black">Welcome to StudyHub</Text>
          <Text className="text-lg text-gray-600 text-center mt-5 px-7">
            Order stationery online, print instantly, or schedule for later. Your academic needs, simplified.
          </Text>
        </View>
        <View className="mt-8 px-6">
          <TouchableOpacity
            className="bg-red-500 rounded-full py-4 w-full"
            onPress={() => setCurrentScreen('welcome')}
          >
            <Text className="text-white font-semibold text-lg text-center">Get Started</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (currentScreen === 'welcome') {
    return (
      <View className="flex-1 bg-white p-6 mt-12">
        <Text className="text-2xl font-bold text-center text-black">Welcome</Text>
        <View className="mt-4">
          <TextInput
            placeholder="Mobile number"
            className="bg-gray-100 rounded-xl py-4 px-6 text-gray-700"
            placeholderTextColor="#a0a0a0"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={(text) => {
              if (text.startsWith('+91')) {
                setPhoneNumber(text);
              } else {
                setPhoneNumber('+91' + text);
              }
            }}
          />
        </View>
        <TouchableOpacity className="bg-red-500 rounded-full py-3 mt-3" onPress={handleContinue}>
          <Text className="text-white font-semibold text-lg text-center">Continue</Text>
        </TouchableOpacity>

        <Modal visible={isOtpModalVisible} animationType="slide" transparent>
  <View className="flex-1 justify-center items-center bg-black/50">
    <View className="bg-white rounded-3xl p-8 mx-6 w-full max-w-sm shadow-2xl">
      {/* Header */}
      <View className="items-center mb-6">
        <View className="w-16 h-16 bg-red-100 rounded-full items-center justify-center mb-4">
          <Text className="text-red-500 text-2xl font-bold">OTP</Text>
        </View>
        <Text className="text-2xl font-bold text-gray-900 mb-2">Verify OTP</Text>
        <Text className="text-gray-500 text-center">
          We've sent a 6-digit code to {phoneNumber}
        </Text>
      </View>

      {/* OTP Input */}
      <View className="mb-6">
        <TextInput
          className="bg-gray-50 rounded-2xl p-4 text-center text-2xl font-bold tracking-widest border border-gray-200"
          placeholder="000000"
          placeholderTextColor="#9CA3AF"
          keyboardType="number-pad"
          maxLength={6}
          value={otp}
          onChangeText={setOtp}
          style={{ letterSpacing: 8 }}
        />
      </View>

      {/* Buttons */}
      <TouchableOpacity 
        className="bg-red-500 rounded-2xl py-4 mb-3"
        onPress={handleVerifyOtp}
      >
        <Text className="text-white font-bold text-lg text-center">Verify & Continue</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="py-3"
        onPress={() => setIsOtpModalVisible(false)}
      >
        <Text className="text-gray-500 font-medium text-center">Cancel</Text>
      </TouchableOpacity>

      {/* Resend OTP */}
      <TouchableOpacity className="mt-4">
        <Text className="text-red-500 font-medium text-center">
          Didn't receive code? Resend
        </Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>

      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="flex-row justify-between items-center px-4 pt-2 mt-14">
          <View className="w-8" />
          <Text className="text-lg font-semibold">Stationery & Print</Text>
          <TouchableOpacity>
            <Image source={icons.cart} className="w-7 h-6" />
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center mx-4 mt-4 px-3 py-2 bg-gray-100 rounded-lg">
          <Image source={icons.search} className="w-4 h-4 mr-2" />
          <TextInput placeholder="Search Stationery or Print Services" className="flex-1 text-sm" />
        </View>

        <View className="mt-6 px-4">
          <View className="flex-row flex-wrap justify-between">
            {categoryItems.map((item, index) => (
              <View key={index} className="w-[48%] mb-4">
                <TouchableOpacity className="flex-row items-center bg-gray-50 rounded-lg p-4 shadow-sm">
                  <Image source={item.icon} className="w-6 h-6 mr-3" />
                  <Text className="text-base font-medium">{item.name}</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Rest of your existing home content... */}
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
                  style={{ width: 240, height: 132, borderRadius: 12 }} // instead of w-60 h-33
                  className="rounded-lg"
                />
              <Text className="mt-2 text-lg font-medium">
                Back to School Sale
              </Text>
            </View>

            {/* Item 2: Student Discount */}
            <View className="mr-4">
              <Image
                source={require("@/assets/images/sd.png")}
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
                <Text className="mt-2 text-base w-43">{item.name}</Text>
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
                <Text className="mt-2 text-base w-43">{item.name}</Text>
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
                <Text className="mt-2 text-base w-43">{item.name}</Text>
              </View>
            ))}
          </ScrollView>
          </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: 'black',
  },
  otpInput: {
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    width: '100%',
    textAlign: 'center',
    color: 'black',
  },
  verifyButton: {
    backgroundColor: '#2196F3',
    borderRadius: 5,
    padding: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 8,
  },
  verifyButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelButton: {
    backgroundColor: '#BDBDBD',
    borderRadius: 5,
    padding: 12,
    width: '100%',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
