import { Tabs } from 'expo-router';

import { HomeFooter } from '@/components/home/home-footer';

export default function MainTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: 'none',
        lazy: false,
        sceneStyle: { backgroundColor: '#FFFFFF' },
      }}
      tabBar={(props) => <HomeFooter state={props.state} onNavigate={props.navigateToTab} />}
    >
      <Tabs.Screen name="home" options={{ title: 'Feed' }} />
      <Tabs.Screen name="games" options={{ title: 'Games' }} />
      <Tabs.Screen name="arena" options={{ title: 'Arena' }} />
      <Tabs.Screen name="chats" options={{ title: 'Chats' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
