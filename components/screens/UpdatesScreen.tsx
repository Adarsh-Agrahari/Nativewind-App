import { View, Text, FlatList, Image, Pressable } from "react-native";
import updates from "./data/updatesData.json"; 

export const UpdatesScreen = () => {
  return (
    <View className="flex-1 bg-gray-100 dark:bg-gray-950">
      {/* Header */}
      <View className="bg-blue-600 px-5 pb-4 pt-12">
        <Text className="text-3xl font-bold text-white">Updates</Text>
      </View>

      {/* Card List */}
      <FlatList
        data={updates}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 120,
        }}
        renderItem={({ item }) => (
          <Pressable className="mb-5 rounded-2xl bg-white p-5 shadow-lg shadow-gray-300 dark:bg-gray-900 dark:shadow-black active:opacity-80">
            <View className="flex-row items-center mb-3">
              <Image
                source={{ uri: item.avatar }}
                className="h-14 w-14 rounded-full border-4 border-green-400 mr-4"
              />
              <View className="flex-1">
                <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  {item.name}
                </Text>
                <Text className="text-sm text-gray-500">{item.time}</Text>
              </View>
            </View>
            <Text className="text-lg text-gray-700 dark:text-gray-300">
              {item.status}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
};
