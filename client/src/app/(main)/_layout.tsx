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
      <Stack.Screen name="edit-profile" options={gamePageOptions} />
      <Stack.Screen name="personal-snatches" options={gamePageOptions} />
      <Stack.Screen name="snatch-request" options={gamePageOptions} />
      <Stack.Screen name="snatch-request-sent" options={gamePageOptions} />
      <Stack.Screen name="incoming-requests" options={gamePageOptions} />
      <Stack.Screen name="crown-qualification" options={gamePageOptions} />
      <Stack.Screen name="crown-final" options={gamePageOptions} />
      <Stack.Screen name="challenge-inbox" options={gamePageOptions} />
      <Stack.Screen name="other-profile" options={gamePageOptions} />
      <Stack.Screen name="challenge-sent" options={gamePageOptions} />
      <Stack.Screen name="my-snatches" options={gamePageOptions} />
      <Stack.Screen name="create-snatch" options={gamePageOptions} />
      <Stack.Screen name="community-crowns" options={gamePageOptions} />
      <Stack.Screen name="create" options={bottomModalOptions} />
      <Stack.Screen name="create-social-challenge" options={gamePageOptions} />
      <Stack.Screen name="social-challenges" options={gamePageOptions} />
      <Stack.Screen name="social-challenge/[id]" options={gamePageOptions} />
      <Stack.Screen name="my-activity" options={gamePageOptions} />
      <Stack.Screen name="share-experience" options={gamePageOptions} />
      <Stack.Screen name="my-circles" options={gamePageOptions} />
      <Stack.Screen name="create-circle" options={gamePageOptions} />
      <Stack.Screen name="circle/[id]" options={gamePageOptions} />
      <Stack.Screen name="circle/[id]/invite" options={gamePageOptions} />
      <Stack.Screen name="demo-controls" options={gamePageOptions} />
      <Stack.Screen name="demo-scenarios" options={gamePageOptions} />
      <Stack.Screen name="demo-coverage" options={gamePageOptions} />
      <Stack.Screen name="admin-simulation" options={gamePageOptions} />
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
