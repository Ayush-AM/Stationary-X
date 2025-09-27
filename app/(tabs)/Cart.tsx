import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Image, Modal } from 'react-native';
import React, { useState, useEffect } from 'react';
import { router } from 'expo-router';
import { Feather, Ionicons } from '@expo/vector-icons';

// --- Types ---
// Added a description field to match the new design
type CartItem = {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image: any;
  description: string;
};

// --- Mock Data ---
// In a real app, this would come from your state management (e.g., Redux, Zustand) or context.
const initialCartItems: CartItem[] = [
  {
    id: '1',
    name: 'Premium Notebook',
    quantity: 2,
    price: 12.99,
    image: require('@/assets/images/sn.png'), // Replace with your actual image path
    description: 'This notebook features high-quality paper, a durable cover, and a lay-flat binding for easy writing. Perfect for students and professionals.',
  },
  {
    id: '2',
    name: 'Pen Set',
    quantity: 1,
    price: 5.50,
    image: require('@/assets/images/bpp.png'), // Replace with your actual image path
    description: 'A set of premium pens with smooth ink flow. Ideal for writing, drawing, and everyday office tasks. Comes in a pack of 5 assorted colors.',
  },
  {
    id: '3',
    name: 'Sticky Notes',
    quantity: 3,
    price: 3.00,
    image: require('@/assets/images/df.png'), // Replace with your actual image path
    description: 'Colorful sticky notes to help you organize your tasks and reminders. Strong adhesive but removes cleanly. Includes 3 pads of 100 sheets each.',
  },
];

// --- Reusable Components ---
const SectionHeader = ({ title }: { title: string }) => (
  <Text className="text-xl font-bold text-gray-800 mt-9 mb-4">{title}</Text>
);

