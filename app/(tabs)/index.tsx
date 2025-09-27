import React, { useState } from "react";
import {
  Text,
  View,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
  Alert,
} from "react-native";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { SafeAreaView } from "react-native-safe-area-context";
import { saveToken } from "@/utils/tokenStorage";
import { apiRequest } from "@/utils/apiClient";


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
  const [currentScreen, setCurrentScreen] = useState("intro");
  const [phoneNumber, setPhoneNumber] = useState("+91 ");
  const [otp, setOtp] = useState("");
  const [isOtpModalVisible, setIsOtpModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

const handleContinue = async () => {
  const regex = /^\+91 [0-9]{10}$/;
  if (!regex.test(phoneNumber)) {
    Alert.alert(
      "Invalid Phone Number",
      "Please enter a valid 10-digit phone number"
    );
    return;
  }

  setIsLoading(true);
  
  try {
    const fullPhone = phoneNumber.replace(' ', '');
    console.log('Sending OTP for phone:', fullPhone);
    
    const response = await apiRequest('/send_otp', {
      method: 'POST',
      body: JSON.stringify({
        phone: fullPhone
      })
    });
    
    if (response.ok) {
      setIsLoading(false);
      setIsOtpModalVisible(true);
      Alert.alert(
        "OTP Sent",
        "Please check your phone for the verification code"
      );
    } else {
      throw new Error(`HTTP ${response.status}`);
    }
  } catch (error) {
    setIsLoading(false);
    console.log('OTP Error:', error);
    Alert.alert(
      "Error",
      "Failed to send OTP. Please check your internet connection and try again."
    );
  }
};


  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      Alert.alert("Invalid OTP", "Please enter a 6-digit OTP");
      return;
    }

    setIsLoading(true);
    
    try {
      const fullPhone = phoneNumber.replace(' ', '');
      console.log('Verifying OTP for phone:', fullPhone, 'OTP:', otp);
      
      const response = await apiRequest('/verify_otp', {
        method: 'POST',
        body: JSON.stringify({
          phone: fullPhone,
          code: otp
        })
      });
      
      const responseText = await response.text();
      console.log('Verify OTP Response Status:', response.status);
      console.log('Verify OTP Response:', responseText);
      
      if (response.ok) {
        const data = JSON.parse(responseText);
        console.log('Login successful, token:', data.token);
        
        try {
          await saveToken(data.token);
        } catch (error) {
          console.error('Failed to save token:', error);
        }
        
        setIsLoading(false);
        setIsOtpModalVisible(false);
        setCurrentScreen("home");
        Alert.alert("Success", "Phone number verified successfully!");
      } else {
        setIsLoading(false);
        Alert.alert(
          "Error",
          `Verification failed: ${responseText || 'Invalid OTP'}`
        );
      }
    } catch (error) {
      setIsLoading(false);
      console.log('Verify OTP Error:', error);
      Alert.alert(
        "Error",
        "Network error. Please try again."
      );
    }
  };

  if (currentScreen === "intro") {
    return (
      <View className="flex-1 bg-white">
        <Image source={images.launch} className="mt-14 w-full h-80 resize-contain" />
        <View className="px-6 mt-6">
          <Text className="text-4xl font-bold text-center text-black">
            Welcome to StudyHub
          </Text>
          <Text className="text-lg text-gray-600 text-center mt-5 px-7">
            Order stationery online, print instantly, or schedule for later.
            Your academic needs, simplified.
          </Text>
        </View>
        <View className="mt-8 px-6">
          <TouchableOpacity
            className="bg-red-500 rounded-full py-4 w-full"
            onPress={() => setCurrentScreen("welcome")}
          >
            <Text className="text-white font-semibold text-lg text-center">
              Get Started
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (currentScreen === "welcome") {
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
              const cleaned = text.replace(/[^\d+\s]/g, "");
              if (cleaned.startsWith("+91 ")) {
                const digits = cleaned.slice(4);
                if (digits.length <= 10) {
                  setPhoneNumber("+91 " + digits);
                }
              } else if (cleaned.startsWith("+91")) {
                const digits = cleaned.slice(3);
                if (digits.length <= 10) {
                  setPhoneNumber("+91 " + digits);
                }
              } else {
                setPhoneNumber("+91 ");
              }
            }}
          />
        </View>
        <TouchableOpacity
          className={`rounded-full py-3 mt-3 ${isLoading ? "bg-gray-400" : "bg-red-500"}`}
          onPress={handleContinue}
          disabled={isLoading}
        >
          <Text className="text-white font-semibold text-lg text-center">
            {isLoading ? "Sending..." : "Continue"}
          </Text>
        </TouchableOpacity>

        <Modal visible={isOtpModalVisible} animationType="slide" transparent>
          <View className="flex-1 justify-center items-center bg-black/50">
            <View className="bg-white rounded-3xl p-8 mx-6 w-full max-w-sm shadow-2xl">
              <View className="items-center mb-6">
                <View className="w-16 h-16 bg-red-100 rounded-full items-center justify-center mb-4">
                  <Text className="text-red-500 text-2xl font-bold">OTP</Text>
                </View>
                <Text className="text-2xl font-bold text-gray-900 mb-2">Verify OTP</Text>
                <Text className="text-gray-500 text-center">
                  We've sent a 6-digit code to {phoneNumber}
                </Text>
              </View>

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

              <TouchableOpacity
                className={`rounded-2xl py-4 mb-3 ${isLoading ? "bg-gray-400" : "bg-red-500"}`}
                onPress={handleVerifyOtp}
                disabled={isLoading}
              >
                <Text className="text-white font-bold text-lg text-center">
                  {isLoading ? "Verifying..." : "Verify & Continue"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="py-3"
                onPress={() => setIsOtpModalVisible(false)}
              >
                <Text className="text-gray-500 font-medium text-center">Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="mt-4"
                onPress={handleContinue}
                disabled={isLoading}
              >
                <Text className="text-red-500 font-medium text-center">
                  {isLoading ? "Sending..." : "Didn't receive code? Resend"}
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
        <View className="flex-row justify-between items-center px-4 pt-2">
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

        <View className="mt-2">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
          >
            <View className="mr-4">
              <Image
                source={require("@/assets/images/btss.png")}
                style={{ width: 240, height: 132, borderRadius: 12 }}
                className="rounded-lg"
              />
              <Text className="mt-2 text-lg font-medium">Back to School Sale</Text>
            </View>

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

        <View className="mt-6 mx-4">
          <View className="rounded-lg overflow-hidden">
            <Image
              source={require("@/assets/images/calander.png")}
              className="w-full h-58 rounded-lg"
              resizeMode="cover"
            />
          </View>
          <View className="flex-row justify-between items-center mt-4">
            <TouchableOpacity className="flex-1 bg-red-500 px-4 py-3 rounded-full mr-2 items-center">
              <Text className="text-white text-base font-medium">Schedule Order</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-gray-100 px-4 py-3 rounded-full ml-2 items-center">
              <Text className="text-gray-800 text-base font-medium">Browse Items</Text>
            </TouchableOpacity>
          </View>
        </View>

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

        <View className="mt-6">
          <Text className="px-4 text-lg font-medium mb-3">Recommended for You</Text>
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

        <View className="mt-4 mb-8">
          <Text className="px-4 text-lg font-medium mb-3">Deals of the Day</Text>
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