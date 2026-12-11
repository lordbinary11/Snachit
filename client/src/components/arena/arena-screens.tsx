import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import type { Href } from 'expo-router';
import { GameTopSpace } from '@/components/games/game-ui';
import { ChessBoard } from '@/components/games/chess-board';
import { HomeIndicator } from '@/components/auth/status-bar';
import SearchIcon from '../../../assets/figma/games-games-search.svg';
import BellIcon from '../../../assets/figma/games-games-bell.svg';
import BackIcon from '../../../assets/figma/games-challenge-arrow-left.svg';
import CrownIcon from '../../../assets/figma/games-games-crown.svg';
import MoreIcon from '../../../assets/figma/games-live-more-options.svg';
import HeartIcon from '../../../assets/figma/home-feed-heart.svg';
import SendIcon from '../../../assets/figma/home-feed-send-accent.svg';
import PathfinderCrownIcon from '../../../assets/figma/home-feed-crown-emblem.svg';
import ChevronRightIcon from '../../../assets/figma/home-chevron-right.svg';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { fonts, fontSizes } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useKeyboardVisible } from '@/utils/use-keyboard-visible';
import { useAppTheme } from '@/theme/theme-provider';
import { useDemo } from '@/state/demo-provider';

const navy = '#222D40';
const coral = '#FC3844';
const avatar = require('../../../assets/figma/games-games-profile-photo.png');
const mayaAvatar = require('../../../assets/figma/games-games-profile-photo1.png');
const leoAvatar = require('../../../assets/figma/games-games-profile-photo2.png');
const ninaAvatar = require('../../../assets/figma/home-profile-nina.png');
const amirAvatar = require('../../../assets/figma/notifications-avatar-amir.png');
const cameraFeed = require('../../../assets/figma/games-camera-camera-feed.png');
const leoCamera = require('../../../assets/figma/games-live-profile-photo.png');

function Avatar({ source = avatar, size = 34 }: { source?: number; size?: number }) {
  return <Image source={source} style={{ width: size, height: size, borderRadius: size / 2 }} />;
}

function SectionTitle({ title, action, onPress, color }: { title: string; action?: string; onPress?: () => void; color?: string }) {
  const { fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Text style={{ color: color ?? colors.ink, fontFamily: 'serif', fontWeight: '700', fontSize: fontSize(20) }}>{title}</Text>{action ? <Pressable onPress={onPress}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(11) }}>{action}</Text></Pressable> : null}</View>;
}

function CrownFeature({ onPress, holder }: { onPress: () => void; holder: string }) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return <View style={{ backgroundColor: colors.ink, borderRadius: dimension(18), padding: dimension(17), gap: dimension(11), overflow: 'hidden' }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(5), backgroundColor: '#F6E9BD', paddingHorizontal: dimension(8), paddingVertical: dimension(6), borderRadius: dimension(4) }}><CrownIcon width={dimension(12)} height={dimension(12)} /><Text style={{ color: '#222D40', fontFamily: fonts.bold, fontSize: fontSize(9) }}>THE CHAMPIONSHIP</Text></View><Text style={{ color: colors.background, fontSize: fontSize(10) }}>● LIVE</Text></View>
    <Text style={{ color: colors.background, fontFamily: 'serif', fontWeight: '700', fontSize: fontSize(30), lineHeight: fontSize(31) }}>The Weekly{'\n'}Mind</Text>
    <Text style={{ color: colors.background, opacity: 0.8, fontFamily: fonts.regular, fontSize: fontSize(11) }}>Chess · Crown final · January 24, 2027</Text>
    <View style={{ borderRadius: dimension(12), backgroundColor: colors.surface, padding: dimension(12), gap: dimension(8) }}>
      <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(11) }}>One crown. Two friends.</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(8) }}><Avatar source={holder === 'Maya Chen' ? leoAvatar : mayaAvatar} size={30} /><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(12) }}>{holder === 'Maya Chen' ? 'Leo' : 'Maya'}</Text><Text style={{ color: colors.muted, fontSize: fontSize(11) }}>vs</Text><Avatar source={holder === 'Maya Chen' ? mayaAvatar : leoAvatar} size={30} /><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(12) }}>{holder === 'Maya Chen' ? 'Maya' : 'Leo'}</Text><Text style={{ color: colors.muted, fontSize: fontSize(10), marginLeft: 'auto' }}>248 watching</Text></View>
      <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(9) }}>{holder === 'Maya Chen' ? 'Leo · Challenger　/　Maya · Reigning holder' : 'Maya · Challenger　/　Leo · Reigning holder'}</Text>
    </View>
    <Pressable onPress={onPress} style={{ height: dimension(48), backgroundColor: colors.surface, borderRadius: dimension(12), alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(14) }}>Watch the final →</Text></Pressable>
    <View style={{ height: dimension(8), flexDirection: 'row', overflow: 'hidden' }}>{Array.from({ length: 44 }, (_, i) => <View key={i} style={{ width: dimension(8), height: dimension(8), backgroundColor: i % 2 ? '#222D40' : coral }} />)}</View>
  </View>;
}

