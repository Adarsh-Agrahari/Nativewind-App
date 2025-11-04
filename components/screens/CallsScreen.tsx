import { View, Text, FlatList, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import calls from './data/callsData.json'; // adjust path as needed (e.g. '../data/callsData.json')

export const CallsScreen = () => {
  return (
    <View className="flex-1 bg-white dark:bg-gray-950">
      {/* Header */}
      <View className="bg-blue-600 px-5 pb-4 pt-12">
        <Text className="text-3xl font-bold text-white">Calls</Text>
      </View>

      <FlatList
        data={calls}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable className="flex-row items-center border-b border-gray-200 px-4 py-3 active:bg-gray-100 dark:border-gray-800 dark:active:bg-gray-800">
            <Image source={{ uri: item.avatar }} className="mr-3 h-16 w-16 rounded-full" />
            <View className="flex-1">
              <Text className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                {item.name}
              </Text>
              <View className="flex-row items-center space-x-4 gap-2">
                <Ionicons
                  name={
                    item.type === 'missed'
                      ? 'arrow-up'
                      : item.type === 'incoming'
                        ? 'arrow-down'
                        : 'arrow-forward'
                  }
                  size={14}
                  color={item.type === 'missed' ? 'red' : 'green'}
                />
                <Text className="text-md text-gray-500">{item.time}</Text>
              </View>
            </View>
            <Ionicons name="call" size={24} color="#2563eb" />
          </Pressable>
        )}
      />
    </View>
  );
};
