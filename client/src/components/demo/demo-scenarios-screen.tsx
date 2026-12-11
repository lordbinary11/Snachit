import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router, type Href } from 'expo-router';

import { GameTopSpace } from '@/components/games/game-ui';
import { fonts } from '@/constants/design';
import { useAppTheme } from '@/theme/theme-provider';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useDemo } from '@/state/demo-provider';

const scenarios = [
  ['01', 'First-time user', 'Onboarding → account simulation → profile → interests → Feed.', '/(auth)/onboarding'],
  ['02', 'Publish social content', 'Create a post → publish → like → comment → edit → delete.', '/(main)/(tabs)/home'],
  ['03', 'Follow and discover', 'Search a user → open profile → follow → Friends feed → unfollow.', '/search'],
  ['04', 'Create social challenge', 'Configure → publish → invite → join → participate → complete → share.', '/create-social-challenge'],
  ['05', 'Voting challenge', 'Create voting activity → vote → close voting → view outcome.', '/social-challenges'],
  ['06', 'Repeat experience', 'Open completed challenge → repeat → edit details → publish new instance.', '/social-challenges'],
  ['07', 'Personal Snatch creation', 'Create → edit → pause → reactivate a Personal Snatch.', '/my-snatches'],
  ['08', 'Personal Snatch acceptance', 'Maya requests → Nina accepts → Maya views acceptance → chat.', '/incoming-requests'],
  ['09', 'Personal Snatch rejection', 'Maya requests → Nina declines → Maya sees the result.', '/incoming-requests'],
  ['10', 'Casual game', 'Select Chess → challenge Leo → accept → ready → play → result.', '/(main)/(tabs)/games'],
  ['11', 'Rivalry', 'Record match result → inspect rivalry → start a rematch.', '/(main)/(tabs)/profile'],
  ['12', 'Crown qualification', 'Register → preliminary qualification → bracket → challenger.', '/crown-qualification'],
  ['13', 'Crown victory', 'Camera setup → final → Maya wins → holder and Feed reflect transfer.', '/crown-final'],
  ['14', 'Crown defense', 'Leo wins final → defense recorded → Leo remains holder.', '/crown-final'],
  ['15', 'Crown vacancy', 'Simulate missed defense → authorized review → crown vacant.', '/demo-controls'],
  ['16', 'Watch live match', 'Open live viewer → focus board → chat/reaction → result.', '/arena-live-match'],
  ['17', 'Chat challenge', 'Send challenge → switch user → accept → play → result in chat.', '/(main)/(tabs)/chats'],
  ['18', 'Circle creation', 'Create Circle → invite members → inspect membership.', '/my-circles'],
  ['19', 'Circle activity', 'Create Circle challenge → join → complete → history → repeat.', '/my-circles'],
  ['20', 'Share experience', 'Share activity → copy or share link → open destination.', '/social-challenges'],
  ['21', 'Notifications', 'Perform an action → open notification → navigate to its state.', '/notifications'],
  ['22', 'Privacy', 'Create private challenge → check access as invited and unauthorized users.', '/settings'],
  ['23', 'Blocking', 'Block a user → verify actions are restricted → unblock.', '/settings'],
  ['24', 'Moderation', 'Report content → review as demo admin → resolve → inspect outcome.', '/admin-simulation'],
  ['25', 'Demo persistence', 'Change data → refresh → verify persistence → reset to sample state.', '/demo-controls'],
] as const;

type ReviewState = 'not started' | 'in progress' | 'reviewed' | 'issue observed';

export function DemoScenariosScreen() {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const demo = useDemo();
  const [states, setStates] = useState<Record<string, ReviewState>>({});
  const setStatus = (id: string, state: ReviewState) => setStates(current => ({ ...current, [id]: state }));
  return <View style={{ flex: 1, alignItems: 'center', backgroundColor: colors.background }}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(56), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', gap: dimension(12) }}><Pressable accessibilityRole="button" onPress={() => router.back()}><Text style={{ color: colors.ink, fontSize: dimension(24) }}>‹</Text></Pressable><Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(21) }}>Demo Scenarios</Text></View>
    <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ padding: dimension(20), gap: dimension(12), paddingBottom: dimension(32) }}>
      <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(13), lineHeight: fontSize(19) }}>Use these as manual test scripts. “Reviewed” records your review in this screen only; it does not assert that every step passed.</Text>
      <View style={{ flexDirection: 'row', gap: dimension(8) }}><Pressable onPress={demo.reset} style={{ flex: 1, minHeight: dimension(42), borderRadius: dimension(10), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.subtle }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(12) }}>Reset demo data</Text></Pressable><Pressable onPress={() => router.push('/demo-controls')} style={{ flex: 1, minHeight: dimension(42), borderRadius: dimension(10), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(12) }}>Demo controls</Text></Pressable></View>
      {scenarios.map(([id, title, steps, path]) => {
        const status = states[id] ?? 'not started';
        return <View key={id} style={{ padding: dimension(14), borderRadius: dimension(14), backgroundColor: colors.surface, gap: dimension(8) }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: dimension(8) }}><Text style={{ flex: 1, color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(14) }}>{id} · {title}</Text><Text style={{ color: status === 'reviewed' ? '#24855A' : status === 'issue observed' ? colors.coral : colors.muted, fontSize: fontSize(10), textTransform: 'uppercase' }}>{status}</Text></View>
          <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(12), lineHeight: fontSize(17) }}>Steps · {steps}</Text>
          <Text style={{ color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(11) }}>Expected · Each step should update its related screen and shared demo state.</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: dimension(7) }}>
            <Pressable onPress={() => { setStatus(id, 'in progress'); router.push(path as Href); }} style={{ minHeight: dimension(38), paddingHorizontal: dimension(12), borderRadius: dimension(9), justifyContent: 'center', backgroundColor: colors.coral }}><Text style={{ color: '#FFFFFF', fontFamily: fonts.semibold, fontSize: fontSize(11) }}>Start scenario</Text></Pressable>
            <Pressable onPress={() => setStatus(id, 'reviewed')} style={{ minHeight: dimension(38), paddingHorizontal: dimension(12), borderRadius: dimension(9), justifyContent: 'center', backgroundColor: colors.field }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(11) }}>Mark reviewed</Text></Pressable>
            <Pressable onPress={() => setStatus(id, 'issue observed')} style={{ minHeight: dimension(38), paddingHorizontal: dimension(12), borderRadius: dimension(9), justifyContent: 'center', backgroundColor: colors.field }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(11) }}>Record issue</Text></Pressable>
            <Pressable onPress={() => { demo.reset(); setStatus(id, 'not started'); }} style={{ minHeight: dimension(38), paddingHorizontal: dimension(12), borderRadius: dimension(9), justifyContent: 'center', backgroundColor: colors.field }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(11) }}>Reset</Text></Pressable>
          </View>
        </View>;
      })}
    </ScrollView>
  </View>;
}
