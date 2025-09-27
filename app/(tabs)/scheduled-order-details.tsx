import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { BackHandler } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function ScheduledOrderDetails() {
  const currentDate = new Date();
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
  const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());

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

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const availableTimes = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM'];

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Get number of days in current month
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get first day of the month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  // Generate calendar grid
  const generateCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const calendarDays = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      calendarDays.push(null);
    }

    // Add all days of the month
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
    
    // Disable past dates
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

  const renderTime = (time: string) => {
    const isSelected = selectedTime === time;
    return (
      <TouchableOpacity
        key={time}
        onPress={() => setSelectedTime(time)}
        className={`px-4 py-3 rounded-lg m-1.5 ${isSelected ? 'bg-red-500' : 'bg-gray-100'}`}
      >
        <Text className={`font-medium ${isSelected ? 'text-white' : 'text-gray-800'}`}>{time}</Text>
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
    setSelectedDate(null); // Reset selected date when changing months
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
          {/* Month Navigator */}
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

          {/* Days of the Week */}
          <View className="flex-row justify-around mb-2">
            {daysOfWeek.map((day, index) => (
              <Text key={index} className="w-[14.28%] text-center text-gray-500 font-medium">{day}</Text>
            ))}
          </View>

          {/* Calendar Grid */}
          <View className="flex-row flex-wrap">
            {calendarDays.map((date, index) => renderDate(date, index))}
          </View>
        </View>

        {/* Available Times */}
        <View className="px-4 mt-8">
          <Text className="text-xl font-bold mb-3">Available times</Text>
          <View className="flex-row flex-wrap justify-start">
            {availableTimes.map(time => renderTime(time))}
          </View>
        </View>
      </ScrollView>

      {/* Footer Buttons */}
      <View className="absolute bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-200 flex-row justify-between items-center">
        <TouchableOpacity 
          className="flex-1 bg-gray-100 py-4 rounded-lg mr-2"
          onPress={() => router.push('/scheduled-orders')}
        >
          <Text className="text-center text-lg font-bold text-gray-800">Go Back</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          className={`flex-1 py-4 rounded-lg ml-2 ${selectedDate && selectedTime ? 'bg-red-500' : 'bg-gray-300'}`}
          disabled={!selectedDate || !selectedTime}
        >
          <Text className={`text-center text-lg font-bold ${selectedDate && selectedTime ? 'text-white' : 'text-gray-500'}`}>
            Confirm Selection
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
