import { View, Text, FlatList, Image, Pressable } from 'react-native';
import chats from './data/chatsData.json'; // adjust path if needed

export const ChatsScreen = () => {
  return (
    <View className="flex-1 bg-white dark:bg-gray-950">
      {/* Header */}
      <View className="bg-blue-600 px-5 pb-4 pt-12">
        <Text className="text-3xl font-bold text-white">Chats</Text>
      </View>

      {/* Chat List */}
      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <Pressable className="flex-row items-center border-b border-gray-200 px-5 py-4 active:bg-gray-100 dark:border-gray-800 dark:active:bg-gray-800">
            <Image source={{ uri: item.avatar }} className="mr-3 h-16 w-16 rounded-full" />
            <View className="flex-1">
              <View className="flex-row justify-between">
                <Text className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  {item.name}
                </Text>
                <Text className="text-base text-gray-500">{item.time}</Text>
              </View>
              <Text numberOfLines={1} className="text-md text-gray-600 dark:text-gray-400">
                {item.message}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
};
