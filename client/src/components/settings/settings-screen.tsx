import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { GameTopSpace } from '@/components/games/game-ui';
import BackArrow from '../../../assets/figma/games-challenge-arrow-left.svg';
import { fonts, fontSizes } from '@/constants/design';
import { useAppTheme, themes, type ThemeMode } from '@/theme/theme-provider';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useState } from 'react';
import { useAuth } from '@/state/auth-provider';

export function SettingsScreen() {
  const { mode, colors, setMode } = useAppTheme();
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const { signOut, user } = useAuth();

  return <View style={[styles.screen, { backgroundColor: colors.background }]}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(58), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', gap: dimension(14) }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Back to profile" hitSlop={8} onPress={() => router.canGoBack() ? router.back() : router.replace('/(main)/(tabs)/profile')}><BackArrow color={colors.ink} /></Pressable>
      <Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(fontSizes.title) }}>Settings</Text>
    </View>
    <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(12), paddingBottom: dimension(32), gap: dimension(24) }} showsVerticalScrollIndicator={false}>
      <View style={{ gap: dimension(12) }}>
        <Text style={{ color: colors.muted, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.label), letterSpacing: 0.8 }}>APPEARANCE</Text>
        <View style={{ borderRadius: dimension(16), backgroundColor: colors.surface, padding: dimension(16), gap: dimension(10) }}>
          <Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodyLarge) }}>Theme</Text>
          <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.bodySmall), lineHeight: fontSize(fontSizes.bodyLarge) }}>Choose how Snachit looks on this device.</Text>
          <View style={{ flexDirection: 'row', gap: dimension(10), marginTop: dimension(4) }}>
            {(Object.keys(themes) as ThemeMode[]).map(themeMode => {
              const selected = mode === themeMode;
              return <Pressable key={themeMode} accessibilityRole="radio" accessibilityState={{ selected }} onPress={() => setMode(themeMode)} style={{ flex: 1, minHeight: dimension(48), borderRadius: dimension(12), borderWidth: selected ? dimension(1.5) : StyleSheet.hairlineWidth, borderColor: selected ? colors.coral : colors.divider, backgroundColor: selected ? colors.subtle : colors.field, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: colors.ink, fontFamily: selected ? fonts.semibold : fonts.regular, fontSize: fontSize(fontSizes.bodySmall) }}>{themes[themeMode].label}</Text>
              </Pressable>;
            })}
          </View>
        </View>
        <View style={{ borderRadius: dimension(16), backgroundColor: colors.surface, padding: dimension(16), gap: dimension(5) }}>
          <Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Seasonal themes</Text>
          <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption), lineHeight: fontSize(fontSizes.body) }}>Festive looks will appear here during special seasons.</Text>
          <Text style={{ color: colors.coral, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.label), marginTop: dimension(4) }}>Coming in season</Text>
        </View>
      </View>
      <View style={{ gap: dimension(12) }}>
        <Text style={{ color: colors.muted, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.label), letterSpacing: 0.8 }}>PREFERENCES</Text>
        <View style={{ minHeight: dimension(62), borderRadius: dimension(14), paddingHorizontal: dimension(16), backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flex: 1, gap: dimension(3) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Push notifications</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption) }}>Game invites, messages and activity</Text></View>
          <Pressable accessibilityRole="switch" accessibilityState={{ checked: notificationsEnabled }} accessibilityLabel="Push notifications" onPress={() => setNotificationsEnabled(value => !value)} style={{ width: dimension(46), height: dimension(28), borderRadius: dimension(14), padding: dimension(3), backgroundColor: notificationsEnabled ? colors.coral : colors.divider, justifyContent: 'center' }}>
            <View style={{ width: dimension(22), height: dimension(22), borderRadius: dimension(11), backgroundColor: '#FFFFFF', alignSelf: notificationsEnabled ? 'flex-end' : 'flex-start' }} />
          </Pressable>
        </View>
        <SettingRow title="Privacy and safety" subtitle="Manage who can contact you" colors={colors} dimension={dimension} fontSize={fontSize} />
        <View style={{ borderRadius: dimension(14), padding: dimension(16), backgroundColor: colors.surface, gap: dimension(4) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>{user?.displayName ?? 'Account'}</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption) }}>{user?.email ?? 'Signed-in account'}</Text></View>
        <Pressable onPress={() => Alert.alert('Sign out?', 'You can sign in again at any time.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Sign out', style: 'destructive', onPress: () => void signOut().then(() => router.replace('/(auth)/sign-in')) }])} style={{ minHeight: dimension(48), borderRadius: dimension(12), borderWidth: 1, borderColor: colors.divider, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: colors.coral, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Sign out</Text></Pressable>
      </View>
      <View style={{ gap: dimension(12) }}>
        <Text style={{ color: colors.muted, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.label), letterSpacing: 0.8 }}>FRONTEND SIMULATION</Text>
        <Pressable onPress={() => router.push('/demo-controls')} style={{ minHeight: dimension(62), borderRadius: dimension(14), paddingHorizontal: dimension(16), backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><View style={{ gap: dimension(3) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Demo controls</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption) }}>Switch users, seed events, and inspect state</Text></View><Text style={{ color: colors.muted, fontSize: fontSize(22) }}>›</Text></Pressable>
        <Pressable onPress={() => router.push('/demo-scenarios')} style={{ minHeight: dimension(62), borderRadius: dimension(14), paddingHorizontal: dimension(16), backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><View style={{ gap: dimension(3) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Demo scenarios and coverage</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption) }}>Run the manual journey checklist</Text></View><Text style={{ color: colors.muted, fontSize: fontSize(22) }}>›</Text></Pressable>
      </View>
    </ScrollView>
  </View>;
}

function SettingRow({ title, subtitle, colors, dimension, fontSize }: { title: string; subtitle: string; colors: ReturnType<typeof useAppTheme>['colors']; dimension: (n: number) => number; fontSize: (n: number) => number }) {
  return <Pressable accessibilityRole="button" style={{ minHeight: dimension(62), borderRadius: dimension(14), paddingHorizontal: dimension(16), backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
    <View style={{ gap: dimension(3) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>{title}</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption) }}>{subtitle}</Text></View>
    <Text style={{ color: colors.muted, fontSize: fontSize(22) }}>›</Text>
  </Pressable>;
}

const styles = StyleSheet.create({ screen: { flex: 1, alignItems: 'center' } });
