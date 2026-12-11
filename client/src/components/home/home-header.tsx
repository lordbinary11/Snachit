import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import BellIcon from '../../../assets/figma/home-feed-bell.svg';
import SearchIcon from '../../../assets/figma/home-feed-search.svg';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

export function HomeHeader() {
  const { contentWidth, dimension } = useResponsiveMetrics();
  const { mode, colors } = useAppTheme();

  return (
    <View style={[styles.header, { width: contentWidth, height: dimension(43), backgroundColor: colors.background }]}>
      <Image
        accessibilityLabel="Snachit"
        resizeMode="cover"
        source={mode === 'dark' ? require('../../../assets/UI/White Snachit Logo with Coral Mascot 1.png') : require('../../../assets/figma/home-feed-logo.png')}
        style={[styles.logo, mode === 'dark'
          ? { width: dimension(150), height: dimension(47), left: dimension(20), top: -dimension(2) }
          : { width: dimension(179), height: dimension(124), left: dimension(4), top: -dimension(52) }]}
      />
      <View style={[styles.actions, { right: dimension(24), top: dimension(0), gap: dimension(21) }]}>
        <Pressable accessibilityRole="button" accessibilityLabel="Create an experience" hitSlop={7} onPress={() => router.push('/create')} style={{ width: dimension(25), height: dimension(25), borderRadius: dimension(13), backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center' }}>
          <View><Text style={{ color: '#FFFFFF', fontSize: dimension(20), lineHeight: dimension(22), marginTop: -dimension(2) }}>＋</Text></View>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Search" hitSlop={8} onPress={() => router.push('/search')}>
          <SearchIcon color={colors.ink} />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Notifications" hitSlop={8} onPress={() => router.push('/notifications')}>
          <BellIcon color={colors.ink} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { position: 'relative', zIndex: 2, backgroundColor: '#FFFFFF' },
  logo: { position: 'absolute' },
  actions: { position: 'absolute', flexDirection: 'row', alignItems: 'center' },
});
