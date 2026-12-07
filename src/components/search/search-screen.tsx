import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';

import { PageHeader } from '@/components/main/page-header';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';
import {
  CrownDiscovery,
  GameDiscovery,
  PeopleToPlayWith,
  SearchCategories,
  SearchCategory,
  SearchField,
  TrendingSearch,
} from './search-components';

export function SearchScreen() {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [category, setCategory] = useState<SearchCategory>('Discover');
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const peopleVisible = (category === 'Discover' || category === 'People') && (!search || 'nina brooks ninab followed by amir leo martins leomartins chess'.includes(search));
  const gamesVisible = (category === 'Discover' || category === 'Games') && (!search || 'chess classic one move ahead 2 players speed chess'.includes(search));
  const crownsVisible = (category === 'Discover' || category === 'Crowns') && (!search || 'crowns worth chasing weekly mind chess leo martins'.includes(search));
  const trendingVisible = category === 'Discover' && (!search || 'weekend open speed chess'.includes(search));
  const hasResults = peopleVisible || gamesVisible || crownsVisible || trendingVisible;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View pointerEvents="none" style={{ height: Platform.OS === 'web' ? dimension(59) : insets.top }} />
      <PageHeader title="Search" variant="search" />
      <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={[styles.content, { paddingHorizontal: dimension(20), paddingTop: dimension(14), paddingBottom: dimension(24), gap: dimension(22), minHeight: dimension(658) }]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <SearchField value={query} onChangeText={setQuery} />
        <SearchCategories selected={category} onSelect={setCategory} />
        {peopleVisible ? <PeopleToPlayWith /> : null}
        {gamesVisible ? <GameDiscovery /> : null}
        {crownsVisible ? <CrownDiscovery /> : null}
        {trendingVisible ? <TrendingSearch /> : null}
        {!hasResults ? <Text style={[styles.empty, { fontSize: fontSize(13) }]}>No results found</Text> : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  content: { width: '100%' },
  empty: { paddingTop: 8, color: '#737883', fontFamily: fonts.regular, textAlign: 'center' },
});
