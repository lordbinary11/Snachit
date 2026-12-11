import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';

import { GameTopSpace } from '@/components/games/game-ui';
import { DemoSwitcher } from '@/components/demo/demo-screens';
import { fonts } from '@/constants/design';
import { useAppTheme } from '@/theme/theme-provider';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useDemo } from '@/state/demo-provider';

function ControlButton({ title, onPress, secondary = false }: { title: string; onPress: () => void; secondary?: boolean }) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return <Pressable accessibilityRole="button" onPress={onPress} style={{ minHeight: dimension(46), paddingHorizontal: dimension(14), borderRadius: dimension(11), alignItems: 'center', justifyContent: 'center', backgroundColor: secondary ? colors.field : colors.coral }}><Text style={{ color: secondary ? colors.ink : '#FFFFFF', fontFamily: fonts.semibold, fontSize: fontSize(13) }}>{title}</Text></Pressable>;
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return <View style={{ padding: dimension(15), borderRadius: dimension(15), backgroundColor: colors.surface, gap: dimension(10) }}><Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(18) }}>{title}</Text>{children}</View>;
}

export function DemoControlScreen() {
  const demo = useDemo();
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const [inspectOpen, setInspectOpen] = useState(false);
  const activeChallenges = demo.challenges.filter(item => ['open', 'upcoming', 'active'].includes(item.status)).length;
  return <View style={{ flex: 1, alignItems: 'center', backgroundColor: colors.background }}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(56), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', gap: dimension(12) }}><Pressable accessibilityRole="button" onPress={() => router.back()}><Text style={{ color: colors.ink, fontSize: dimension(24) }}>‹</Text></Pressable><Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(21) }}>Demo Controls</Text></View>
    <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ padding: dimension(20), gap: dimension(13), paddingBottom: dimension(32) }}>
      <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(13), lineHeight: fontSize(19) }}>Local simulation tools for testing alternate actors and outcomes. Nothing here connects to a backend or real device services.</Text>
      <DemoSwitcher />
      <Panel title="Shared demo state"><Text style={{ color: colors.ink }}>Active profile · {demo.userId}</Text><Text style={{ color: colors.ink }}>Crown · {demo.crownStatus === 'vacant' ? 'Vacant' : demo.crownHolder} ({demo.crownStatus})</Text><Text style={{ color: colors.ink }}>Live match · {demo.liveMatchStatus}</Text><Text style={{ color: colors.ink }}>Challenges · {activeChallenges} active/upcoming · {demo.challenges.length} total</Text><Text style={{ color: colors.ink }}>Circles · {demo.circles.length} · Notifications · {demo.notifications.length} · Messages · {demo.messages.length}</Text></Panel>
      <Panel title="Inspect entities"><ControlButton title={inspectOpen ? 'Hide state snapshot' : 'Show state snapshot'} secondary onPress={() => setInspectOpen(open => !open)} />{inspectOpen ? <Text selectable style={{ color: colors.ink, fontFamily: 'monospace', fontSize: fontSize(10), lineHeight: fontSize(14) }}>{JSON.stringify({ userId: demo.userId, challenges: demo.challenges, circles: demo.circles, messages: demo.messages, notifications: demo.notifications, rivalry: demo.rivalry, crownHolder: demo.crownHolder, crownStatus: demo.crownStatus, liveMatchStatus: demo.liveMatchStatus }, null, 2)}</Text> : null}</Panel>
      <Panel title="Seed and advance"><ControlButton title="Seed a sample post and challenge" onPress={demo.seedDemoActivity} /><ControlButton title="Advance the next challenge" secondary onPress={demo.advanceDemoActivity} /></Panel>
      <Panel title="Simulate another actor"><ControlButton title="Incoming message from a demo friend" onPress={demo.simulateIncomingMessage} /><View style={{ flexDirection: 'row', gap: dimension(8) }}><View style={{ flex: 1 }}><ControlButton title="Accept game invite" secondary onPress={() => demo.respondToChallenge(true)} /></View><View style={{ flex: 1 }}><ControlButton title="Decline invite" secondary onPress={() => demo.respondToChallenge(false)} /></View></View></Panel>
      <Panel title="Match and rivalry"><View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: dimension(7) }}>{(['Maya', 'Leo', 'Draw'] as const).map(winner => <ControlButton key={winner} title={`${winner} wins`} secondary onPress={() => demo.recordRivalryResult(winner)} />)}</View><Text style={{ color: colors.muted, fontSize: fontSize(12) }}>Current record · Maya {demo.rivalry.mayaWins} · Leo {demo.rivalry.leoWins} · Draws {demo.rivalry.draws}</Text></Panel>
      <Panel title="Crown states"><View style={{ flexDirection: 'row', gap: dimension(8) }}><View style={{ flex: 1 }}><ControlButton title="Maya wins final" onPress={() => demo.finishCrownFinal(true)} /></View><View style={{ flex: 1 }}><ControlButton title="Leo defends" secondary onPress={() => demo.finishCrownFinal(false)} /></View></View><ControlButton title="Simulate missed defense · vacate crown" secondary onPress={demo.vacateCrown} /></Panel>
      <Panel title="Live match"><Text style={{ color: colors.ink }}>Status · {demo.liveMatchStatus}</Text><ControlButton title="Advance live match status" onPress={demo.cycleLiveMatchStatus} /></Panel>
      <Panel title="Test journeys"><ControlButton title="Open scenario checklist" secondary onPress={() => router.push('/demo-scenarios')} /><ControlButton title="Open test coverage inventory" secondary onPress={() => router.push('/demo-coverage')} /><ControlButton title="Open moderation demo" secondary onPress={() => router.push('/admin-simulation')} /></Panel>
      <Panel title="Reset"><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(12), lineHeight: fontSize(18) }}>Reset restores the local sample data and returns the demo perspective to Maya.</Text><ControlButton title="Reset all demo data" onPress={demo.reset} /></Panel>
      <Text style={{ color: colors.muted, textAlign: 'center', fontSize: fontSize(11) }}>Demo actions produce local state changes and notifications where supported.</Text>
    </ScrollView>
  </View>;
}