export function ArenaScreen() {
  const demo = useDemo();
  const { colors } = useAppTheme();
  const navy = colors.ink;
  const coral = colors.coral;
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const openDetails = () => router.push('/crown-details');
  return <View style={[styles.screen, { backgroundColor: colors.background }]}><GameTopSpace /><View style={{ width: contentWidth, alignSelf: 'center', height: dimension(55), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Text style={{ color: navy, fontFamily: 'serif', fontStyle: 'italic', fontSize: fontSize(28) }}>Arena</Text><View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(18) }}><Pressable accessibilityRole="button" accessibilityLabel="Search" onPress={() => router.push('/search')}><SearchIcon color={colors.ink} /></Pressable><Pressable accessibilityRole="button" accessibilityLabel="Notifications" onPress={() => router.push('/notifications')}><BellIcon color={colors.ink} /></Pressable></View></View>
    <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(7), paddingBottom: dimension(28), gap: dimension(22) }} showsVerticalScrollIndicator={false}>
      <CrownFeature holder={demo.crownHolder} onPress={() => router.push('/crown-qualification')} />
      <View style={{ gap: dimension(14) }}><SectionTitle title="Reigning holders" action="All crowns" onPress={openDetails} /><View style={{ flexDirection: 'row', gap: dimension(10) }}>{[[demo.crownHolder === 'Maya Chen' ? 'Maya' : 'Leo', 'Weekly Mind', demo.crownHolder === 'Maya Chen' ? mayaAvatar : leoAvatar], ['Nina', 'Pathfinder', ninaAvatar], ['Amir', 'Speed Master', amirAvatar]].map(([name, crown, image]: any) => <Pressable key={name} onPress={openDetails} style={{ flex: 1, backgroundColor: colors.surface, borderTopLeftRadius: dimension(12), borderTopRightRadius: dimension(12), borderBottomLeftRadius: dimension(28), borderBottomRightRadius: dimension(28), paddingHorizontal: dimension(4), paddingTop: dimension(12), paddingBottom: dimension(16), gap: dimension(7), alignItems: 'center' }}><Avatar source={image} size={50} /><View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(4) }}><CrownIcon color={colors.coral} width={dimension(12)} height={dimension(12)} /><Text style={{ color: navy, fontFamily: fonts.bold, fontSize: fontSize(12) }}>{name}</Text></View><Text numberOfLines={1} style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(10) }}>{crown}</Text><View style={{ width: dimension(20), height: dimension(3), borderRadius: dimension(2), backgroundColor: '#E6BC59' }} /></Pressable>)}</View></View>
      <View style={{ gap: dimension(12) }}><SectionTitle title="Your next crown" action="Explore" onPress={openDetails} /><Pressable onPress={openDetails} style={{ height: dimension(76), backgroundColor: colors.surface, borderRadius: dimension(18), padding: dimension(14), flexDirection: 'row', alignItems: 'center', gap: dimension(12) }}><View style={{ width: dimension(44), height: dimension(44), borderRadius: dimension(8), backgroundColor: colors.subtle, alignItems: 'center', justifyContent: 'center' }}><PathfinderCrownIcon color={colors.coral} width={dimension(25)} height={dimension(25)} /></View><View style={{ flex: 1 }}><Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(18) }}>The Pathfinder</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(11), marginTop: dimension(3) }}>Barricade · Held by Nina Brooks</Text></View><ChevronRightIcon width={dimension(17)} height={dimension(17)} /></Pressable></View>
      <View style={{ gap: dimension(12) }}><SectionTitle title="Coming up" color={coral} /><Pressable onPress={() => router.push('/tournament-bracket')} style={{ backgroundColor: colors.surface, padding: dimension(14), borderRadius: dimension(18), gap: dimension(12) }}><View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(12) }}><View style={{ width: dimension(42), height: dimension(58), backgroundColor: colors.subtle, borderRadius: dimension(8), justifyContent: 'center', alignItems: 'center', gap: dimension(2) }}><Text style={{ color: coral, fontFamily: fonts.semibold, fontSize: fontSize(10) }}>OCT</Text><Text style={{ color: coral, fontFamily: 'serif', fontWeight: '700', fontSize: fontSize(25), lineHeight: fontSize(28) }}>24</Text></View><View style={{ flex: 1, gap: dimension(3) }}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(13) }}>Weekend Open</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(11) }}>Chess · 16 players</Text><Text style={{ color: coral, fontFamily: fonts.regular, fontSize: fontSize(10) }}>8 spots left</Text></View><View style={{ backgroundColor: coral, paddingHorizontal: dimension(14), paddingVertical: dimension(8), borderRadius: dimension(8) }}><Text style={{ color: '#FFFFFF', fontFamily: fonts.semibold, fontSize: fontSize(11) }}>Join</Text></View></View><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(10), lineHeight: fontSize(14) }}>Win the Open → qualify to face the holder in a separate crown final.</Text></Pressable></View>
      <View style={{ gap: dimension(10) }}><SectionTitle title="This week’s leaderboard" action="View all" /><View style={{ backgroundColor: colors.surface, borderRadius: dimension(18), paddingHorizontal: dimension(14), paddingVertical: dimension(4) }}>{[['1', 'Leo Martins', '1,824'], ['2', 'Maya Chen', '1,786'], ['3', 'Amir Patel', '1,754']].map(([rank, name, score], i) => <View key={rank} style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(12), height: dimension(40), borderBottomWidth: i < 2 ? StyleSheet.hairlineWidth : 0, borderBottomColor: '#DDDCD5' }}><Text style={{ color: navy, fontFamily: 'serif', fontSize: fontSize(18), width: dimension(16) }}>{rank}</Text><Text style={{ color: navy, fontFamily: fonts.regular, fontSize: fontSize(12), flex: 1 }}>{name}</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(12) }}>{score}</Text></View>)}</View></View>
      <Pressable onPress={() => router.push('/community-crowns' as Href)} style={{ backgroundColor: colors.subtle, padding: dimension(16), borderRadius: dimension(16), flexDirection: 'row', alignItems: 'center' }}><View style={{ flex: 1 }}><Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(18) }}>Community crowns</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(12), marginTop: dimension(4) }}>Discover, create, or challenge a local crown.</Text></View><Text style={{ color: colors.coral, fontSize: fontSize(22) }}>›</Text></Pressable>
    </ScrollView></View>;
}

