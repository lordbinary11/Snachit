import { StyleSheet, Text, View } from 'react-native';

import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';

export function TabPlaceholderScreen({ title }: { title: string }) {
  const { fontSize } = useResponsiveMetrics();
  return (
    <View style={styles.screen}>
      <Text style={[styles.title, { fontSize: fontSize(20) }]}>{title}</Text>
      <Text style={[styles.description, { fontSize: fontSize(14) }]}>This space is coming soon.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#FFFFFF' },
  title: { color: '#222D40', fontFamily: 'serif' },
  description: { color: '#747985', fontFamily: fonts.regular },
});