// --- Main Cart Component ---
export default function Cart() {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [deliveryOption, setDeliveryOption] = useState('immediate');
  const [currentScreen, setCurrentScreen] = useState('cart');
  const [selectedProduct, setSelectedProduct] = useState<CartItem | null>(null);
  // State to manage quantity on the product detail page
  const [productQuantity, setProductQuantity] = useState(1);
  // State for the new time scheduler
  const [selectedHour, setSelectedHour] = useState(12);
  const [selectedMinute, setSelectedMinute] = useState(15);
  // State for cancel order modal
  const [isCancelModalVisible, setIsCancelModalVisible] = useState(false);
  // State for individual product cancel
  const [productToCancel, setProductToCancel] = useState<CartItem | null>(null);


  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 2;
  const total = subtotal + deliveryFee;

  // Effect to update the quantity when a product is selected
  useEffect(() => {
    if (selectedProduct) {
      setProductQuantity(selectedProduct.quantity);
    }
  }, [selectedProduct]);

  // Handler to update the cart. In a real app, this would dispatch an action.
  const handleUpdateCart = () => {
    if (!selectedProduct) return;

    const updatedCart = cartItems.map(item =>
      item.id === selectedProduct.id ? { ...item, quantity: productQuantity } : item
    );
    setCartItems(updatedCart);
    setCurrentScreen('cart'); // Go back to cart after updating
  };

  // Handler to cancel the order
  const handleCancelOrder = () => {
    setIsCancelModalVisible(true);
  };

  const confirmCancelOrder = () => {
    setCartItems([]);
    setIsCancelModalVisible(false);
  };

  const handleCancelProduct = (product: CartItem) => {
    setProductToCancel(product);
  };

  const confirmCancelProduct = () => {
    if (productToCancel) {
      setCartItems(cartItems.filter(item => item.id !== productToCancel.id));
      setProductToCancel(null);
    }
  };
  
  // --- Change Time Screen ---
  if (currentScreen === 'schedule') {
    return (
      <SafeAreaView className="flex-1 bg-white">
        {/* Header */}
        <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-200 mt-12">
          <TouchableOpacity onPress={() => setCurrentScreen('product')}>
            <Ionicons name="close" size={28} color="black" />
          </TouchableOpacity>
          <Text className="flex-1 text-xl font-bold text-center">Change Time</Text>
          <View className="w-7" />
        </View>

        <ScrollView className="flex-1 p-5">
            {/* Current Time */}
            <Text className="text-2xl font-bold text-gray-800">Current Time</Text>
            <Text className="text-lg text-gray-500 mt-1">Order #12345</Text>
            <Text className="text-lg text-gray-500">Today, {selectedHour.toString().padStart(2, '0')}:{selectedMinute.toString().padStart(2, '0')}</Text>

            {/* Select New Time */}
            <Text className="text-2xl font-bold text-gray-800 mt-10 mb-4">Select New Time</Text>

            <View className="flex-row justify-center items-center h-48">
                {/* Hours Column */}
                <View className="items-center px-8">
                    <TouchableOpacity onPress={() => setSelectedHour(11)}>
                        <Text className={`text-3xl py-2 ${selectedHour === 11 ? 'text-black font-bold' : 'text-gray-300'}`}>11</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        onPress={() => setSelectedHour(12)} 
                        className={`${selectedHour === 12 ? 'bg-gray-100' : ''} rounded-lg my-1 w-24 items-center`}
                    >
                        <Text className={`text-4xl font-bold text-center py-2 ${selectedHour === 12 ? 'text-black' : 'text-gray-400'}`}>12</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setSelectedHour(13)}>
                        <Text className={`text-3xl py-2 ${selectedHour === 13 ? 'text-black font-bold' : 'text-gray-300'}`}>13</Text>
                    </TouchableOpacity>
                </View>

                {/* Colon */}
                <Text className="text-4xl font-bold text-gray-400 px-2">:</Text>

                {/* Minutes Column */}
                <View className="items-center px-8">
                    <TouchableOpacity onPress={() => setSelectedMinute(0)}>
                        <Text className={`text-3xl py-2 ${selectedMinute === 0 ? 'text-black font-bold' : 'text-gray-300'}`}>00</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        onPress={() => setSelectedMinute(15)} 
                        className={`${selectedMinute === 15 ? 'bg-gray-100' : ''} rounded-lg my-1 w-24 items-center`}
                    >
                        <Text className={`text-4xl font-bold text-center py-2 ${selectedMinute === 15 ? 'text-black' : 'text-gray-400'}`}>15</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setSelectedMinute(30)}>
                        <Text className={`text-3xl py-2 ${selectedMinute === 30 ? 'text-black font-bold' : 'text-gray-300'}`}>30</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
        
        {/* Action Buttons */}
        <View className="p-4 bg-white border-t border-gray-100 flex-row space-x-4">
          <TouchableOpacity 
            className="flex-1 bg-gray-100 py-4 rounded-full items-center justify-center"
            onPress={() => setCurrentScreen('product')}
          >
            <Text className="text-black text-lg font-bold">Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            className="flex-1 bg-red-600 py-4 rounded-full items-center justify-center"
            onPress={() => {
                // In a real app, you'd save the new time here and link it to the order
                setCurrentScreen('cart'); // Go back to cart after confirming
            }}
          >
            <Text className="text-white text-lg font-bold">Confirm Change</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // --- Product Detail Screen ---
  if (currentScreen === 'product' && selectedProduct) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        {/* Product Header */}
        <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-200 mt-12">
          <TouchableOpacity onPress={() => setCurrentScreen('cart')}>
            <Feather name="arrow-left" size={24} color="black" />
          </TouchableOpacity>
          <Text className="flex-1 text-xl font-bold text-center">Product Details</Text>
          <View className="w-6" />
        </View>

        <ScrollView className="flex-1">
          <View className="p-4">
            {/* Product Image */}
            <View className="bg-gray-100 rounded-xl p-4">
                 <Image
                    source={selectedProduct.image}
                    className="w-full h-80 rounded-lg"
                    resizeMode="contain"
                 />
            </View>

            {/* Product Info */}
            <View className="mt-6">
              <Text className="text-3xl font-bold text-gray-900">{selectedProduct.name}</Text>
              <Text className="text-gray-600 mt-3 text-base leading-6">
                {selectedProduct.description}
              </Text>

              <Text className="text-lg font-semibold text-gray-800 mt-6 mb-2">Price</Text>
              <Text className="text-3xl text-red-500 font-bold">${selectedProduct.price.toFixed(2)}</Text>
              
              <Text className="text-lg font-semibold text-gray-800 mt-6 mb-2">Quantity</Text>
              <View className="flex-row items-center justify-between bg-gray-100 rounded-full p-2 max-w-[180px]">
                <TouchableOpacity 
                    onPress={() => setProductQuantity(q => Math.max(1, q - 1))}
                    className="bg-white w-10 h-10 rounded-full items-center justify-center shadow"
                >
                  <Feather name="minus" size={20} color="black" />
                </TouchableOpacity>
                <Text className="text-xl font-bold text-gray-800">{productQuantity}</Text>
                 <TouchableOpacity 
                    onPress={() => setProductQuantity(q => q + 1)}
                    className="bg-white w-10 h-10 rounded-full items-center justify-center shadow"
                >
                  <Feather name="plus" size={20} color="black" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Action Buttons */}
        <View className="p-4 bg-white border-t border-gray-100">
          <View className="flex-row space-x-4 mb-3">
            <TouchableOpacity 
              className="flex-1 bg-gray-200 py-4 rounded-full items-center justify-center"
              onPress={() => setCurrentScreen('schedule')}
            >
              <Text className="text-black text-lg font-bold">Schedule Later</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              className="flex-1 bg-red-600 py-4 rounded-full items-center justify-center"
              onPress={handleUpdateCart}
            >
              <Text className="text-white text-lg font-bold">Add to Cart</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity
            className="bg-red-100 py-3 rounded-full items-center justify-center"
            onPress={() => handleCancelProduct(selectedProduct!)}
          >
            <Text className="text-red-600 font-bold">Cancel This Item</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // --- Cart Screen ---
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-200 mt-12">
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">Cart</Text>
        <View className="w-6" />
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}>
        {/* Cart Items */}
        <View className="mt-4">
          {cartItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              className="flex-row items-center justify-between bg-white p-3 rounded-xl mb-3 shadow-sm"
              onPress={() => {
                setSelectedProduct(item);
                setCurrentScreen('product');
              }}
            >
              <View className="flex-row items-center">
                <Image source={item.image} className="w-16 h-16 rounded-lg bg-gray-100" resizeMode="contain" />
                <View className="ml-4">
                  <Text className="text-base font-bold text-gray-800">{item.name}</Text>
                  <Text className="text-sm text-gray-500">Quantity: {item.quantity}</Text>
                </View>
              </View>
              <View className="flex-row items-center">
                <Text className="text-lg font-bold text-gray-800">${(item.price * item.quantity).toFixed(2)}</Text>
                <Feather name="chevron-right" size={20} color="#9CA3AF" className="ml-2" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Delivery Options */}
        <SectionHeader title="Delivery Options" />
        <View className="space-y-3">
          <TouchableOpacity
            onPress={() => setDeliveryOption('immediate')}
            className={`flex-row items-center p-4 rounded-xl border ${deliveryOption === 'immediate' ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-white'}`}
          >
            <Ionicons name={deliveryOption === 'immediate' ? 'radio-button-on' : 'radio-button-off'} size={24} color={deliveryOption === 'immediate' ? '#EF4444' : '#D1D5DB'} />
            <View className="ml-4">
              <Text className="text-base font-bold text-gray-800">Immediate Delivery</Text>
              <Text className="text-sm text-gray-500">Get your order as soon as possible</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setDeliveryOption('schedule')}
            className={`flex-row items-center p-4 rounded-xl border ${deliveryOption === 'schedule' ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-white'}`}
          >
            <Ionicons name={deliveryOption === 'schedule' ? 'radio-button-on' : 'radio-button-off'} size={24} color={deliveryOption === 'schedule' ? '#EF4444' : '#D1D5DB'} />
            <View className="ml-4">
              <Text className="text-base font-bold text-gray-800">Schedule Delivery</Text>
              <Text className="text-sm text-gray-500">Choose a specific date and time</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Delivery & Payment */}
        <SectionHeader title="Delivery Address" />
        <TouchableOpacity className="flex-row items-center justify-between bg-white p-4 rounded-xl">
            <View>
                <Text className="text-base font-bold text-gray-800">Dorm</Text>
                <Text className="text-sm text-gray-500">456 Campus Rd, Anytown</Text>
            </View>
            <Feather name="chevron-right" size={22} color="#6B7280" />
        </TouchableOpacity>

        <SectionHeader title="Payment Method" />
        <TouchableOpacity className="flex-row items-center justify-between bg-white p-4 rounded-xl">
            <View className="flex-row items-center">
                 <View className="w-6 h-6 border-2 border-gray-300 rounded-md mr-4" />
                <Text className="text-base font-bold text-gray-800">Credit Card</Text>
            </View>
            <Feather name="chevron-right" size={22} color="#6B7280" />
        </TouchableOpacity>

        {/* Order Summary */}
        <SectionHeader title="Order Summary" />
        <View className="bg-white p-4 rounded-xl space-y-3">
          <View className="flex-row justify-between items-center">
            <Text className="text-base text-gray-600">Subtotal</Text>
            <Text className="text-base font-semibold text-gray-800">${subtotal.toFixed(2)}</Text>
          </View>
          <View className="flex-row justify-between items-center">
            <Text className="text-base text-gray-600">Delivery</Text>
            <Text className="text-base font-semibold text-gray-800">${deliveryFee.toFixed(2)}</Text>
          </View>
            <View className="border-t border-dashed border-gray-200 my-2" />
          <View className="flex-row justify-between items-center">
            <Text className="text-lg font-bold text-gray-800">Total</Text>
            <Text className="text-lg font-bold text-gray-800">${total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Cancel Order Button */}
        <View className="mt-6">
          <TouchableOpacity 
            className="bg-gray-200 py-4 rounded-xl items-center justify-center"
            onPress={handleCancelOrder}
          >
            <Text className="text-gray-800 text-lg font-bold">Cancel Order</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Sticky Confirm Button */}
      <View className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100">
        <TouchableOpacity className="bg-red-600 py-4 rounded-full items-center justify-center">
          <Text className="text-white text-lg font-bold">Confirm & Pay</Text>
        </TouchableOpacity>
      </View>

      {/* Cancel Order Modal */}
      <Modal visible={isCancelModalVisible} animationType="slide" transparent>
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6">
            <View className="items-center mb-6">
              <View className="w-12 h-1 bg-gray-300 rounded-full mb-4" />
              <Text className="text-2xl font-bold text-gray-900 mb-2">Cancel Order</Text>
              <Text className="text-gray-500 text-center">
                Are you sure you want to cancel this order? All items will be removed from your cart.
              </Text>
            </View>

            <View className="flex-row space-x-4">
              <TouchableOpacity
                className="flex-1 bg-gray-200 py-4 rounded-xl items-center justify-center"
                onPress={() => setIsCancelModalVisible(false)}
              >
                <Text className="text-gray-800 text-lg font-bold">Keep Order</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                className="flex-1 bg-red-600 py-4 rounded-xl items-center justify-center"
                onPress={confirmCancelOrder}
              >
                <Text className="text-white text-lg font-bold">Cancel Order</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Cancel Individual Product Modal */}
      <Modal visible={!!productToCancel} animationType="slide" transparent>
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6">
            <View className="items-center mb-6">
              <View className="w-12 h-1 bg-gray-300 rounded-full mb-4" />
              <Text className="text-2xl font-bold text-gray-900 mb-2">Cancel Item</Text>
              <Text className="text-gray-500 text-center">
                Are you sure you want to remove {productToCancel?.name} from your cart?
              </Text>
            </View>

            <View className="flex-row space-x-4">
              <TouchableOpacity
                className="flex-1 bg-gray-200 py-4 rounded-xl items-center justify-center"
                onPress={() => setProductToCancel(null)}
              >
                <Text className="text-gray-800 text-lg font-bold">Keep Item</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                className="flex-1 bg-red-600 py-4 rounded-xl items-center justify-center"
                onPress={confirmCancelProduct}
              >
                <Text className="text-white text-lg font-bold">Remove Item</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

