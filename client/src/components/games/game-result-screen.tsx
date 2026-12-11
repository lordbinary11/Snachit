import { Image, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import CrownIcon from '../../../assets/figma/games-result-crown.svg';
import { ChessBoard } from './chess-board';
import { GameHomeIndicator, GamePageHeader, GameTopSpace } from './game-ui';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';
import { RivalryCard } from '@/components/experiences/experience-screens';

export function GameResultScreen() {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <GameTopSpace />
      <GamePageHeader title="Match complete" close back={false} />
      <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(16), paddingTop: dimension(10), paddingBottom: dimension(22), gap: dimension(14) }} showsVerticalScrollIndicator={false}>
        <View style={[styles.winBanner, { height: dimension(153), padding: dimension(16), borderRadius: dimension(18), gap: dimension(11), backgroundColor: colors.ink }]}>
          <View style={[styles.newNameBadge, { paddingHorizontal: dimension(8), paddingVertical: dimension(5), borderRadius: dimension(4), gap: dimension(4) }]}><CrownIcon /><Text style={[styles.badgeText, { fontSize: fontSize(9), color: '#222D40' }]}>A NEW NAME ON THE CROWN</Text></View>
          <Image source={require('../../../assets/figma/games-result-profile-photo.png')} style={{ width: dimension(64), height: dimension(64), borderRadius: dimension(32) }} />
          <Text style={[styles.winCaption, { fontSize: fontSize(12), lineHeight: fontSize(18), color: colors.background }]}>You won by checkmate · 4. Qxf7#</Text>
          <View style={styles.goldTrim}>{Array.from({ length: 40 }, (_, i) => <View key={i} style={{ width: dimension(8), height: dimension(8), backgroundColor: i % 2 === 0 ? '#E9B93D' : '#222D40' }} />)}</View>
        </View>
        <View style={[styles.scoreCard, { padding: dimension(14), borderRadius: dimension(16), gap: dimension(10), backgroundColor: colors.surface }]}>
          <View style={{ flex: 1, gap: dimension(3) }}><Text style={[styles.playerName, { fontSize: fontSize(11), color: colors.ink }]}>Maya Chen</Text><Text style={[styles.ratingGain, { fontSize: fontSize(10) }]}>1,802 (+16)</Text></View>
          <Text style={[styles.score, { fontSize: fontSize(30), color: colors.ink }]}>1 – 0</Text>
          <View style={{ flex: 1, alignItems: 'flex-end', gap: dimension(3) }}><Text style={[styles.playerName, { fontSize: fontSize(11), color: colors.ink }]}>Leo Martins</Text><Text style={[styles.ratingLoss, { fontSize: fontSize(10), color: colors.muted }]}>1,808 (−16)</Text></View>
        </View>
        <RivalryCard />
        <View style={[styles.crownCard, { padding: dimension(14), borderRadius: dimension(16), gap: dimension(8), backgroundColor: colors.field }]}>
          <Text style={[styles.crownTitle, { fontSize: fontSize(24), lineHeight: fontSize(28), color: colors.ink }]}>The Weekly Mind</Text>
          <Text style={[styles.crownSubtitle, { fontSize: fontSize(12), color: colors.ink }]}>New holder · Maya Chen</Text>
          <Text style={[styles.crownDescription, { fontSize: fontSize(11), lineHeight: fontSize(16), color: colors.muted }]}>From Leo’s hands to yours. Defend your crown at the next championship on October 24.</Text>
        </View>
        <Text style={[styles.classicTitle, { fontSize: fontSize(20), lineHeight: fontSize(26), color: colors.ink }]}>A classic finish.</Text>
        <ChessBoard variant="result" />
        <View style={[styles.reviewCard, { padding: dimension(14), borderRadius: dimension(14), gap: dimension(4), backgroundColor: colors.surface }]}>
          <Text style={[styles.reviewMeta, { fontSize: fontSize(10), lineHeight: fontSize(15), color: colors.muted }]}>Chess · 5 + 0 · 4 moves · White wins</Text>
          <Text style={[styles.reviewMeta, { fontSize: fontSize(10), lineHeight: fontSize(15), color: colors.muted }]}>Final clocks: 4:28 / 4:41</Text>
          <Pressable accessibilityRole="button" onPress={() => router.push('/live-chess')} style={{ paddingTop: dimension(5) }}><Text style={[styles.reviewAction, { fontSize: fontSize(13), color: colors.ink }]}>Review game →</Text></Pressable>
        </View>
        <Pressable accessibilityRole="button" onPress={() => Share.share({ message: 'I won The Weekly Mind crown on Snachit!' })} style={[styles.shareButton, { height: dimension(48), borderRadius: dimension(10) }]}><Text style={[styles.shareLabel, { fontSize: fontSize(13) }]}>Share result</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/challenge-setup', params: { game: 'Chess' } })} style={[styles.rematchButton, { height: dimension(48), borderRadius: dimension(10), backgroundColor: colors.surface }]}><Text style={[styles.rematchLabel, { fontSize: fontSize(13), color: colors.ink }]}>Play a friendly rematch</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={() => router.dismissTo('/games')} style={{ alignItems: 'center', paddingVertical: dimension(4) }}><Text style={[styles.backToGames, { fontSize: fontSize(12), color: colors.muted }]}>Back to Games</Text></Pressable>
      </ScrollView>
      <View style={{ width: contentWidth }}><GameHomeIndicator /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  winBanner: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#222D40', overflow: 'hidden' },
  newNameBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F6E9BD' },
  badgeText: { color: '#222D40', fontFamily: fonts.bold },
  winCaption: { color: '#FFFFFF', fontFamily: fonts.regular, textAlign: 'center' },
  goldTrim: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 8, flexDirection: 'row', overflow: 'hidden' },
  scoreCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFEFA' },
  playerName: { color: '#222D40', fontFamily: fonts.semibold },
  ratingGain: { color: '#35816B', fontFamily: fonts.regular },
  ratingLoss: { color: '#737883', fontFamily: fonts.regular },
  score: { color: '#222D40', fontFamily: 'serif' },
  crownCard: { backgroundColor: '#F6E9BD' },
  crownTitle: { color: '#222D40', fontFamily: 'serif', fontWeight: '700' },
  crownSubtitle: { color: '#222D40', fontFamily: fonts.semibold },
  crownDescription: { color: '#222D40', fontFamily: fonts.regular },
  classicTitle: { color: '#222D40', fontFamily: 'serif', fontWeight: '700' },
  reviewCard: { backgroundColor: '#FFFEFA' },
  reviewMeta: { color: '#737883', fontFamily: fonts.regular },
  reviewAction: { color: '#222D40', fontFamily: fonts.semibold },
  shareButton: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#222D40' },
  shareLabel: { color: '#FFFFFF', fontFamily: fonts.semibold },
  rematchButton: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFEFA' },
  rematchLabel: { color: '#23262F', fontFamily: fonts.semibold },
  backToGames: { color: '#737883', fontFamily: fonts.regular },
});
