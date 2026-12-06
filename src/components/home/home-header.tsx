import { Image, Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import BellIcon from '../../../assets/figma/home-feed-bell.svg';
import SearchIcon from '../../../assets/figma/home-feed-search.svg';
import { useResponsiveMetrics } from '@/utils/responsive';

export function HomeHeader() {
  const { contentWidth, dimension } = useResponsiveMetrics();

  return (
    <View style={[styles.header, { width: contentWidth, height: dimension(43) }]}>
      <Image
        accessibilityLabel="Snachit"
        resizeMode="cover"
        source={require('../../../assets/figma/home-feed-logo.png')}
        style={[styles.logo, { width: dimension(179), height: dimension(124), left: dimension(4), top: -dimension(52) }]}
      />
      <View style={[styles.actions, { right: dimension(24), top: dimension(0), gap: dimension(21) }]}>
        <Pressable accessibilityRole="button" accessibilityLabel="Search" hitSlop={8} onPress={() => router.push('/search')}>
          <SearchIcon />
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Notifications" hitSlop={8} onPress={() => router.push('/notifications')}>
          <BellIcon />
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