type ModerationCase = { id: string; kind: string; summary: string; status: 'open' | 'resolved' | 'removed' };

export function AdminSimulationScreen() {
  const demo = useDemo();
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const [cases, setCases] = useState<ModerationCase[]>([
    { id: 'report-1', kind: 'Post report', summary: 'A community member reported an unkind reply.', status: 'open' },
    { id: 'report-2', kind: 'Live chat report', summary: 'A spectator flagged a message during a match.', status: 'open' },
    { id: 'report-3', kind: 'Competition dispute', summary: 'A player asked for a crown final result review.', status: 'open' },
  ]);
  const resolve = (id: string, status: 'resolved' | 'removed') => setCases(current => current.map(item => item.id === id ? { ...item, status } : item));
  return <View style={{ flex: 1, alignItems: 'center', backgroundColor: colors.background }}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(56), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', gap: dimension(12) }}><Pressable accessibilityRole="button" onPress={() => router.back()}><Text style={{ color: colors.ink, fontSize: dimension(24) }}>‹</Text></Pressable><Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(21) }}>Admin Simulation</Text></View>
    <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ padding: dimension(20), gap: dimension(13) }}>
      <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(13), lineHeight: fontSize(19) }}>Local-only mock moderation queue. Actions here demonstrate review states; they do not enforce platform moderation or change another screen’s content.</Text>
      <Panel title="Platform activity"><Text style={{ color: colors.ink }}>Open reports · {cases.filter(item => item.status === 'open').length}</Text><Text style={{ color: colors.ink }}>Resolved · {cases.filter(item => item.status !== 'open').length}</Text><Text style={{ color: colors.ink }}>Active demo user · {demo.userId}</Text></Panel>
      {cases.map(item => <Panel key={item.id} title={item.kind}><Text style={{ color: colors.muted }}>{item.summary}</Text><Text style={{ color: colors.ink, textTransform: 'uppercase', fontSize: fontSize(11) }}>Status · {item.status}</Text>{item.status === 'open' ? <View style={{ flexDirection: 'row', gap: dimension(8) }}><View style={{ flex: 1 }}><ControlButton title="Dismiss report" secondary onPress={() => resolve(item.id, 'resolved')} /></View><View style={{ flex: 1 }}><ControlButton title="Remove content" onPress={() => resolve(item.id, 'removed')} /></View></View> : null}</Panel>)}
      <ControlButton title="Reset mock report queue" secondary onPress={() => setCases([
        { id: 'report-1', kind: 'Post report', summary: 'A community member reported an unkind reply.', status: 'open' },
        { id: 'report-2', kind: 'Live chat report', summary: 'A spectator flagged a message during a match.', status: 'open' },
        { id: 'report-3', kind: 'Competition dispute', summary: 'A player asked for a crown final result review.', status: 'open' },
      ])} />
    </ScrollView>
  </View>;
}
