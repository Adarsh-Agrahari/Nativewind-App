import React from 'react';
import { Text, View } from 'react-native';

import { EditScreenInfo } from './EditScreenInfo';
import { BottomTabs } from "./BottomTabs";

type ScreenContentProps = {
  title: string;
  path: string;
  children?: React.ReactNode;
};

export const ScreenContent = ({ title, path, children }: ScreenContentProps) => {
  return (
    <View className={styles.container}>
      <Text className={styles.title}>{title}</Text>
      <View className={styles.separator} />
      <EditScreenInfo path={path} />
      {children}
      <View className="absolute bottom-0 left-0 right-0">
        <BottomTabs />
      </View>
    </View>
  );
};
const styles = {
  container: `items-center flex-1 justify-center bg-blue-200 border-2 border-pink-500`,
  separator: `h-2 rounded-lg my-7 w-4/5 bg-pink-700`,
  title: `text-3xl font-bold text-red-500`,
};
