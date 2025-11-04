import { View, Pressable, Animated } from 'react-native';
import { useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';

type BottomTabsProps = {
  activeTab: string;
  onTabChange: (tabName: string) => void;
};

export const BottomTabs = ({ activeTab, onTabChange }: BottomTabsProps) => {
  const tabs = [
    { name: 'Chats', icon: 'chatbubbles-outline', activeIcon: 'chatbubbles' },
    { name: 'Updates', icon: 'notifications-outline', activeIcon: 'notifications' },
    { name: 'Communities', icon: 'people-outline', activeIcon: 'people' },
    { name: 'Calls', icon: 'call-outline', activeIcon: 'call' },
  ];

  // animation setup
  const animations = useRef(
    tabs.reduce(
      (acc, tab) => {
        acc[tab.name] = {
          scale: new Animated.Value(tab.name === activeTab ? 1.1 : 1),
          opacity: new Animated.Value(tab.name === activeTab ? 1 : 0.5),
        };
        return acc;
      },
      {} as Record<string, { scale: Animated.Value; opacity: Animated.Value }>
    )
  ).current;

  const handlePress = (tabName: string) => {
    onTabChange(tabName);

    tabs.forEach((tab) => {
      const isActive = tab.name === tabName;
      Animated.parallel([
        Animated.spring(animations[tab.name].scale, {
          toValue: isActive ? 1.1 : 1,
          friction: 4,
          useNativeDriver: true,
        }),
        Animated.timing(animations[tab.name].opacity, {
          toValue: isActive ? 1 : 0.5,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  return (
    <View className="flex-row items-center justify-around border-t border-gray-300 bg-white py-2 dark:border-gray-700 dark:bg-gray-900">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.name;
        return (
          <Pressable
            key={tab.name}
            onPress={() => handlePress(tab.name)}
            className="min-h-16 items-center justify-center px-8">
            <Animated.View
              style={{
                transform: [{ scale: animations[tab.name].scale }],
                opacity: animations[tab.name].opacity,
              }}>
              <Ionicons
                name={isActive ? (tab.activeIcon as any) : (tab.icon as any)}
                size={26}
                color={isActive ? '#2563eb' : '#1f1f1f'}
              />
            </Animated.View>

            {isActive && (
              <Animated.Text
                style={{
                  opacity: animations[tab.name].opacity,
                  transform: [{ scale: animations[tab.name].scale }],
                }}
                className="mt-1 text-xs font-semibold text-blue-600">
                {tab.name}
              </Animated.Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
};
