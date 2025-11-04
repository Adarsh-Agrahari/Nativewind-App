import { View, Text, FlatList, Image, Pressable } from 'react-native';
import communities from './data/communitiesData.json';

export const CommunitiesScreen = () => {
  return (
    <View className="flex-1 bg-white dark:bg-gray-950">
      {/* Header */}
      <View className="bg-blue-600 px-5 pb-4 pt-12">
        <Text className="text-3xl font-bold text-white">Communities</Text>
      </View>

      <FlatList
        data={communities}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <Pressable className="flex-row items-center border-b border-gray-200 px-5 py-4 active:bg-gray-100 dark:border-gray-800 dark:active:bg-gray-800">
            <Image source={{ uri: item.avatar }} className="mr-4 h-16 w-16 rounded-xl" />
            <View className="flex-1">
              <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">
                {item.name}
              </Text>
              <Text className="mt-1 text-md text-gray-600 dark:text-gray-400">
                {item.description}
              </Text>
              <Text className="mt-1 text-sm text-gray-500">{item.members}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
};
