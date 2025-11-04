import { View, Text, Pressable } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons'; // Expo's icon pack

export const BottomTabs = () => {
  const [activeTab, setActiveTab] = useState('Chats');

  const tabs = [
    { name: 'Chats', icon: 'chatbubbles-outline', activeIcon: 'chatbubbles' },
    { name: 'Updates', icon: 'notifications-outline', activeIcon: 'notifications' },
    { name: 'Communities', icon: 'people-outline', activeIcon: 'people' },
    { name: 'Calls', icon: 'call-outline', activeIcon: 'call' },
  ];

  return (
    <View className="flex-row items-center justify-around border-t border-gray-300 bg-white py-2 dark:border-gray-700 dark:bg-gray-900">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.name;
        return (
          <Pressable key={tab.name} className="items-center justify-center px-10 min-h-16" onPress={() => setActiveTab(tab.name)}>
            <Ionicons
              name={isActive ? (tab.activeIcon as any) : (tab.icon as any)}
              size={26}
              color={isActive ? '#2563eb' : '#6b7280'} // blue-600 or gray-500
            />
            {isActive && (
              <Text className="mt-1 text-xs font-semibold text-blue-600">{tab.name}</Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
};
