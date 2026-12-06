import { StyleSheet, Text, View } from 'react-native';

import CrownIcon from '../../../assets/figma/home-feed-crown.svg';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';

export function SharedResultCard() {
  const { dimension, fontSize } = useResponsiveMetrics();
  return (
    <View style={[styles.card, { padding: dimension(14), borderRadius: dimension(12), gap: dimension(12) }]}>
      <View style={[styles.league, { gap: dimension(7) }]}>
        <CrownIcon />
        <Text style={[styles.leagueName, { fontSize: fontSize(19), lineHeight: fontSize(28) }]}>The Weekly Mind</Text>
      </View>
      <View style={styles.result}>
        <Text numberOfLines={1} style={[styles.player, { fontSize: fontSize(14) }]}>Maya Chen</Text>
        <Text style={[styles.score, { fontSize: fontSize(18) }]}>1 – 0</Text>
        <Text numberOfLines={1} style={[styles.opponent, { fontSize: fontSize(12) }]}>Leo Martins</Text>
      </View>
      <Text style={[styles.detail, { fontSize: fontSize(10), lineHeight: fontSize(15) }]}>Chess · Checkmate · New crown holder</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', backgroundColor: '#F6E9BD' },
  league: { flexDirection: 'row', alignItems: 'center' },
  leagueName: { color: '#222D40', fontFamily: 'serif' },
  result: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  player: { flex: 1, color: '#23262F', fontFamily: fonts.regular },
  score: { color: '#23262F', fontFamily: fonts.bold },
  opponent: { flex: 1, textAlign: 'right', color: '#747985', fontFamily: fonts.regular },
  detail: { color: '#747985', fontFamily: fonts.regular },
});