export function CrownDetailsScreen() {
  const demo = useDemo();
  const { colors } = useAppTheme();
  const navy = colors.ink;
  const coral = colors.coral;
  const { dimension, fontSize, contentWidth } = useResponsiveMetrics();
  const back = () => router.canGoBack() ? router.back() : router.dismissTo('/(main)/(tabs)/arena');
  const steps = [
    ['01', 'Win the 16-player Open', 'Single elimination · Chess · 5 + 0'],
    ['02', 'Challenge the reigning holder', 'The Open winner plays a separate crown final.'],
    ['03', 'Win the final, take the crown', 'A draw leaves the crown with its holder.'],
  ];
  const history = demo.crownHolder === 'Maya Chen' ? [['Now', 'Maya Chen', 'Won the crown final vs Leo · 1–0'], ['Oct 10', 'Leo Martins', 'Defended vs Amir · 1–0']] : [['Oct 10', 'Leo Martins', 'Defended vs Amir · 1–0'], ['Oct 03', 'Leo Martins', 'Claimed from Sofia · 1–0']];

  return <View style={[styles.screen, { backgroundColor: colors.background }]}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(58), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', gap: dimension(12) }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Back" hitSlop={8} onPress={back}><BackIcon color={colors.ink} /></Pressable>
      <Text style={{ flex: 1, color: navy, fontFamily: 'serif', fontSize: fontSize(22), lineHeight: fontSize(32) }}>Crown details</Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Share crown details" hitSlop={8} onPress={() => router.push('/share-experience?type=crown')}>
        <Svg width={dimension(20)} height={dimension(20)} viewBox="0 0 24 24" fill="none"><Line x1="8.5" y1="12" x2="16.5" y2="6.5" stroke={navy} strokeWidth="1.8"/><Line x1="8.5" y1="12" x2="16.5" y2="17.5" stroke={navy} strokeWidth="1.8"/><Circle cx="5.5" cy="12" r="3" stroke={navy} strokeWidth="1.8"/><Circle cx="18.5" cy="5" r="3" stroke={navy} strokeWidth="1.8"/><Circle cx="18.5" cy="19" r="3" stroke={navy} strokeWidth="1.8"/></Svg>
      </Pressable>
    </View>
    <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(14), paddingBottom: dimension(24), gap: dimension(22) }} showsVerticalScrollIndicator={false}>
      <View style={{ backgroundColor: '#222D40', borderRadius: dimension(18), overflow: 'hidden' }}>
        <View style={{ padding: dimension(18), gap: dimension(16) }}>
          <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: dimension(5), backgroundColor: '#F6E9BD', paddingHorizontal: dimension(8), paddingVertical: dimension(6), borderRadius: dimension(4) }}><CrownIcon width={dimension(12)} height={dimension(12)} /><Text style={{ color: '#222D40', fontFamily: fonts.bold, fontSize: fontSize(9) }}>CHESS · COMPETITIVE CROWN</Text></View>
          <Text style={{ color: '#FFFFFF', fontFamily: 'serif', fontWeight: '700', fontSize: fontSize(38), lineHeight: fontSize(43) }}>The Weekly{'\n'}Mind</Text>
          <Text style={{ color: '#FFFFFF', fontFamily: fonts.regular, fontSize: fontSize(13), lineHeight: fontSize(19) }}>One weekly champion. Earn your place through the Open, then face the reigning holder.</Text>
          <View style={{ backgroundColor: colors.surface, padding: dimension(16), borderRadius: dimension(18), gap: dimension(12) }}>
            <Text style={{ color: colors.muted, fontFamily: fonts.semibold, fontSize: fontSize(9) }}>THE REIGNING HOLDER</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(10) }}><Avatar source={demo.crownHolder === 'Maya Chen' ? mayaAvatar : leoAvatar} size={40} /><View style={{ gap: dimension(3) }}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(13) }}>{demo.crownHolder}</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(11) }}>{demo.crownHolder === 'Maya Chen' ? 'New reigning holder · won the final' : 'Holder since Oct 3 · 1 defense'}</Text></View></View>
          </View>
        </View>
        <View style={{ height: dimension(8), flexDirection: 'row', overflow: 'hidden' }}>{Array.from({ length: 48 }, (_, i) => <View key={i} style={{ width: dimension(8), height: dimension(8), backgroundColor: i % 2 === 0 ? coral : 'transparent' }} />)}</View>
      </View>
      <SectionTitle title="How to claim it" />
      <View style={{ backgroundColor: colors.surface, borderRadius: dimension(18), padding: dimension(16), gap: dimension(12) }}>
        {steps.map(([number, title, subtitle]) => <View key={number} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: dimension(12), paddingVertical: dimension(5) }}><Text style={{ width: dimension(24), color: navy, fontFamily: 'serif', fontSize: fontSize(22), lineHeight: fontSize(27) }}>{number}</Text><View style={{ flex: 1, gap: dimension(4) }}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(13), lineHeight: fontSize(19) }}>{title}</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(11), lineHeight: fontSize(16) }}>{subtitle}</Text></View></View>)}
      </View>
      <View style={{ backgroundColor: colors.subtle, borderRadius: dimension(18), padding: dimension(16), flexDirection: 'row', alignItems: 'center', gap: dimension(12) }}>
        <View style={{ width: dimension(48), height: dimension(64), borderRadius: dimension(8), backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: navy, fontFamily: fonts.regular, fontSize: fontSize(9) }}>JAN</Text><Text style={{ color: navy, fontFamily: 'serif', fontSize: fontSize(28), lineHeight: fontSize(32) }}>24</Text></View>
        <View style={{ gap: dimension(4) }}><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(11) }}>Next championship</Text><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(13), lineHeight: fontSize(19) }}>January 24, 2027{'\n'}6:00 PM UTC</Text></View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><SectionTitle title="Recent crown history" /><Pressable onPress={() => undefined}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(11) }}>See all</Text></Pressable></View>
      <View style={{ backgroundColor: colors.surface, borderRadius: dimension(18), padding: dimension(16), gap: dimension(12) }}>{history.map(([date, name, result]) => <View key={date} style={{ flexDirection: 'row', gap: dimension(16), alignItems: 'flex-start' }}><Text style={{ width: dimension(34), color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(11), lineHeight: fontSize(17) }}>{date}</Text><View style={{ flex: 1, gap: dimension(4) }}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(13), lineHeight: fontSize(19) }}>{name}</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(11), lineHeight: fontSize(16) }}>{result}</Text></View></View>)}</View>
      <SolidButton label={demo.hasJoinedOpen ? 'Continue qualification' : 'Enter the Open'} dark onPress={() => router.push('/crown-qualification')} />
      <Pressable onPress={() => router.push('/crown-final')}><Text style={{ color: coral, textAlign: 'center', fontFamily: fonts.semibold, fontSize: fontSize(12), lineHeight: fontSize(18) }}>Preview the separate crown final →</Text></Pressable>
      <Pressable onPress={() => router.push('/tournament-bracket')}><Text style={{ color: navy, textAlign: 'center', fontFamily: fonts.semibold, fontSize: fontSize(12), lineHeight: fontSize(18) }}>View the qualification bracket →</Text></Pressable>
    </ScrollView>
    <HomeIndicator />
  </View>;
}

