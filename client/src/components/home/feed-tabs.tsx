import { Pressable, ScrollView, Text } from 'react-native';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

export type FeedFilter = 'For You' | 'Friends' | 'Challenges' | 'Live';

export function FeedTabs({ selected, onSelect }: { selected: FeedFilter; onSelect: (filter: FeedFilter) => void }) {
  const { dimension, fontSize, contentWidth } = useResponsiveMetrics(); const { colors } = useAppTheme();
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ width: contentWidth }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingVertical: dimension(8), gap: dimension(8) }}>
    {(['For You', 'Friends', 'Challenges', 'Live'] as const).map(filter => <Pressable key={filter} accessibilityRole="tab" accessibilityState={{ selected: selected === filter }} onPress={() => onSelect(filter)} style={{ minHeight: dimension(38), paddingHorizontal: dimension(14), borderRadius: dimension(20), alignItems: 'center', justifyContent: 'center', backgroundColor: selected === filter ? colors.ink : colors.surface }}><Text style={{ color: selected === filter ? colors.background : colors.muted, fontFamily: fonts.semibold, fontSize: fontSize(12) }}>{filter}</Text></Pressable>)}
  </ScrollView>;
}
