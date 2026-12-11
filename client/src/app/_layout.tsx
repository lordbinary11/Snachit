import InterRegular from '@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf';
import InterSemiBold from '@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf';
import InterBold from '@expo-google-fonts/inter/700Bold/Inter_700Bold.ttf';
import { router, Stack, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useAppTheme } from '@/theme/theme-provider';
import { DemoProvider } from '@/state/demo-provider';
import { AuthProvider, useAuth } from '@/state/auth-provider';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular: InterRegular,
    Inter_600SemiBold: InterSemiBold,
    Inter_700Bold: InterBold,
  });

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider><DemoProvider><AppNavigation fontsReady={fontsLoaded || !!fontError} /></DemoProvider></AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function AppNavigation({ fontsReady }: { fontsReady: boolean }) {
  const { mode, colors } = useAppTheme();
  const { ready, user } = useAuth();
  const segments = useSegments();
  useEffect(() => {
    if (fontsReady && ready) void SplashScreen.hideAsync();
  }, [fontsReady, ready]);
  useEffect(() => {
    if (!ready) return;
    const group = segments[0];
    if (!user && group === '(main)') router.replace('/(auth)/sign-in');
    if (user && group === '(auth)' && segments[1] !== 'create-account') router.replace('/home');
  }, [ready, user, segments]);
  if (!ready || !fontsReady) return null;
  return (
    <>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(main)" />
        <Stack.Screen name="profile-photo" options={{ headerShown: false }} />
        <Stack.Screen name="interests" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}
