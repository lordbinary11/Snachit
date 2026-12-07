import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import ChevronIcon from '../../../assets/figma/home-feed-chevron.svg';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

export function FriendActivity() {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.activity, { backgroundColor: colors.background }]}>
      <Pressable accessibilityRole="button" style={[styles.row, { paddingHorizontal: dimension(20), paddingVertical: dimension(14), gap: dimension(10) }]}>
        <Image source={require('../../../assets/figma/home-feed-story-sofia.png')} resizeMode="cover" style={{ width: dimension(32), height: dimension(32), borderRadius: dimension(16) }} />
        <View style={[styles.copy, { gap: dimension(4) }]}>
          <Text style={[styles.title, { fontSize: fontSize(12), lineHeight: fontSize(17), color: colors.ink }]}>Sofia joined the Weekend Open</Text>
          <Text style={[styles.subtitle, { fontSize: fontSize(10), lineHeight: fontSize(15), color: colors.muted }]}>16 players. One shot at the crown. · 38m</Text>
        </View>
        <ChevronIcon color={colors.muted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  activity: { width: '100%', backgroundColor: '#FFFFFF' },
  row: { width: '100%', flexDirection: 'row', alignItems: 'center' },
  copy: { flex: 1, minWidth: 0 },
  title: { color: '#222D40', fontFamily: fonts.semibold },
  subtitle: { color: '#737883', fontFamily: fonts.regular },
});