function SolidButton({ label, onPress, dark = false }: { label: string; onPress: () => void; dark?: boolean }) {
  const { dimension, fontSize } = useResponsiveMetrics();
  return <Pressable onPress={onPress} style={{ height: dimension(48), backgroundColor: dark ? navy : coral, borderRadius: dimension(12), alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#FFFFFF', fontFamily: fonts.semibold, fontSize: fontSize(14) }}>{label}</Text></Pressable>;
}

export function TournamentBracketScreen() {
  const { colors } = useAppTheme();
  const navy = colors.ink;
  const coral = colors.coral;
  const { dimension, fontSize, contentWidth } = useResponsiveMetrics();
  const rounds = [
    [
      ['Maya Chen', '1', 'Ben Cooper', '0'], ['Amir Patel', '1', 'Ella Park', '0'],
      ['Nina Brooks', '1', 'Owen Scott', '0'], ['Sofia Reyes', '1', 'Kai Wilson', '0'],
      ['Jules Moreau', '1', 'Sam Kim', '0'], ['Ava Thompson', '1', 'Noah Ellis', '0'],
      ['Theo Costa', '1', 'Inez Silva', '0'], ['Milo Davis', '1', 'Luca Rossi', '0'],
    ],
    [
      ['Maya Chen', '1', 'Amir Patel', '0'], ['Nina Brooks', '0', 'Sofia Reyes', '1'],
      ['Jules Moreau', '1', 'Ava Thompson', '0'], ['Theo Costa', '0', 'Milo Davis', '1'],
    ],
    [['Maya Chen', '1', 'Sofia Reyes', '0'], ['Jules Moreau', '1', 'Milo Davis', '0']],
    [['Maya Chen', '1', 'Jules Moreau', '0']],
  ];
  const roundTitles = ['ROUND\nOF 16', 'QUARTER\nFINALS', 'SEMI\nFINALS', 'OPEN\nFINAL'];
  const colX = [0, 92, 184, 278];
  const rowStart = [52, 102, 202, 402];
  const rowStep = [100, 200, 400, 0];
  const cardWidth = [86, 86, 86, 72];
  const bracketWidth = dimension(350);
  const bracketHeight = dimension(830);
  const lineColor = colors.divider;

  return <View style={[styles.screen, { backgroundColor: colors.background }]}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(58), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', gap: dimension(12) }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Back" hitSlop={8} onPress={() => router.canGoBack() ? router.back() : router.dismissTo('/(main)/(tabs)/arena')}><BackIcon color={colors.ink} /></Pressable>
      <Text style={{ flex: 1, color: navy, fontFamily: 'serif', fontSize: fontSize(fontSizes.title), lineHeight: fontSize(fontSizes.title + 9) }}>Weekend Open</Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Share bracket" hitSlop={8} onPress={() => undefined}><Svg width={dimension(20)} height={dimension(20)} viewBox="0 0 24 24" fill="none"><Line x1="8.5" y1="12" x2="16.5" y2="6.5" stroke={navy} strokeWidth="1.8"/><Line x1="8.5" y1="12" x2="16.5" y2="17.5" stroke={navy} strokeWidth="1.8"/><Circle cx="5.5" cy="12" r="3" stroke={navy} strokeWidth="1.8"/><Circle cx="18.5" cy="5" r="3" stroke={navy} strokeWidth="1.8"/><Circle cx="18.5" cy="19" r="3" stroke={navy} strokeWidth="1.8"/></Svg></Pressable>
    </View>
    <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(14), paddingBottom: dimension(24), gap: dimension(22) }} showsVerticalScrollIndicator={false}>
      <View style={{ gap: dimension(12) }}>
        <View style={{ alignSelf: 'flex-start', backgroundColor: colors.subtle, paddingHorizontal: dimension(8), paddingVertical: dimension(6), borderRadius: dimension(4) }}><Text style={{ color: navy, fontFamily: fonts.bold, fontSize: fontSize(fontSizes.label) }}>THE WEEKLY MIND · QUALIFIER</Text></View>
        <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption), lineHeight: fontSize(fontSizes.bodyLarge) }}>16 players · Chess · 5 + 0{'\n'}October 16, 2026 · Single elimination</Text>
      </View>
      <View style={{ backgroundColor: colors.subtle, borderRadius: dimension(18), padding: dimension(16) }}><View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(10) }}><Avatar source={mayaAvatar} size={40} /><View style={{ flex: 1, gap: dimension(3) }}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall), lineHeight: fontSize(fontSizes.bodyLarge) }}>Maya won the Open.</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption), lineHeight: fontSize(fontSizes.body) }}>Next: a separate crown final against Leo, the reigning holder. The crown isn’t won yet.</Text></View></View></View>
      <View style={{ gap: dimension(7) }}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.label), lineHeight: fontSize(fontSizes.body) }}>16 PLAYERS · SINGLE-ELIMINATION BRACKET</Text><Text style={{ color: navy, fontFamily: 'serif', fontWeight: '700', fontSize: fontSize(fontSizes.title), lineHeight: fontSize(fontSizes.title + 6) }}>Weekend Open bracket</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption), lineHeight: fontSize(fontSizes.body) }}>16 players · Single elimination · Complete</Text></View>
      <View style={{ width: bracketWidth, height: bracketHeight, alignSelf: 'center', position: 'relative' }}>
        <Svg width={bracketWidth} height={bracketHeight} viewBox="0 0 350 858" preserveAspectRatio="none" style={{ position: 'absolute', left: 0, top: 0 }}>
          {[[0, 4], [1, 2], [2, 1]].flatMap(([roundIndex, pairCount]) => {
            const sourceX = colX[roundIndex] + cardWidth[roundIndex];
            const targetX = colX[roundIndex + 1];
            const sourceTop = rowStart[roundIndex];
            const sourceStep = rowStep[roundIndex];
            const targetTop = rowStart[roundIndex + 1];
            const targetStep = rowStep[roundIndex + 1];
            const bendX = sourceX + (targetX - sourceX) / 2;
            return Array.from({ length: pairCount }, (_, pair) => {
              const yTop = sourceTop + pair * 2 * sourceStep + 39;
              const yBottom = yTop + sourceStep;
              const yMid = targetTop + pair * targetStep + 39;
              return [
                <Path key={`${roundIndex}-${pair}-a`} d={`M ${sourceX} ${yTop} H ${bendX}`} fill="none" stroke={lineColor} strokeWidth="1" />,
                <Path key={`${roundIndex}-${pair}-b`} d={`M ${sourceX} ${yBottom} H ${bendX}`} fill="none" stroke={lineColor} strokeWidth="1" />,
                <Path key={`${roundIndex}-${pair}-c`} d={`M ${bendX} ${yTop} V ${yBottom}`} fill="none" stroke={lineColor} strokeWidth="1" />,
                <Path key={`${roundIndex}-${pair}-d`} d={`M ${bendX} ${yMid} H ${targetX}`} fill="none" stroke={lineColor} strokeWidth="1" />,
              ];
            });
          })}
        </Svg>
        {roundTitles.map((title, ri) => <Text key={title} style={{ position: 'absolute', top: 0, left: dimension(colX[ri]), width: dimension(cardWidth[ri]), color: navy, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.label), lineHeight: fontSize(fontSizes.label + 2), textAlign: 'left' }}>{title}</Text>)}
        <View style={{ position: 'absolute', left: dimension(colX[3]), top: dimension(372), width: dimension(cardWidth[3]) }}><Text style={{ color: navy, fontFamily: fonts.bold, fontSize: fontSize(fontSizes.label), lineHeight: fontSize(fontSizes.label + 2) }}>MAYA{'\n'}QUALIFIES</Text></View>
        {rounds.map((round, ri) => round.map(([winner, winnerScore, loser, loserScore], mi) => {
          const top = rowStart[ri] + mi * rowStep[ri];
          const isMayaWinner = winner === 'Maya Chen';
          const winnerBg = isMayaWinner && ri === 3 ? '#433E2E' : colors.field;
          return <View key={`${ri}-${mi}`} style={{ position: 'absolute', left: dimension(colX[ri]), top: dimension(top), width: dimension(cardWidth[ri]), height: dimension(78), borderRadius: dimension(6), borderWidth: dimension(0.75), borderColor: isMayaWinner && ri === 3 ? '#8B7544' : colors.divider, backgroundColor: winnerBg, overflow: 'hidden' }}>
            <View style={{ paddingHorizontal: dimension(4), paddingTop: dimension(4), height: dimension(38), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}><Text numberOfLines={2} style={{ flex: 1, color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.caption), lineHeight: fontSize(fontSizes.caption + 2) }}>{winner}</Text><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.caption), lineHeight: fontSize(fontSizes.caption + 2), marginLeft: dimension(2) }}>{winnerScore}</Text></View>
            <View style={{ height: dimension(0.5), backgroundColor: colors.divider, marginHorizontal: dimension(4) }} />
            <View style={{ paddingHorizontal: dimension(4), paddingTop: dimension(4), height: dimension(38), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}><Text numberOfLines={2} style={{ flex: 1, color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption), lineHeight: fontSize(fontSizes.caption + 2) }}>{loser}</Text><Text style={{ color: colors.muted, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.caption), lineHeight: fontSize(fontSizes.caption + 2), marginLeft: dimension(2) }}>{loserScore}</Text></View>
          </View>;
        }))}
      </View>
      <Pressable onPress={() => router.push('/crown-details')}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.caption), lineHeight: fontSize(fontSizes.bodyLarge) }}>Maya Chen qualifies to challenge the holder →</Text></Pressable>
      <SolidButton label="Continue to separate crown final" dark onPress={() => router.push('/crown-final')} />
      <Pressable onPress={() => router.push('/arena-live-match')} style={{ backgroundColor: '#222D40', borderRadius: dimension(18), padding: dimension(16), gap: dimension(11), overflow: 'hidden' }}>
        <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: dimension(5), backgroundColor: '#F6E9BD', paddingHorizontal: dimension(8), paddingVertical: dimension(6), borderRadius: dimension(4) }}><CrownIcon width={dimension(12)} height={dimension(12)} /><Text style={{ color: '#222D40', fontFamily: fonts.bold, fontSize: fontSize(fontSizes.label) }}>SEPARATE CROWN CHALLENGE</Text></View>
        <Text style={{ color: '#FFFFFF', fontFamily: 'serif', fontWeight: '700', fontSize: fontSize(fontSizes.title), lineHeight: fontSize(fontSizes.title + 7) }}>Now, for the crown.</Text>
        <Text style={{ color: '#FFFFFF', fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>LIVE · OCT 17 · The Weekly Mind</Text>
        <View style={{ backgroundColor: colors.surface, borderRadius: dimension(16), padding: dimension(12), gap: dimension(10) }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(9) }}><Avatar source={mayaAvatar} size={32} /><View style={{ gap: dimension(2) }}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.caption) }}>Maya Chen</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>Open winner · Challenger</Text></View></View>
          <Text style={{ textAlign: 'center', color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>vs reigning holder</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(9) }}><Avatar source={leoAvatar} size={32} /><View style={{ gap: dimension(2) }}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.caption) }}>Leo Martins</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>The Weekly Mind · Holder</Text></View></View>
        </View>
        <Text style={{ color: '#FFFFFF', fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label), lineHeight: fontSize(fontSizes.bodySmall) }}>The Open qualified Maya. Only this separate final can award the crown. A draw leaves it with Leo.</Text>
        <View style={{ height: dimension(6), flexDirection: 'row', overflow: 'hidden' }}>{Array.from({ length: 40 }, (_, i) => <View key={i} style={{ flex: 1, backgroundColor: i % 2 === 0 ? coral : navy }} />)}</View>
      </Pressable>
    </ScrollView>
    <HomeIndicator />
  </View>;
}

