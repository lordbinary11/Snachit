import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useState } from 'react';

import CrownIcon from '../../../assets/figma/games-live-crown-emblem.svg';
import Action0 from '../../../assets/figma/games-live-action-icon.svg';
import Action1 from '../../../assets/figma/games-live-action-icon1.svg';
import Action2 from '../../../assets/figma/games-live-action-icon2.svg';
import Action3 from '../../../assets/figma/games-live-action-icon3.svg';
import Action4 from '../../../assets/figma/games-live-action-icon4.svg';
import { ChessBoard } from './chess-board';
import { GameHomeIndicator, GamePageHeader, GameTopSpace } from './game-ui';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';

const controls = [
  { label: 'First move', Icon: Action0 },
  { label: 'Previous move', Icon: Action1 },
  { label: 'Next move', Icon: Action2 },
  { label: 'Play moves', Icon: Action3 },
  { label: 'Sound', Icon: Action4 },
];

export function LiveChessScreen() {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const [confirmation, setConfirmation] = useState<'draw' | 'resign' | null>(null);
  const [turn, setTurn] = useState(4);

  return (
    <View style={styles.screen}>
      <GameTopSpace />
      <GamePageHeader title="Friendly Match" back={false} />
      <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(10), paddingBottom: dimension(20), gap: dimension(12) }} showsVerticalScrollIndicator={false}>
        <View style={styles.matchMeta}>
          <View style={[styles.finalBadge, { paddingHorizontal: dimension(8), paddingVertical: dimension(6), borderRadius: dimension(5), gap: dimension(5) }]}><CrownIcon /><Text style={[styles.finalLabel, { fontSize: fontSize(9) }]}>CROWN FINAL</Text></View>
          <Text style={[styles.metaText, { fontSize: fontSize(10) }]}>Chess · 5 + 0 · Rated</Text>
        </View>
        <View style={styles.playerRow}>
          <Image source={require('../../../assets/figma/games-live-profile-photo.png')} style={{ width: dimension(36), height: dimension(36), borderRadius: dimension(18) }} />
          <View style={{ flex: 1, gap: dimension(2) }}><Text style={[styles.playerName, { fontSize: fontSize(13) }]}>Leo Martins</Text><Text style={[styles.rating, { fontSize: fontSize(10) }]}>1,824 · Reigning holder</Text></View>
          <View style={[styles.clock, { paddingHorizontal: dimension(14), paddingVertical: dimension(6), borderRadius: dimension(11) }]}><Text style={[styles.clockText, { fontSize: fontSize(24) }]}>4:41</Text></View>
        </View>
        <ChessBoard />
        <View style={styles.playerRow}>
          <Image source={require('../../../assets/figma/games-live-profile-photo1.png')} style={{ width: dimension(36), height: dimension(36), borderRadius: dimension(18) }} />
          <View style={{ flex: 1, gap: dimension(2) }}><Text style={[styles.playerName, { fontSize: fontSize(13) }]}>Maya Chen (you)</Text><Text style={[styles.rating, { fontSize: fontSize(10) }]}>1,786 · Challenger</Text></View>
          <View style={[styles.activeClock, { paddingHorizontal: dimension(14), paddingVertical: dimension(6), borderRadius: dimension(11) }]}><Text style={[styles.activeClockText, { fontSize: fontSize(24) }]}>4:32</Text></View>
        </View>
        <View style={styles.turnRow}><Text style={[styles.turn, { fontSize: fontSize(11) }]}>Your turn · White to move</Text><Text style={[styles.lastMove, { fontSize: fontSize(10) }]}>3... Nf6</Text></View>
        <View style={[styles.movesCard, { padding: dimension(14), borderRadius: dimension(12), gap: dimension(8) }]}>
          <View style={styles.movesHeader}><Text style={[styles.movesLabel, { fontSize: fontSize(9) }]}>THE MOVES</Text><Text style={[styles.movesLabel, { fontSize: fontSize(9), color: '#737883' }]}>Turn {turn}</Text></View>
          <Text style={[styles.movesText, { fontSize: fontSize(11) }]}>1. e4  e5     2. Bc4  Nc6     3. Qh5  Nf6</Text>
        </View>
        <View style={[styles.boardControls, { height: dimension(48) }]}>
          {controls.map(({ label, Icon }, index) => (
            <Pressable key={label} accessibilityRole="button" accessibilityLabel={label} onPress={() => index === 1 ? setTurn(Math.max(1, turn - 1)) : index === 2 ? router.push('/game-result') : undefined} style={styles.control}><Icon /></Pressable>
          ))}
        </View>
        <View style={[styles.matchActions, { gap: dimension(10), paddingTop: dimension(4) }]}>
          <Pressable accessibilityRole="button" onPress={() => setConfirmation('draw')} style={[styles.matchAction, { borderRadius: dimension(14), paddingVertical: dimension(15) }]}><Text style={[styles.matchActionText, { fontSize: fontSize(14) }]}>Offer draw</Text></Pressable>
          <Pressable accessibilityRole="button" onPress={() => setConfirmation('resign')} style={[styles.matchAction, { borderRadius: dimension(14), paddingVertical: dimension(15) }]}><Text style={[styles.matchActionText, { fontSize: fontSize(14) }]}>Resign</Text></Pressable>
        </View>
      </ScrollView>
      <View style={{ width: contentWidth }}><GameHomeIndicator /></View>
      <Modal visible={confirmation !== null} transparent animationType="fade" onRequestClose={() => setConfirmation(null)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.confirmCard, { padding: dimension(22), borderRadius: dimension(18), gap: dimension(12) }]}>
            <Text style={[styles.confirmTitle, { fontSize: fontSize(20) }]}>{confirmation === 'draw' ? 'Offer a draw?' : 'Resign this match?'}</Text>
            <Text style={[styles.confirmCopy, { fontSize: fontSize(13), lineHeight: fontSize(19) }]}>{confirmation === 'draw' ? 'The match will end if Leo accepts your offer.' : 'The match will be recorded as complete.'}</Text>
            <Pressable onPress={() => setConfirmation(null)} style={[styles.confirmCancel, { paddingVertical: dimension(12), borderRadius: dimension(10) }]}><Text style={styles.cancelLabel}>Keep playing</Text></Pressable>
            <Pressable onPress={() => { setConfirmation(null); router.push('/game-result'); }} style={[styles.confirmContinue, { paddingVertical: dimension(12), borderRadius: dimension(10) }]}><Text style={styles.continueLabel}>{confirmation === 'draw' ? 'Offer draw' : 'Resign'}</Text></Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  matchMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  finalBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F6E9BD' },
  finalLabel: { color: '#222D40', fontFamily: fonts.bold },
  metaText: { color: '#737883', fontFamily: fonts.regular },
  playerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 42 },
  playerName: { color: '#222D40', fontFamily: fonts.bold },
  rating: { color: '#737883', fontFamily: fonts.regular },
  clock: { minWidth: 84, alignItems: 'center', borderWidth: 1, borderColor: '#DDDCD5', backgroundColor: '#FFFEFA' },
  clockText: { color: '#222D40', fontFamily: fonts.semibold },
  activeClock: { minWidth: 84, alignItems: 'center', backgroundColor: '#222D40' },
  activeClockText: { color: '#FFFFFF', fontFamily: fonts.semibold },
  turnRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  turn: { color: '#FF383C', fontFamily: fonts.bold },
  lastMove: { color: '#737883', fontFamily: fonts.regular },
  movesCard: { backgroundColor: '#FFFEFA' },
  movesHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  movesLabel: { color: '#737883', fontFamily: fonts.bold },
  movesText: { color: '#222D40', fontFamily: fonts.regular },
  boardControls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  control: { width: 32, alignItems: 'center', justifyContent: 'center' },
  matchActions: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#DDDCD5' },
  matchAction: { flex: 1, alignItems: 'center', backgroundColor: '#FFFEFA' },
  matchActionText: { color: '#23262F', fontFamily: fonts.semibold },
  modalBackdrop: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: 'rgba(20,25,35,0.45)' },
  confirmCard: { width: '100%', maxWidth: 350, backgroundColor: '#FFFFFF' },
  confirmTitle: { color: '#222D40', fontFamily: 'serif' },
  confirmCopy: { color: '#737883', fontFamily: fonts.regular },
  confirmCancel: { alignItems: 'center', backgroundColor: '#F7F3EB' },
  cancelLabel: { color: '#23262F', fontFamily: fonts.semibold },
  confirmContinue: { alignItems: 'center', backgroundColor: '#FC3844' },
  continueLabel: { color: '#FFFFFF', fontFamily: fonts.semibold },
});
