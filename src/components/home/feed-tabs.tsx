import { Pressable, StyleSheet, Text, View } from 'react-native';

import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';

export function FeedTabs() {
  const { dimension, fontSize } = useResponsiveMetrics();
  return (
    <View style={{ paddingHorizontal: dimension(20), paddingBottom: dimension(8) }}>
      <View style={[styles.tabs, { height: dimension(44), padding: dimension(4), borderRadius: dimension(99) }]}>
        <Pressable accessibilityRole="tab" accessibilityState={{ selected: false }} style={styles.tab}>
          <Text style={[styles.inactive, { fontSize: fontSize(12) }]}>For you</Text>
        </Pressable>
        <Pressable accessibilityRole="tab" accessibilityState={{ selected: true }} style={[styles.tab, styles.selected]}>
          <Text style={[styles.active, { fontSize: fontSize(12) }]}>Following</Text>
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