export function ArenaLiveMatchScreen() {
  const { colors } = useAppTheme();
  const navy = colors.ink;
  const coral = colors.coral;
  const { dimension, fontSize, contentWidth } = useResponsiveMetrics();
  const { cameras: paramCameras } = useLocalSearchParams<{ cameras?: string }>();
  const [showCameras, setShowCameras] = useState(paramCameras !== 'off');
  const keyboardVisible = useKeyboardVisible();
  const { title, label, bodySmall } = fontSizes;
  const toggleCameras = () => setShowCameras((shown) => !shown);
  const backToArena = () => router.dismissTo('/(main)/(tabs)/arena');
  return <View style={[styles.screen, { backgroundColor: colors.background }]}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(58), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', gap: dimension(16) }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Back to Arena" hitSlop={8} onPress={backToArena}><BackIcon color={colors.ink} /></Pressable>
      <Text style={{ flex: 1, color: navy, fontFamily: 'serif', fontSize: fontSize(title), lineHeight: fontSize(title + 9) }}>The Weekly Mind</Text>
      <Pressable accessibilityRole="button" accessibilityLabel="More match options" hitSlop={8}><MoreIcon color={colors.ink} /></Pressable>
    </View>
    <KeyboardAvoidingView style={{ width: contentWidth, flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(10), paddingBottom: dimension(20), gap: dimension(12) }} keyboardShouldPersistTaps="handled" keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'} showsVerticalScrollIndicator={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(5) }}><View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(4), backgroundColor: '#F6E9BD', paddingHorizontal: dimension(8), paddingVertical: dimension(6), borderRadius: dimension(4) }}><CrownIcon width={dimension(12)} height={dimension(12)} /><Text style={{ color: '#222D40', fontFamily: fonts.bold, fontSize: fontSize(label) }}>CROWN FINAL</Text></View><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(label) }}>Spectator mode</Text></View>
      <View style={{ height: dimension(28), flexDirection: 'row', alignItems: 'center', gap: dimension(8) }}>
        <View style={{ height: dimension(20), flexDirection: 'row', alignItems: 'center', gap: dimension(4), paddingHorizontal: dimension(7), backgroundColor: coral, borderRadius: dimension(5) }}><View style={{ width: dimension(5), height: dimension(5), borderRadius: dimension(3), backgroundColor: '#FFFFFF' }} /><Text style={{ color: '#FFFFFF', fontFamily: fonts.bold, fontSize: fontSize(10) }}>LIVE</Text></View>
        <Svg width={dimension(16)} height={dimension(16)} viewBox="0 0 24 24" fill="none"><Path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" stroke="#737883" strokeWidth="2"/><Circle cx="12" cy="12" r="2.5" stroke="#737883" strokeWidth="2"/></Svg>
        <Text style={{ flex: 1, color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(label) }}>248 watching</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={showCameras ? 'Hide cameras' : 'Show cameras'} onPress={toggleCameras} style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(5) }}>
          <Svg width={dimension(16)} height={dimension(16)} viewBox="0 0 24 24" fill="none"><Path d="M15 10l5-3v10l-5-3M4 7.5A1.5 1.5 0 0 1 5.5 6h8A1.5 1.5 0 0 1 15 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 4 16.5z" stroke="#737883" strokeWidth="1.7" strokeLinejoin="round"/>{showCameras ? null : <Path d="m3 3 18 18" stroke="#737883" strokeWidth="1.7"/>}</Svg>
          <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(label) }}>{showCameras ? 'Hide cameras' : 'Show Cameras'}</Text>
        </Pressable>
      </View>
      {showCameras ? <>
        <View style={{ width: '100%', flexDirection: 'row', gap: dimension(10) }}>
          {[[cameraFeed, 'Maya Chen'], [leoCamera, 'Leo Martins']].map(([feed, name]: any, index) => <View key={name} style={{ flex: 1, minWidth: 0, gap: dimension(7) }}>
            <View style={{ width: '100%', height: dimension(92), overflow: 'hidden', borderRadius: dimension(8), backgroundColor: '#EAE8E1' }}><Image source={feed} resizeMode="cover" style={{ width: '100%', height: '100%' }} /><View style={{ position: 'absolute', left: dimension(5), bottom: dimension(5), backgroundColor: 'rgba(34,45,64,0.72)', borderRadius: dimension(3), paddingHorizontal: dimension(5), paddingVertical: dimension(3) }}><Text style={{ color: '#FFFFFF', fontFamily: fonts.regular, fontSize: fontSize(label) }}>{name}</Text></View></View>
            <Text numberOfLines={1} style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(10) }}>{index === 0 ? '@mayaplays · 1,786 · Challenger' : '@leomartins · 1,824 · Holder'}</Text>
          </View>)}
        </View>
      </> : null}
      <ChessBoard variant="live" />
      <View style={{ width: '100%', flexDirection: 'row', gap: dimension(10) }}>
        <View style={{ flex: 1, height: dimension(46), paddingHorizontal: dimension(10), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#222D40', borderRadius: dimension(10) }}><Text style={{ color: '#FFFFFF', fontFamily: fonts.regular, fontSize: fontSize(label) }}>Maya · White</Text><Text style={{ color: '#FFFFFF', fontFamily: fonts.bold, fontSize: fontSize(24) }}>4:32</Text></View>
        <View style={{ flex: 1, height: dimension(46), paddingHorizontal: dimension(10), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.field, borderRadius: dimension(10) }}><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(label) }}>Leo · Black</Text><Text style={{ color: navy, fontFamily: fonts.bold, fontSize: fontSize(24) }}>4:41</Text></View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: dimension(4) }}><Text style={{ color: coral, fontFamily: fonts.regular, fontSize: fontSize(label) }}>3... Nf6 · White to move</Text><Text style={{ color: coral, fontFamily: fonts.regular, fontSize: fontSize(label) }}>✓✓ Live · In sync</Text></View>
      <View style={{ backgroundColor: colors.surface, borderRadius: dimension(18), paddingHorizontal: dimension(16), paddingTop: dimension(14), paddingBottom: dimension(12), gap: dimension(9) }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(bodySmall) }}>Live chat</Text><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(label) }}>Keep it friendly.</Text></View>
        {[
          ['Nina', 'That queen is looking dangerous 👀'],
          ['Amir', 'f7. That’s all I’m saying.'],
        ].map(([name, message]) => <View key={name} style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(8) }}><Text style={{ color: navy, fontFamily: fonts.semibold, fontSize: fontSize(label) }}>{name}</Text><Text numberOfLines={1} style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(label), flexShrink: 1 }}>{message}</Text></View>)}
      </View>
    </ScrollView>
    <View style={{ width: contentWidth, paddingHorizontal: dimension(20), paddingTop: dimension(8), paddingBottom: dimension(6), backgroundColor: colors.background }}>
      <View style={{ minHeight: dimension(46), maxHeight: dimension(112), flexDirection: 'row', alignItems: 'center', backgroundColor: colors.field, borderRadius: dimension(12), paddingHorizontal: dimension(12), paddingVertical: dimension(6), gap: dimension(12) }}>
        <TextInput multiline blurOnSubmit returnKeyType="send" placeholder="Say something…" placeholderTextColor="#737883" style={{ flex: 1, minWidth: 0, minHeight: dimension(30), maxHeight: dimension(96), paddingVertical: 0, color: navy, fontFamily: fonts.regular, fontSize: fontSize(bodySmall), textAlignVertical: 'center' }} />
        <Pressable accessibilityRole="button" accessibilityLabel="Add reaction"><Svg width={dimension(20)} height={dimension(20)} viewBox="0 0 24 24" fill="none"><Circle cx="12" cy="12" r="9" stroke={coral} strokeWidth="1.8"/><Circle cx="9" cy="10" r=".8" fill={coral}/><Circle cx="15" cy="10" r=".8" fill={coral}/><Path d="M8.5 14c.8 1.2 2 1.8 3.5 1.8s2.7-.6 3.5-1.8" stroke={coral} strokeWidth="1.6" strokeLinecap="round"/></Svg></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Send a heart reaction"><HeartIcon color={colors.coral} width={dimension(20)} height={dimension(20)} /></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Send message"><SendIcon width={dimension(20)} height={dimension(20)} /></Pressable>
      </View>
    </View>
    {!keyboardVisible ? <HomeIndicator /> : null}
    </KeyboardAvoidingView>
  </View>;
}

const styles = StyleSheet.create({ screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' } });
