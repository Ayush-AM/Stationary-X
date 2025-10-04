import { View, Text, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useState, useEffect } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { getToken } from '@/utils/tokenStorage';

export default function ScheduledOrderDetails() {
  const { id: orderId } = useLocalSearchParams<{ id: string }>();
  const currentDate = new Date();
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
  const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());
  const [availableSlots, setAvailableSlots] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        router.push('/scheduled-orders');
        return true;
      };
      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription?.remove();
    }, [])
  );

  const fetchAvailableSlots = async (date: string) => {
    try {
      const token = await getToken();
      if (!token) return;
      
      console.log('Fetching slots for date:', date);
      const response = await fetch(`https://stationaryx-bd.onrender.com/api/v1/slots/${date}`, {
        method: 'GET',
        headers: {
          'Authorization': token,
          'Content-Type': 'application/json',
        },
      });
      
      console.log('Response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Slots API Response:', JSON.stringify(data, null, 2));
        setAvailableSlots(data.slots || data || []);
      } else {
        console.log('Failed to fetch slots, status:', response.status);
      }
    } catch (error) {
      console.error('Error fetching slots:', error);
    }
  };

  const bookSlot = async () => {
    if (!selectedSlotId || !orderId) return;
    
    setLoading(true);
    const token = await getToken();
    if (!token) {
      setLoading(false);
      Alert.alert('Error', 'Authentication required');
      return;
    }
    
    try {
      const response = await fetch(`https://stationaryx-bd.onrender.com/api/v1/slots/${selectedSlotId}/book`, {
        method: 'POST',
        headers: {
          'Authorization': token,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ value: orderId }),
      });

      if (response.ok) {
        Alert.alert('Success', 'Order rescheduled successfully!', [
          { text: 'OK', onPress: () => router.push('/scheduled-orders') }
        ]);
      } else {
        Alert.alert('Error', 'Failed to reschedule order');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to reschedule order');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedDate) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`;
      setSelectedSlotId(null);
      setSelectedTime(null);
      fetchAvailableSlots(dateStr);
    } else {
      setAvailableSlots([]);
      setSelectedSlotId(null);
      setSelectedTime(null);
    }
  }, [selectedDate, currentMonth, currentYear]);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const generateCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const calendarDays = [];

    for (let i = 0; i < firstDay; i++) {
      calendarDays.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      calendarDays.push(day);
    }

    return calendarDays;
  };

  const calendarDays = generateCalendar();

  const renderDate = (date: number | null, index: number) => {
    if (date === null) {
      return <View key={`empty-${index}`} className="w-[14.28%] h-12" />;
    }

    const isSelected = selectedDate === date;
    const isToday = date === currentDate.getDate() && 
                   currentMonth === currentDate.getMonth() && 
                   currentYear === currentDate.getFullYear();
    
    const isPastDate = currentYear < currentDate.getFullYear() ||
                      (currentYear === currentDate.getFullYear() && currentMonth < currentDate.getMonth()) ||
                      (currentYear === currentDate.getFullYear() && currentMonth === currentDate.getMonth() && date < currentDate.getDate());

    return (
      <TouchableOpacity
        key={`date-${date}`}
        onPress={() => !isPastDate && setSelectedDate(date)}
        className="w-[14.28%] h-12 justify-center items-center"
        disabled={isPastDate}
      >
        <View className={`w-10 h-10 rounded-full justify-center items-center ${
          isSelected ? 'bg-red-500' : 
          isToday ? 'bg-blue-100' : 
          isPastDate ? 'bg-gray-100' : 'bg-white'
        }`}>
          <Text className={`text-base ${
            isSelected ? 'text-white' : 
            isToday ? 'text-blue-600' : 
            isPastDate ? 'text-gray-400' : 'text-black'
          }`}>{date}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderSlot = (slot: any) => {
    const isSelected = selectedSlotId === slot.id;
    const timeDisplay = slot.slot || `${slot.startTime || ''} - ${slot.endTime || ''}`;
    const isAvailable = slot.capacity && slot.bookedCount !== undefined ? slot.capacity > slot.bookedCount : true;
    
    return (
      <TouchableOpacity
        key={slot.id}
        onPress={() => {
          if (isAvailable) {
            setSelectedSlotId(slot.id);
            setSelectedTime(timeDisplay);
          }
        }}
        className={`px-4 py-3 rounded-lg m-1.5 ${isSelected ? 'bg-red-500' : isAvailable ? 'bg-gray-100' : 'bg-gray-200'}`}
        disabled={!isAvailable}
      >
        <Text className={`font-medium ${isSelected ? 'text-white' : isAvailable ? 'text-gray-800' : 'text-gray-400'}`}>
          {timeDisplay}
        </Text>
        {!isAvailable && (
          <Text className="text-xs text-gray-400 mt-1">Full</Text>
        )}
        {slot.capacity && slot.bookedCount !== undefined && (
          <Text className="text-xs text-gray-500 mt-1">{slot.bookedCount}/{slot.capacity}</Text>
        )}
      </TouchableOpacity>
    );
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    }
    setSelectedDate(null);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center px-4 py-4">
        <TouchableOpacity onPress={() => router.push('/scheduled-orders')}>
          <Feather name="x" size={24} color="black" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold text-center">Select a time</Text>
        <View className="w-6" />
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        <View className="px-4 mt-4">
          <View className="flex-row justify-between items-center mb-4">
            <TouchableOpacity onPress={() => navigateMonth('prev')}>
              <Feather name="chevron-left" size={24} color="black" />
            </TouchableOpacity>
            <Text className="text-lg font-semibold">
              {monthNames[currentMonth]} {currentYear}
            </Text>
            <TouchableOpacity onPress={() => navigateMonth('next')}>
              <Feather name="chevron-right" size={24} color="black" />
            </TouchableOpacity>
          </View>

          <View className="flex-row justify-around mb-2">
            {daysOfWeek.map((day, index) => (
              <Text key={index} className="w-[14.28%] text-center text-gray-500 font-medium">{day}</Text>
            ))}
          </View>

          <View className="flex-row flex-wrap">
            {calendarDays.map((date, index) => renderDate(date, index))}
          </View>
        </View>

        <View className="px-4 mt-8">
          <Text className="text-xl font-bold mb-3">Available times</Text>
          {selectedDate ? (
            <View className="flex-row flex-wrap justify-start">
              {availableSlots.length > 0 ? (
                availableSlots.map(slot => renderSlot(slot))
              ) : (
                <Text className="text-gray-500 text-center w-full py-4">No slots available for this date</Text>
              )}
            </View>
          ) : (
            <Text className="text-gray-500 text-center py-4">Please select a date first</Text>
          )}
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-200 flex-row justify-between items-center">
        <TouchableOpacity 
          className="flex-1 bg-gray-100 py-4 rounded-lg mr-2"
          onPress={() => router.push('/scheduled-orders')}
        >
          <Text className="text-center text-lg font-bold text-gray-800">Go Back</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          className={`flex-1 py-4 rounded-lg ml-2 ${selectedDate && selectedSlotId && !loading ? 'bg-red-500' : 'bg-gray-300'}`}
          disabled={!selectedDate || !selectedSlotId || loading}
          onPress={bookSlot}
        >
          <Text className={`text-center text-lg font-bold ${selectedDate && selectedSlotId && !loading ? 'text-white' : 'text-gray-500'}`}>
            {loading ? 'Booking...' : 'Confirm Selection'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
