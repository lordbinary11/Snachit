import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import ChevronDown from '../../../assets/figma/games-challenge-chevron-down.svg';
import ClubIcon from '../../../assets/figma/games-challenge-club.svg';
import GridIcon from '../../../assets/figma/games-challenge-grid3-x3.svg';
import CrownIcon from '../../../assets/figma/games-challenge-crown.svg';
import CheckIcon from '../../../assets/figma/games-challenge-circle-check.svg';
import { GameAction, GamePageHeader, GameTopSpace, GameHomeIndicator, GameSectionTitle } from './game-ui';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';
import { useDemo } from '@/state/demo-provider';

type GameChoice = 'Chess' | 'Barricade';

function SettingRow({ label, value, onPress, last = false }: { label: string; value: string; onPress: () => void; last?: boolean }) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.settingRow, { minHeight: dimension(46), gap: dimension(8), borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.divider }]}>
      <Text style={[styles.settingLabel, { fontSize: fontSize(12), color: colors.ink }]}>{label}</Text>
      <Text style={[styles.settingValue, { fontSize: fontSize(11), color: colors.muted }]}>{value}</Text>
      <ChevronDown />
    </Pressable>
  );
}

export function ChallengeSetupScreen() {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors: palette } = useAppTheme();
  const { sendChallenge } = useDemo();
  const params = useLocalSearchParams<{ game?: string }>();
  const [selectedGame, setSelectedGame] = useState<GameChoice>(params.game === 'Barricade' ? 'Barricade' : 'Chess');
  const [opponent, setOpponent] = useState(false);
  const [timeIndex, setTimeIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);
  const [visibilityIndex, setVisibilityIndex] = useState(0);
  const [crownSelected, setCrownSelected] = useState(true);
  const times = ['5 min · No increment', '3 min · No increment', '10 min · No increment'];
  const colors = ['White', 'Black', 'Random'];
  const visibilities = ['Public · Live cameras', 'Friends · Live cameras', 'Private · No cameras'];
  return (
    <View style={[styles.screen, { backgroundColor: palette.background }]}>
      <GameTopSpace />
      <GamePageHeader title="New challenge" />
      <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(14), paddingBottom: dimension(24), gap: dimension(22) }} showsVerticalScrollIndicator={false}>
        <View style={{ gap: dimension(12) }}>
          <Text style={[styles.overline, { fontSize: fontSize(10) }]}>CHALLENGING</Text>
          <View style={[styles.opponentCard, { padding: dimension(16), borderRadius: dimension(18), gap: dimension(10), backgroundColor: palette.surface }]}>
            <Image source={require('../../../assets/figma/games-challenge-profile-photo.png')} style={{ width: dimension(40), height: dimension(40), borderRadius: dimension(20) }} />
            <View style={{ flex: 1, gap: dimension(3) }}>
              <Text style={[styles.opponentName, { fontSize: fontSize(13), color: palette.ink }]}>{opponent ? 'Nina Brooks' : 'Leo Martins'}</Text>
              <Text style={[styles.muted, { fontSize: fontSize(11), color: palette.muted }]}>{opponent ? '@ninab · Barricade 1,640' : '@leomartins · Chess 1,824'}</Text>
            </View>
            <Pressable accessibilityRole="button" onPress={() => setOpponent(!opponent)}><Text style={[styles.change, { fontSize: fontSize(12) }]}>Change</Text></Pressable>
          </View>
        </View>

        {params.game ? (
          <View style={{ gap: dimension(4) }}>
            <GameSectionTitle title={`${selectedGame} challenge`} />
            <Text style={{ fontSize: fontSize(12), lineHeight: fontSize(17), color: palette.muted, fontFamily: fonts.regular }}>Set up your {selectedGame} match.</Text>
          </View>
        ) : (
          <>
            <GameSectionTitle title="Choose your game" />
            <View style={{ flexDirection: 'row', gap: dimension(10) }}>
              {(['Chess', 'Barricade'] as const).map((game) => {
                const selected = selectedGame === game;
                const Icon = game === 'Chess' ? ClubIcon : GridIcon;
                return (
                  <Pressable key={game} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setSelectedGame(game)} style={[styles.gameOption, { height: dimension(64), padding: dimension(12), borderRadius: dimension(12), gap: dimension(8), backgroundColor: selected ? palette.subtle : palette.field, borderColor: selected ? palette.coral : palette.surface }]}>
                    <Icon />
                    <Text style={[styles.gameOptionLabel, { fontSize: fontSize(12), color: selected ? palette.coral : palette.muted }]}>{game}</Text>
                    {selected ? <CheckIcon /> : null}
                  </Pressable>
                );
              })}
            </View>
          </>
        )}

        <GameSectionTitle title={params.game ? `${selectedGame} settings` : 'Match settings'} />
        <View style={[styles.settingsCard, { paddingHorizontal: dimension(16), paddingVertical: dimension(8), borderRadius: dimension(18), backgroundColor: palette.surface }]}>
          <SettingRow label="Time control" value={times[timeIndex]} onPress={() => setTimeIndex((timeIndex + 1) % times.length)} />
          <SettingRow label="Your color" value={colors[colorIndex]} onPress={() => setColorIndex((colorIndex + 1) % colors.length)} />
          <SettingRow label="Visibility" value={visibilities[visibilityIndex]} onPress={() => setVisibilityIndex((visibilityIndex + 1) % visibilities.length)} last />
        </View>

        <View style={styles.crownHeading}>
          <Text style={[styles.sectionHeading, { fontSize: fontSize(20), lineHeight: fontSize(25), color: palette.ink }]}>Play for a crown</Text>
          <View style={[styles.optional, { paddingHorizontal: dimension(8), paddingVertical: dimension(6), borderRadius: dimension(4) }]}><Text style={[styles.optionalText, { fontSize: fontSize(9) }]}>OPTIONAL</Text></View>
        </View>
        <Pressable accessibilityRole="button" accessibilityState={{ selected: crownSelected }} onPress={() => setCrownSelected(!crownSelected)} style={[styles.crownCard, { padding: dimension(16), borderRadius: dimension(18), gap: dimension(12), backgroundColor: palette.field }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(10) }}>
            <CrownIcon />
            <View style={{ flex: 1, gap: dimension(3) }}>
              <Text style={[styles.opponentName, { fontSize: fontSize(13), color: palette.ink }]}>The Weekly Mind</Text>
              <Text style={[styles.muted, { fontSize: fontSize(11), color: palette.muted }]}>You qualified · Championship final</Text>
            </View>
            <CheckIcon />
          </View>
          <Text style={[styles.crownDescription, { fontSize: fontSize(11), lineHeight: fontSize(16), color: palette.muted }]}>Winner takes the crown. A draw keeps it with the reigning holder. Both players must confirm.</Text>
        </Pressable>
      </ScrollView>
      <View style={{ width: contentWidth, paddingHorizontal: dimension(20), paddingVertical: dimension(8) }}>
        <GameAction label="Send challenge" onPress={() => { sendChallenge(selectedGame, opponent ? 'nina' : 'leo'); router.push({ pathname: '/challenge-sent', params: { game: selectedGame } }); }} style={{ width: '100%' }} />
      </View>
      <View style={{ width: contentWidth }}><GameHomeIndicator /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  overline: { color: '#737883', fontFamily: fonts.semibold },
  opponentCard: { width: '100%', flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFEFA' },
  opponentName: { color: '#222D40', fontFamily: fonts.semibold },
  muted: { color: '#737883', fontFamily: fonts.regular },
  change: { color: '#FF383C', fontFamily: fonts.semibold },
  gameOption: { flex: 1, flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  gameOptionLabel: { flex: 1, fontFamily: fonts.semibold },
  settingsCard: { width: '100%', backgroundColor: '#FFFEFA' },
  settingRow: { width: '100%', flexDirection: 'row', alignItems: 'center', borderBottomColor: '#DDDCD5' },
  settingLabel: { flex: 1, color: '#222D40', fontFamily: fonts.regular },
  settingValue: { color: '#737883', fontFamily: fonts.regular },
  crownHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionHeading: { flex: 1, color: '#222D40', fontFamily: 'serif', fontWeight: '700' },
  optional: { backgroundColor: '#E6F2EE' },
  optionalText: { color: '#FC3844', fontFamily: fonts.bold },
  crownCard: { width: '100%', backgroundColor: '#F7F3EB' },
  crownDescription: { color: '#737883', fontFamily: fonts.regular },
});
