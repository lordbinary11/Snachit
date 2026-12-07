import { Pressable, StyleSheet, Text, View } from 'react-native';

import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

export function FeedTabs() {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={{ paddingHorizontal: dimension(20), paddingBottom: dimension(8) }}>
      <View style={[styles.tabs, { height: dimension(44), padding: dimension(4), borderRadius: dimension(99), backgroundColor: colors.surface }]}>
        <Pressable accessibilityRole="tab" accessibilityState={{ selected: false }} style={styles.tab}>
          <Text style={[styles.inactive, { fontSize: fontSize(12), color: colors.muted }]}>{'For you'}</Text>
        </Pressable>
        <Pressable accessibilityRole="tab" accessibilityState={{ selected: true }} style={[styles.tab, styles.selected, { backgroundColor: colors.ink }]}>
          <Text style={[styles.active, { fontSize: fontSize(12), color: colors.background }]}>Following</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: { width: '100%', flexDirection: 'row', backgroundColor: '#FFFEFA' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 99 },
  selected: { backgroundColor: '#222D40' },
  inactive: { color: '#737883', fontFamily: fonts.semibold },
  active: { color: '#FFFFFF', fontFamily: fonts.semibold },
});
