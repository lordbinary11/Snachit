import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

import { fonts } from '@/constants/design';
import { useAuth } from '@/state/auth-provider';
import { useAppTheme } from '@/theme/theme-provider';
import { useResponsiveMetrics } from '@/utils/responsive';
import { HomeIndicator, SafeAreaTopSpacer } from '@/components/auth/status-bar';

const INTERESTS = [
  { id: 'chess', title: 'Chess', mark: '♞' },
  { id: 'barricade', title: 'Barricade', mark: '▦' },
  { id: 'friendly-games', title: 'Friendly games', mark: '♡' },
  { id: 'tournaments', title: 'Tournaments', mark: '♛' },
  { id: 'live-matches', title: 'Live matches', mark: '◉' },
  { id: 'community', title: 'Community', mark: '✦' },
] as const;

export default function InterestsRoute() {
  const responsive = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const { ready, user } = useAuth();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (ready && !user) router.replace('/(auth)/create-account');
  }, [ready, user]);

  const toggleInterest = (interest: string) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(interest)) next.delete(interest);
      else next.add(interest);
      return next;
    });
  };

  const continueToFeed = async () => {
    if (!selected.size) return Alert.alert('Pick an interest', 'Choose at least one thing you enjoy.');
    if (user) await AsyncStorage.setItem(`snachit.interests.${user.id}`, JSON.stringify([...selected])).catch(() => undefined);
    router.replace('/home');
  };

  return (
    <View style={[styles.screen, { width: responsive.contentWidth, backgroundColor: colors.background }]}>
      <SafeAreaTopSpacer />
      <View style={[styles.content, { paddingHorizontal: responsive.inset, paddingTop: responsive.dimension(22), paddingBottom: responsive.dimension(12) }]}>
        <View>
          <View style={[styles.progressTrack, { backgroundColor: colors.divider }]}><View style={[styles.progressFill, { backgroundColor: colors.coral }]} /></View>
          <Text style={[styles.eyebrow, { color: colors.coral, fontSize: responsive.fontSize(12), marginTop: responsive.dimension(14) }]}>PROFILE SETUP · 2 OF 2</Text>
          <Text style={[styles.title, { color: colors.ink, fontSize: responsive.fontSize(27), lineHeight: responsive.dimension(33), marginTop: responsive.dimension(10) }]}>What are you into?</Text>
          <Text style={[styles.subtitle, { color: colors.muted, fontSize: responsive.fontSize(14), lineHeight: responsive.dimension(21), marginTop: responsive.dimension(8) }]}>Choose a few interests to shape the games and people you see.</Text>

          <View style={[styles.grid, { columnGap: responsive.dimension(12), rowGap: responsive.dimension(12), marginTop: responsive.dimension(30) }]}>
            {INTERESTS.map((interest) => {
              const isSelected = selected.has(interest.id);
              return (
                <Pressable
                  key={interest.id}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isSelected }}
                  onPress={() => toggleInterest(interest.id)}
                  style={[styles.interest, { backgroundColor: isSelected ? colors.subtle : colors.surface, borderColor: isSelected ? colors.coral : colors.divider, borderRadius: responsive.dimension(14), minHeight: responsive.dimension(78), padding: responsive.dimension(14) }]}
                >
                  <Text style={[styles.mark, { color: colors.coral, fontSize: responsive.fontSize(21) }]}>{interest.mark}</Text>
                  <Text style={[styles.interestTitle, { color: colors.ink, fontSize: responsive.fontSize(13) }]}>{interest.title}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: responsive.dimension(12) }}>
          <Pressable accessibilityRole="button" onPress={() => void continueToFeed()} style={[styles.primary, { height: responsive.dimension(50), borderRadius: responsive.dimension(12), backgroundColor: colors.coral }]}>
            <Text style={[styles.primaryText, { fontSize: responsive.fontSize(14), color: colors.onAccent }]}>Continue to feed</Text>
          </Pressable>
          <Text style={[styles.note, { color: colors.muted, fontSize: responsive.fontSize(12) }]}>You can update your interests later.</Text>
        </View>
      </View>
      <HomeIndicator backgroundColor={colors.background} indicatorColor={colors.ink} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignSelf: 'center' },
  content: { flex: 1, justifyContent: 'space-between' },
  progressTrack: { height: 3, borderRadius: 3 },
  progressFill: { width: '100%', height: '100%', borderRadius: 3 },
  eyebrow: { fontFamily: fonts.semibold, letterSpacing: 0.8 },
  title: { fontFamily: fonts.bold },
  subtitle: { fontFamily: fonts.regular },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  interest: { width: '48%', borderWidth: 1, justifyContent: 'space-between' },
  mark: { fontFamily: fonts.semibold },
  interestTitle: { fontFamily: fonts.semibold },
  primary: { alignItems: 'center', justifyContent: 'center' },
  primaryText: { fontFamily: fonts.semibold },
  note: { textAlign: 'center', fontFamily: fonts.regular },
});
