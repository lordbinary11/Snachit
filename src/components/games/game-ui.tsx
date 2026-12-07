import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BackArrow from '../../../assets/figma/games-challenge-arrow-left.svg';
import CloseIcon from '../../../assets/figma/games-camera-x.svg';
import MoreIcon from '../../../assets/figma/games-challenge-ellipsis.svg';
import SearchIcon from '../../../assets/figma/games-games-search.svg';
import BellIcon from '../../../assets/figma/games-games-bell.svg';
import { HomeIndicator } from '@/components/auth/status-bar';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

export function GameTopSpace() {
  const { dimension } = useResponsiveMetrics();
  const insets = useSafeAreaInsets();
  return <View pointerEvents="none" style={{ height: Platform.OS === 'web' ? dimension(59) : insets.top }} />;
}

export function GamesHeader() {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.header, { width: contentWidth, height: dimension(58), paddingHorizontal: dimension(20), backgroundColor: colors.background }]}>
      <Text style={[styles.title, { fontSize: fontSize(28), lineHeight: fontSize(34), color: colors.ink }]}>Games</Text>
      <View style={[styles.headerActions, { gap: dimension(18) }]}>
        <Pressable accessibilityRole="button" accessibilityLabel="Search" hitSlop={8} onPress={() => router.push('/search')}><SearchIcon color={colors.ink} /></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Notifications" hitSlop={8} onPress={() => router.push('/notifications')}><BellIcon color={colors.ink} /></Pressable>
      </View>
    </View>
  );
}

export function GamePageHeader({ title, close = false, back = true }: { title: string; close?: boolean; back?: boolean }) {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const RightIcon = close ? CloseIcon : MoreIcon;
  return (
    <View style={[styles.header, { width: contentWidth, height: dimension(58), paddingHorizontal: dimension(20), gap: dimension(12), backgroundColor: colors.background }]}>
      {back ? <Pressable accessibilityRole="button" accessibilityLabel="Back" hitSlop={10} onPress={() => (router.canGoBack() ? router.back() : router.dismissTo('/games'))}><BackArrow color={colors.ink} /></Pressable> : null}
      <Text numberOfLines={1} style={[styles.pageTitle, { fontSize: fontSize(20), lineHeight: fontSize(29), marginLeft: back ? dimension(8) : 0, color: colors.ink }]}>{title}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={close ? 'Close' : 'More options'} hitSlop={10} onPress={() => (close ? router.dismissTo('/games') : undefined)}><RightIcon color={colors.ink} /></Pressable>
    </View>
  );
}

export function GameSectionTitle({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  const { fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={styles.sectionTitle}>
      <Text style={[styles.sectionText, { fontSize: fontSize(20), lineHeight: fontSize(25), color: colors.ink }]}>{title}</Text>
      {action ? <Pressable accessibilityRole="button" onPress={onPress}><Text style={[styles.sectionAction, { fontSize: fontSize(11), color: colors.coral }]}>{action}</Text></Pressable> : null}
    </View>
  );
}

export function GameAction({ label, onPress, tone = 'primary', style }: { label: string; onPress: () => void; tone?: 'primary' | 'secondary' | 'dark'; style?: object }) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const actionColor = tone === 'primary' ? colors.coral : tone === 'dark' ? colors.ink : colors.surface;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.action, tone === 'primary' ? styles.primary : tone === 'dark' ? styles.dark : styles.secondary, { height: dimension(48), borderRadius: dimension(12), paddingHorizontal: dimension(16), backgroundColor: actionColor }, style]}>
      <Text style={[styles.actionText, { fontSize: fontSize(14), color: tone === 'secondary' ? colors.ink : colors.onAccent }]}>{label}</Text>
    </Pressable>
  );
}

export function GameHomeIndicator() {
  const { colors } = useAppTheme();
  return <HomeIndicator backgroundColor={colors.background} />;
}

const styles = StyleSheet.create({
  header: { alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFFFF' },
  title: { color: '#222D40', fontFamily: 'serif' },
  pageTitle: { flex: 1, color: '#222D40', fontFamily: 'serif' },
  headerActions: { flexDirection: 'row', alignItems: 'center' },
  sectionTitle: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionText: { flex: 1, color: '#222D40', fontFamily: 'serif', fontWeight: '700' },
  sectionAction: { color: '#FC3844', fontFamily: fonts.semibold },
  action: { alignItems: 'center', justifyContent: 'center' },
  primary: { backgroundColor: '#FC3844' },
  secondary: { backgroundColor: '#FFFEFA' },
  dark: { backgroundColor: '#222D40' },
  actionText: { color: '#FFFFFF', fontFamily: fonts.semibold },
  secondaryText: { color: '#23262F' },
});
