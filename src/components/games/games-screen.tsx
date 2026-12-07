import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { GameAction, GameSectionTitle, GameTopSpace, GamesHeader } from './game-ui';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

function GameDiscoveryCard({ title, description, details, image, game }: { title: string; description: string; details: string; image: number; game: string }) {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.gameCard, { width: contentWidth - dimension(40), padding: dimension(16), borderRadius: dimension(18), gap: dimension(14), backgroundColor: colors.field }]}>
      <Image source={image} resizeMode="cover" style={{ width: dimension(84), height: dimension(92), borderRadius: dimension(8) }} />
      <View style={[styles.gameCopy, { gap: dimension(3) }]}>
        <Text style={[styles.gameTitle, { fontSize: fontSize(20), lineHeight: fontSize(27), color: colors.ink }]}>{title}</Text>
        <Text style={[styles.gameDescription, { fontSize: fontSize(12), lineHeight: fontSize(17), color: colors.muted }]}>{description}</Text>
        <Text style={[styles.gameDetails, { fontSize: fontSize(10), lineHeight: fontSize(14), color: colors.muted }]}>{details}</Text>
      </View>
      <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/challenge-setup', params: { game } })} style={[styles.playButton, { height: dimension(34), paddingHorizontal: dimension(14), borderRadius: dimension(8) }]}>
        <Text style={[styles.playLabel, { fontSize: fontSize(12) }]}>Play</Text>
      </Pressable>
    </View>
  );
}

function ChallengeCard() {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={{ width: contentWidth - dimension(40), borderRadius: dimension(18), backgroundColor: colors.subtle, overflow: 'hidden' }}>
      <View style={{ height: dimension(8), width: '100%', flexDirection: 'row', overflow: 'hidden' }}>
        {Array.from({ length: 45 }, (_, i) => <View key={i} style={{ width: dimension(8), height: dimension(8), backgroundColor: i % 2 === 0 ? '#FC3844' : '#F2E4E5' }} />)}
      </View>
      <View style={{ padding: dimension(16), gap: dimension(12) }}>
        <View style={styles.challengeHeadline}>
          <Text style={[styles.challengeTitle, { fontSize: fontSize(23), lineHeight: fontSize(28), color: colors.ink }]}>Fancy a game?</Text>
          <View style={{ borderRadius: dimension(4), paddingHorizontal: dimension(8), paddingVertical: dimension(6), backgroundColor: '#E6F2EE' }}>
            <Text style={[styles.turnLabel, { fontSize: fontSize(9) }]}>YOUR TURN</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(10) }}>
          <Image source={require('../../../assets/figma/games-games-profile-photo.png')} style={{ width: dimension(40), height: dimension(40), borderRadius: dimension(20) }} />
          <View style={{ gap: dimension(3) }}>
            <Text style={[styles.playerName, { fontSize: fontSize(13), color: colors.ink }]}>Nina Brooks</Text>
            <Text style={[styles.muted, { fontSize: fontSize(11), color: colors.muted }]}>Barricade · Casual · 2 players</Text>
          </View>
        </View>
        <GameAction label="Accept challenge" onPress={() => router.push('/camera-setup')} style={{ width: '100%' }} />
        <GameAction label="Decline" tone="secondary" onPress={() => router.push('/camera-setup')} style={{ width: '100%' }} />
      </View>
    </View>
  );
}

function HappeningNow() {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={{ width: contentWidth - dimension(40), gap: dimension(12) }}>
      <GameSectionTitle title="Happening now" action="View all" />
      <Pressable accessibilityRole="button" onPress={() => router.push('/live-chess')} style={[styles.happeningCard, { padding: dimension(14), borderRadius: dimension(16), gap: dimension(12), backgroundColor: colors.surface }]}>
        <View style={styles.happeningHeading}>
          <Text style={[styles.happeningTitle, { fontSize: fontSize(12), color: colors.ink }]}>The Weekly Mind · Crown final</Text>
          <View style={[styles.liveBadge, { paddingHorizontal: dimension(7), paddingVertical: dimension(4), borderRadius: dimension(5), gap: dimension(4) }]}>
            <View style={{ width: dimension(5), height: dimension(5), borderRadius: dimension(3), backgroundColor: '#FFFFFF' }} />
            <Text style={[styles.liveLabel, { fontSize: fontSize(9) }]}>LIVE</Text>
          </View>
        </View>
        <View style={styles.opponents}>
          <Image source={require('../../../assets/figma/games-games-profile-photo1.png')} style={{ width: dimension(30), height: dimension(30), borderRadius: dimension(15) }} />
          <Text style={[styles.opponentName, { fontSize: fontSize(12), color: colors.ink }]}>Maya</Text>
          <Text style={[styles.vs, { fontSize: fontSize(11), color: colors.muted }]}>vs</Text>
          <Image source={require('../../../assets/figma/games-games-profile-photo2.png')} style={{ width: dimension(30), height: dimension(30), borderRadius: dimension(15) }} />
          <Text style={[styles.opponentName, { fontSize: fontSize(12), color: colors.ink }]}>Leo</Text>
          <Text style={[styles.watch, { fontSize: fontSize(12), color: colors.coral }]}>Watch →</Text>
        </View>
      </Pressable>
    </View>
  );
}

export function GamesScreen() {
  const { contentWidth, dimension } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <GameTopSpace />
      <GamesHeader />
      <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(14), paddingBottom: dimension(24), gap: dimension(22) }} showsVerticalScrollIndicator={false}>
        <Text style={[styles.intro, { fontSize: dimension(13), lineHeight: dimension(20), color: colors.muted }]}>Pick a game. Make it a good one.</Text>
        <GameDiscoveryCard title="Chess" description="A classic. One move ahead." details="2 players · 3–10 min" image={require('../../../assets/figma/games-games-game-thumbnail.png')} game="Chess" />
        <GameDiscoveryCard title="Barricade" description="Find your path. Block theirs." details="2–4 players · 10–20 min" image={require('../../../assets/figma/games-games-game-thumbnail1.png')} game="Barricade" />
        <GameSectionTitle title="Your challenges" action="View all" />
        <ChallengeCard />
        <HappeningNow />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  intro: { color: '#737883', fontFamily: fonts.regular },
  gameCard: { minHeight: 124, flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F3EB' },
  gameCopy: { flex: 1, minWidth: 0 },
  gameTitle: { color: '#23262F', fontFamily: 'serif' },
  gameDescription: { color: '#747985', fontFamily: fonts.regular },
  gameDetails: { color: '#747985', fontFamily: fonts.regular },
  playButton: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#FC3844' },
  playLabel: { color: '#FFFFFF', fontFamily: fonts.semibold },
  challengeHeadline: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  challengeTitle: { color: '#222D40', fontFamily: 'serif', fontWeight: '700' },
  turnLabel: { color: '#FC3844', fontFamily: fonts.bold },
  playerName: { color: '#222D40', fontFamily: fonts.semibold },
  muted: { color: '#737883', fontFamily: fonts.regular },
  happeningCard: { backgroundColor: '#FFFEFA' },
  happeningHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  happeningTitle: { color: '#23262F', fontFamily: fonts.semibold },
  liveBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FC3844' },
  liveLabel: { color: '#FFFFFF', fontFamily: fonts.bold },
  opponents: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  opponentName: { color: '#23262F', fontFamily: fonts.regular },
  vs: { color: '#747985', fontFamily: fonts.regular, marginHorizontal: 2 },
  watch: { color: '#FC3844', fontFamily: fonts.semibold, marginLeft: 'auto' },
});
