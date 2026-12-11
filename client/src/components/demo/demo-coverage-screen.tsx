import { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { router, type Href } from 'expo-router';

import { GameTopSpace } from '@/components/games/game-ui';
import { fonts } from '@/constants/design';
import { useAppTheme } from '@/theme/theme-provider';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useCases } from '@/components/demo/use-cases';

export function DemoCoverageScreen() {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const visibleCases = useMemo(() => useCases.filter(item => (filter === 'All' || item.status === filter) && `${item.id} ${item.description} ${item.route}`.toLowerCase().includes(query.toLowerCase())), [filter, query]);
  return <View style={{ flex: 1, alignItems: 'center', backgroundColor: colors.background }}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(56), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', gap: dimension(12) }}><Pressable accessibilityRole="button" onPress={() => router.back()}><Text style={{ color: colors.ink, fontSize: dimension(24) }}>‹</Text></Pressable><Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(21) }}>Test Coverage</Text></View>
    <View style={{ width: contentWidth, paddingHorizontal: dimension(20), paddingBottom: dimension(8), gap: dimension(9) }}>
      <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(12), lineHeight: fontSize(17) }}>{useCases.length} IDs · Partial features and unimplemented safety flows are called out below. Test results are not run yet.</Text>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search use-case IDs or actions" placeholderTextColor={colors.muted} style={{ minHeight: dimension(42), borderRadius: dimension(10), paddingHorizontal: dimension(12), backgroundColor: colors.field, color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(13) }} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: dimension(6) }}>{['All', 'Partial', 'Not implemented'].map(value => <Pressable key={value} onPress={() => setFilter(value)} style={{ minHeight: dimension(34), paddingHorizontal: dimension(10), borderRadius: dimension(17), justifyContent: 'center', backgroundColor: filter === value ? colors.ink : colors.surface }}><Text style={{ color: filter === value ? colors.background : colors.muted, fontFamily: fonts.semibold, fontSize: fontSize(10) }}>{value}</Text></Pressable>)}</View>
      <Pressable onPress={() => router.push('/demo-scenarios')} style={{ minHeight: dimension(38), alignItems: 'center', justifyContent: 'center', borderRadius: dimension(9), backgroundColor: colors.subtle }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(12) }}>Open manual scenario checklist</Text></Pressable>
    </View>
    <FlatList data={visibleCases} keyExtractor={item => item.id} style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(6), paddingBottom: dimension(26), gap: dimension(8) }} renderItem={({ item }) => <Pressable onPress={() => router.push(item.route as Href)} style={{ padding: dimension(12), borderRadius: dimension(12), backgroundColor: colors.surface, gap: dimension(5) }}><View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: dimension(8) }}><Text style={{ flex: 1, color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(12) }}>{item.id} · {item.description}</Text><Text style={{ color: item.status === 'Not implemented' ? colors.coral : colors.muted, fontFamily: fonts.semibold, fontSize: fontSize(9), textTransform: 'uppercase' }}>{item.status}</Text></View><Text style={{ color: colors.muted, fontSize: fontSize(10) }}>Route {item.route} · {item.actor} · Test {item.testResult}</Text><Text style={{ color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(10) }}>Expected · {item.expected}</Text></Pressable>} ListEmptyComponent={<Text style={{ color: colors.muted, textAlign: 'center', paddingVertical: dimension(24) }}>No use cases match your search.</Text>} />
  </View>;
}
