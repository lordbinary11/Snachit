import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';

import ChevronIcon from '../../../assets/figma/search-chevron-right.svg';
import CrownIcon from '../../../assets/figma/search-crown.svg';
import SearchIcon from '../../../assets/figma/search-input-icon.svg';
import TrendingIcon from '../../../assets/figma/search-trending-up.svg';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

export type SearchCategory = 'Discover' | 'People' | 'Games' | 'Crowns';

const categories: SearchCategory[] = ['Discover', 'People', 'Games', 'Crowns'];

export function SearchField({ value, onChangeText }: { value: string; onChangeText: (text: string) => void }) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.searchField, { height: dimension(46), paddingHorizontal: dimension(14), gap: dimension(10), borderRadius: dimension(12), backgroundColor: colors.field }]}>
      <SearchIcon color={colors.muted} />
      <TextInput
        accessibilityLabel="Search people, games, and crowns"
        autoCapitalize="none"
        onChangeText={onChangeText}
        placeholder="Search people, games, crowns"
        placeholderTextColor={colors.muted}
        returnKeyType="search"
        style={[styles.input, { fontSize: fontSize(13), lineHeight: fontSize(19), color: colors.ink }]}
        value={value}
      />
    </View>
  );
}

export function SearchCategories({ selected, onSelect }: { selected: SearchCategory; onSelect: (category: SearchCategory) => void }) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.categories, { height: dimension(44), padding: dimension(4), borderRadius: dimension(99), backgroundColor: colors.field }]}>
      {categories.map((category) => {
        const active = selected === category;
        return (
          <Pressable key={category} accessibilityRole="tab" accessibilityState={{ selected: active }} onPress={() => onSelect(category)} style={[styles.category, { borderRadius: dimension(99), backgroundColor: active ? colors.ink : colors.surface }]}>
            <Text style={{ fontFamily: active ? fonts.semibold : fonts.regular, fontSize: fontSize(11), color: active ? colors.background : colors.muted }}>{category}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function SearchSectionTitle({ title, action }: { title: string; action?: string }) {
  const { fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={styles.sectionTitle}>
      <Text style={[styles.heading, { fontSize: fontSize(20), lineHeight: fontSize(26), color: colors.ink }]}>{title}</Text>
      {action ? <Pressable accessibilityRole="button"><Text style={[styles.sectionAction, { fontSize: fontSize(11), color: colors.coral }]}>{action}</Text></Pressable> : null}
    </View>
  );
}

const people = [
  { name: 'Nina Brooks', meta: '@ninab · Followed by Amir', image: require('../../../assets/figma/search-avatar-nina.png') },
  { name: 'Leo Martins', meta: '@leomartins · 1,824 in Chess', image: require('../../../assets/figma/search-avatar-leo.png') },
];

export function PeopleToPlayWith() {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const [following, setFollowing] = useState<Record<string, boolean>>({});

  return (
    <View style={[styles.section, { gap: dimension(14) }]}>
      <SearchSectionTitle title="People to play with" action="See all" />
      <View style={[styles.peopleCard, { padding: dimension(16), borderRadius: dimension(18), gap: dimension(12), backgroundColor: colors.surface }]}>
        {people.map((person) => {
          const isFollowing = !!following[person.name];
          return (
            <View key={person.name} style={[styles.personRow, { gap: dimension(10) }]}>
              <Image source={person.image} resizeMode="cover" style={{ width: dimension(40), height: dimension(40), borderRadius: dimension(20) }} />
              <View style={styles.identity}>
                <Text numberOfLines={1} style={[styles.personName, { fontSize: fontSize(13), lineHeight: fontSize(20), color: colors.ink }]}>{person.name}</Text>
                <Text numberOfLines={1} style={[styles.personMeta, { fontSize: fontSize(11), lineHeight: fontSize(17), color: colors.muted }]}>{person.meta}</Text>
              </View>
              <Pressable accessibilityRole="button" accessibilityState={{ selected: isFollowing }} onPress={() => setFollowing((current) => ({ ...current, [person.name]: !current[person.name] }))}>
                <Text style={[styles.follow, { fontSize: fontSize(12) }]}>{isFollowing ? 'Following' : 'Follow'}</Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export function GameDiscovery() {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.section, { gap: dimension(14) }]}>
      <SearchSectionTitle title="Find your game" action="All games" />
      <View style={[styles.gameCard, { padding: dimension(16), borderRadius: dimension(18), backgroundColor: colors.field }]}>
        <View style={[styles.gameRow, { gap: dimension(14) }]}>
          <Image source={require('../../../assets/figma/search-game-chess.png')} resizeMode="cover" style={{ width: dimension(84), height: dimension(92), borderRadius: dimension(8) }} />
          <View style={styles.gameInfo}>
            <Text style={[styles.gameName, { fontSize: fontSize(20), lineHeight: fontSize(29), color: colors.ink }]}>Chess</Text>
            <Text style={[styles.gameDescription, { fontSize: fontSize(12), lineHeight: fontSize(17), color: colors.muted }]}>A classic. One move ahead.</Text>
            <Text style={[styles.gameMeta, { fontSize: fontSize(10), lineHeight: fontSize(15), color: colors.muted }]}>2 players · 3–10 min</Text>
          </View>
          <Pressable accessibilityRole="button" style={[styles.playButton, { height: dimension(34), paddingHorizontal: dimension(14), borderRadius: dimension(8) }]}>
            <Text style={[styles.playText, { fontSize: fontSize(12) }]}>Play</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export function CrownDiscovery() {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.section, { gap: dimension(14) }]}>
      <SearchSectionTitle title="Crowns worth chasing" />
      <Pressable accessibilityRole="button" style={[styles.crownCard, { padding: dimension(14), borderRadius: dimension(18), gap: dimension(12), backgroundColor: colors.surface }]}>
        <View style={[styles.crownIconBox, { width: dimension(44), height: dimension(44), borderRadius: dimension(8) }]}>
          <CrownIcon color={colors.ink} />
        </View>
        <View style={styles.crownInfo}>
          <Text numberOfLines={1} style={[styles.crownName, { fontSize: fontSize(19), lineHeight: fontSize(27), color: colors.ink }]}>The Weekly Mind</Text>
          <Text numberOfLines={1} style={[styles.crownMeta, { fontSize: fontSize(11), lineHeight: fontSize(16), color: colors.muted }]}>Chess · Held by Leo Martins</Text>
        </View>
        <ChevronIcon color={colors.muted} />
      </Pressable>
    </View>
  );
}

export function TrendingSearch() {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.trending, { gap: dimension(8) }]}>
      <TrendingIcon color={colors.coral} />
      <Text style={[styles.trendingText, { fontSize: fontSize(11), lineHeight: fontSize(17), color: colors.muted }]}>Trending: Weekend Open · Speed Chess</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  searchField: { width: '100%', flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F3EB' },
  input: { flex: 1, padding: 0, color: '#222D40', fontFamily: fonts.regular },
  categories: { width: '100%', flexDirection: 'row', backgroundColor: '#F7F3EB' },
  category: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  section: { width: '100%' },
  sectionTitle: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heading: { flex: 1, color: '#222D40', fontFamily: 'serif' },
  sectionAction: { color: '#FC3844', fontFamily: fonts.semibold },
  peopleCard: { width: '100%', backgroundColor: '#FFFEFA' },
  personRow: { width: '100%', flexDirection: 'row', alignItems: 'center' },
  identity: { flex: 1, minWidth: 0 },
  personName: { color: '#222D40', fontFamily: fonts.semibold },
  personMeta: { color: '#737883', fontFamily: fonts.regular },
  follow: { color: '#FC3844', fontFamily: fonts.semibold },
  gameCard: { width: '100%', backgroundColor: '#F7F3EB' },
  gameRow: { width: '100%', flexDirection: 'row', alignItems: 'center' },
  gameInfo: { flex: 1, minWidth: 0, gap: 3 },
  gameName: { color: '#23262F', fontFamily: 'serif' },
  gameDescription: { color: '#747985', fontFamily: fonts.regular },
  gameMeta: { color: '#747985', fontFamily: fonts.regular },
  playButton: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#222D40' },
  playText: { color: '#FFFFFF', fontFamily: fonts.semibold },
  crownCard: { width: '100%', flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFEFA' },
  crownIconBox: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#F6EBEB' },
  crownInfo: { flex: 1, minWidth: 0, gap: 3 },
  crownName: { color: '#23262F', fontFamily: 'serif' },
  crownMeta: { color: '#747985', fontFamily: fonts.regular },
  trending: { width: '100%', flexDirection: 'row', alignItems: 'center' },
  trendingText: { flex: 1, color: '#737883', fontFamily: fonts.regular },
});
