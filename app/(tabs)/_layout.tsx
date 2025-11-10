import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="bai1"
        options={{
          title: 'Bài 1',
        }}
      />
      <Tabs.Screen
        name="bai2"
        options={{
          title: 'Bài 2',
        }}
      />
      <Tabs.Screen
        name="bai3"
        options={{
          title: 'Bài 3',
        }}
      />
      <Tabs.Screen
        name="bai4"
        options={{
          title: 'Bài 4',
        }}
      />
      <Tabs.Screen
        name="dubaothoitiet"
        options={{
          title: 'Bài 5',
        }}
      />
    </Tabs>
  );
}