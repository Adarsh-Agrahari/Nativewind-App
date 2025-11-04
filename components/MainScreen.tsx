import { useState } from 'react';
import { View } from 'react-native';
import { BottomTabs } from './BottomTabs';
import { ChatsScreen } from './screens/ChatsScreen';
import { UpdatesScreen } from './screens/UpdatesScreen';
import { CommunitiesScreen } from './screens/CommunitiesScreen';
import { CallsScreen } from './screens/CallsScreen';

export const MainScreen = () => {
  const [activeTab, setActiveTab] = useState('Chats');

  const renderScreen = () => {
    switch (activeTab) {
      case 'Chats':
        return <ChatsScreen />;
      case 'Updates':
        return <UpdatesScreen />;
      case 'Communities':
        return <CommunitiesScreen />;
      case 'Calls':
        return <CallsScreen />;
      default:
        return <ChatsScreen />;
    }
  };

  return (
    <View className="flex-1 bg-white w-full">
      {renderScreen()}
      <View className="absolute bottom-0 left-0 right-0">
        <BottomTabs activeTab={activeTab} onTabChange={setActiveTab} />
      </View>
    </View>
  );
};
