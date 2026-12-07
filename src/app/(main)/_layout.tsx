import { Stack } from 'expo-router';

export default function MainLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" options={{ contentStyle: { backgroundColor: '#FFFFFF' } }} />
      <Stack.Screen name="search" options={bottomModalOptions} />
      <Stack.Screen name="notifications" options={bottomModalOptions} />
      <Stack.Screen name="challenge-setup" options={gamePageOptions} />
      <Stack.Screen name="camera-setup" options={gamePageOptions} />
      <Stack.Screen name="live-chess" options={gamePageOptions} />
      <Stack.Screen name="game-result" options={gamePageOptions} />
      <Stack.Screen name="crown-details" options={gamePageOptions} />
      <Stack.Screen name="tournament-bracket" options={gamePageOptions} />
      <Stack.Screen name="arena-live-match" options={gamePageOptions} />
      <Stack.Screen name="chat/[id]" options={gamePageOptions} />
      <Stack.Screen name="settings" options={gamePageOptions} />
    </Stack>
  );
}

const bottomModalOptions = {
  presentation: 'fullScreenModal' as const,
  animation: 'slide_from_bottom' as const,
  gestureDirection: 'vertical' as const,
  contentStyle: { backgroundColor: '#FFFFFF' },
};

const gamePageOptions = {
  presentation: 'card' as const,
  animation: 'slide_from_right' as const,
  contentStyle: { backgroundColor: '#FFFFFF' },
};
