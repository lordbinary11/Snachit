import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { GameTopSpace } from '@/components/games/game-ui';
import { useResponsiveMetrics } from '@/utils/responsive';
import { fonts } from '@/constants/design';
import { useAppTheme } from '@/theme/theme-provider';
import { useDemo, type DemoUserId } from '@/state/demo-provider';

const users: Record<DemoUserId, { name: string; avatar: number }> = {
  maya: { name: 'Maya Chen', avatar: require('../../../assets/figma/home-profile-maya.png') },
  nina: { name: 'Nina Brooks', avatar: require('../../../assets/figma/home-profile-nina.png') },
  leo: { name: 'Leo Martins', avatar: require('../../../assets/figma/search-avatar-leo.png') },
};

function Action({ title, onPress, secondary = false }: { title: string; onPress: () => void; secondary?: boolean }) {
  const { dimension, fontSize } = useResponsiveMetrics(); const { colors } = useAppTheme();
  return <Pressable accessibilityRole="button" onPress={onPress} style={{ minHeight: dimension(48), paddingHorizontal: dimension(16), borderRadius: dimension(12), alignItems: 'center', justifyContent: 'center', backgroundColor: secondary ? colors.surface : colors.coral, borderWidth: secondary ? 1 : 0, borderColor: colors.divider }}><Text style={{ color: secondary ? colors.ink : colors.onAccent, fontFamily: fonts.semibold, fontSize: fontSize(14) }}>{title}</Text></Pressable>;
}

function Card({ children }: { children: React.ReactNode }) {
  const { dimension } = useResponsiveMetrics(); const { colors } = useAppTheme();
  return <View style={{ backgroundColor: colors.surface, borderRadius: dimension(16), padding: dimension(16), gap: dimension(10) }}>{children}</View>;
}

function Copy({ children, title = false }: { children: React.ReactNode; title?: boolean }) {
  const { fontSize } = useResponsiveMetrics(); const { colors } = useAppTheme();
  return <Text style={{ color: colors.ink, fontFamily: title ? 'serif' : fonts.regular, fontSize: fontSize(title ? 19 : 14), lineHeight: fontSize(title ? 25 : 20) }}>{children}</Text>;
}

function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  const { contentWidth, dimension } = useResponsiveMetrics(); const { colors } = useAppTheme();
  return <View style={{ flex: 1, alignItems: 'center', backgroundColor: colors.background }}><GameTopSpace /><View style={{ width: contentWidth, height: dimension(56), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', gap: dimension(14) }}><Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={() => router.canGoBack() ? router.back() : router.replace('/(main)/(tabs)/profile')}><Text style={{ color: colors.ink, fontSize: dimension(24) }}>‹</Text></Pressable><Copy title>{title}</Copy></View><ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ padding: dimension(20), paddingTop: dimension(10), paddingBottom: dimension(32), gap: dimension(14) }} keyboardShouldPersistTaps="handled">{children}</ScrollView></View>;
}

export function SnatchSelectionScreen() {
  const { requestStatus } = useDemo(); const owner = 'Nina Brooks';
  return <Shell title={`Snatch from ${owner}`}>
    <Copy>Choose an interaction that {owner.split(' ')[0]} has enabled.</Copy>
    <Card><Copy title>Personal Snatches</Copy><Copy>Owner-controlled requests. The owner can accept or decline.</Copy><Action title="Snatch My Heart" onPress={() => router.push('/snatch-request')} /><Action title="Snatch a Conversation" secondary onPress={() => router.push('/snatch-request?kind=conversation')} /></Card>
    <Card><Copy title>Competitive Crowns</Copy><Copy>The Pathfinder · Barricade crown</Copy><Action title="View crown details" secondary onPress={() => router.push('/crown-details')} /></Card>
    {requestStatus ? <Card><Copy title>Recent request</Copy><Copy>Maya → Nina · Snatch My Heart · {requestStatus}</Copy><Action title="Open request inbox" secondary onPress={() => router.push('/incoming-requests')} /></Card> : null}
  </Shell>;
}

export function OtherProfileScreen() {
  const { dimension } = useResponsiveMetrics(); const [following, setFollowing] = useState(false);
  return <Shell title="Nina Brooks"><Card><View style={{ alignItems: 'center', gap: dimension(10) }}><Image source={users.nina.avatar} style={{ width: dimension(82), height: dimension(82), borderRadius: dimension(41) }} /><Copy title>Nina Brooks</Copy><Copy>@ninabrooks · Chess enthusiast</Copy></View><Copy>Always up for a good game, a clever strategy, and meeting new friends across the board.</Copy><Action title={following ? 'Following' : 'Follow Nina'} secondary onPress={() => setFollowing(v => !v)} /><Action title="Message Nina" secondary onPress={() => router.push({ pathname: '/chat/[id]', params: { id: 'nina' } })} /><Action title="Snatch" onPress={() => router.push('/personal-snatches')} /><Action title="Challenge Nina to a game" secondary onPress={() => router.push({ pathname: '/challenge-setup', params: { game: 'Chess' } })} /></Card><Card><Copy title>Personal Snatches</Copy><Copy>Snatch My Heart · Snatch a Conversation</Copy></Card><Card><Copy title>The Pathfinder</Copy><Copy>Barricade · Competitive crown held by Nina Brooks</Copy><Action title="View crown details" secondary onPress={() => router.push('/crown-details')} /></Card></Shell>;
}

export function SnatchRequestScreen() {
  const [message, setMessage] = useState(''); const { dimension, fontSize } = useResponsiveMetrics(); const { colors } = useAppTheme(); const { submitRequest } = useDemo();
  return <Shell title="Write your request"><Card><Copy title>Snatch My Heart</Copy><Copy>Nina welcomes thoughtful requests. Tell her what you have in mind; she decides whether to accept.</Copy></Card><TextInput multiline value={message} onChangeText={setMessage} placeholder="Write a kind, specific request…" placeholderTextColor={colors.muted} style={{ minHeight: dimension(150), textAlignVertical: 'top', padding: dimension(14), borderRadius: dimension(12), backgroundColor: colors.field, color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(14) }} /><Copy>Personal snatches are optional and owner-controlled.</Copy><Action title="Send request" onPress={() => { if (message.trim().length < 8) { Alert.alert('Add a little more', 'Write at least a short sentence before sending.'); return; } submitRequest(message.trim()); router.replace('/snatch-request-sent'); }} /></Shell>;
}

export function RequestSubmittedScreen() {
  const { requestStatus } = useDemo();
  return <Shell title="Request status"><Card><Copy title>{requestStatus === 'accepted' ? 'Nina accepted' : requestStatus === 'declined' ? 'Request declined' : 'Request sent'}</Copy><Copy>{requestStatus === 'accepted' ? 'You can continue the conversation in Chats.' : requestStatus === 'declined' ? 'Nina chose not to accept this request. Thanks for respecting her choice.' : 'Your request is pending. Nina can accept or decline it at any time.'}</Copy></Card>{requestStatus === 'accepted' ? <Action title="Continue in Chats" onPress={() => router.push({ pathname: '/chat/[id]', params: { id: 'nina' } })} /> : <Action title="View request inbox (Nina demo)" onPress={() => { router.push('/incoming-requests'); }} />}</Shell>;
}

export function IncomingRequestsScreen() {
  const { requestStatus, requestMessage, respondToRequest, userId, setUserId } = useDemo();
  return <Shell title="Incoming requests">{userId !== 'nina' ? <Card><Copy title>Switch to Nina to review the request</Copy><Copy>Maya’s request is waiting in Nina’s inbox. The demo perspective controls who can respond.</Copy><Action title="Switch demo to Nina" onPress={() => setUserId('nina')} /></Card> : requestStatus ? <Card><View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}><Image source={users.maya.avatar} style={{ width: 42, height: 42, borderRadius: 21 }} /><Copy title>Maya Chen · Snatch My Heart</Copy></View><Copy>{requestMessage}</Copy><Copy>Status · {requestStatus}</Copy>{requestStatus === 'pending' ? <><Action title="Accept request" onPress={() => respondToRequest(true)} /><Action title="Decline request" secondary onPress={() => respondToRequest(false)} /></> : requestStatus === 'accepted' ? <Action title="Open conversation" onPress={() => router.push({ pathname: '/chat/[id]', params: { id: 'maya' } })} /> : <Copy>Nina declined the request. Maya can see the outcome in Activity.</Copy>}</Card> : <Card><Copy title>No incoming requests</Copy><Copy>Submit one from Maya’s demo profile, then switch to Nina to review it here.</Copy></Card>}<Action title="Back to profile" secondary onPress={() => router.replace('/(main)/(tabs)/profile')} /></Shell>;
}

export function DemoSwitcher() {
  const { dimension, fontSize } = useResponsiveMetrics(); const { colors } = useAppTheme(); const demo = useDemo(); const [expanded, setExpanded] = useState(false);
  return <View style={{ gap: dimension(8), padding: dimension(14), borderRadius: dimension(14), backgroundColor: colors.field }}><Pressable onPress={() => setExpanded(v => !v)} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(13) }}>Prototype perspective · {users[demo.userId].name}</Text><Text style={{ color: colors.coral, fontFamily: fonts.semibold, fontSize: fontSize(13) }}>{expanded ? 'Hide' : 'Switch'}</Text></Pressable>{expanded ? <><Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(12) }}>Switch users to preview both sides of requests. Demo data stays on this device until reset.</Text><View style={{ flexDirection: 'row', gap: 8 }}>{(['maya', 'nina', 'leo'] as const).map(id => <Pressable key={id} onPress={() => demo.setUserId(id)} style={{ flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: 9, backgroundColor: demo.userId === id ? colors.subtle : colors.surface }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(11) }}>{users[id].name.split(' ')[0]}</Text></Pressable>)}</View><Action title="Open incoming requests" secondary onPress={() => router.push('/incoming-requests')} /><Action title="Reset prototype data" secondary onPress={demo.reset} /></> : null}</View>;
}

export function CrownQualificationScreen() {
  const demo = useDemo();
  return <Shell title="The Weekly Mind Open"><Card><Copy title>Qualification comes first</Copy><Copy>Enter the 16-player Chess Open. Winning the qualifier earns a separate final against {demo.crownHolder}, the reigning holder. The Open alone never transfers the crown.</Copy><Copy>Monthly championship · Next cycle: January 24 · Defense status: on schedule</Copy></Card><Card><Copy title>{demo.hasJoinedOpen ? 'You’re registered' : 'Open qualification'}</Copy><Copy>{demo.hasJoinedOpen ? 'Your demo profile has entered the qualifier. Use the bracket to preview progress.' : 'Chess · Single elimination · 16 players · 8 spots remaining'}</Copy></Card><Action title={demo.hasJoinedOpen ? 'View qualification bracket' : 'Enter the Open'} onPress={() => { if (!demo.hasJoinedOpen) demo.joinOpen(); router.push('/tournament-bracket'); }} /><Action title="Continue to championship demo" secondary onPress={() => router.push('/crown-final')} /></Shell>;
}

export function CrownFinalScreen() {
  const { crownHolder, finishCrownFinal } = useDemo(); const [played, setPlayed] = useState(false);
  return <Shell title="Championship final"><Card><Copy title>The Weekly Mind · Chess</Copy><Copy>Qualification is complete. Maya Chen challenges {crownHolder}, the reigning holder, in a separate crown final.</Copy><Copy>Final result updates the holder, history, and social announcement in this local demo.</Copy></Card>{!played ? <><Action title="Simulate Maya wins · transfer crown" onPress={() => { finishCrownFinal(true); setPlayed(true); }} /><Action title="Simulate Leo defends · keep crown" secondary onPress={() => { finishCrownFinal(false); setPlayed(true); }} /></> : <Card><Copy title>{crownHolder === 'Maya Chen' ? 'Maya is the new holder' : 'Leo defended the crown'}</Copy><Copy>The holder shown across Arena, profile, and Feed now reflects this result.</Copy><Action title="View updated Arena" onPress={() => router.replace('/(main)/(tabs)/arena')} /><Action title="View profile" secondary onPress={() => router.replace('/(main)/(tabs)/profile')} /></Card>}</Shell>;
}

export function ChallengeInboxScreen() {
  const { challengeStatus, challengeGame, challengeRecipient, respondToChallenge, userId, setUserId } = useDemo();
  const recipientName = users[challengeRecipient].name;
  const sender = challengeRecipient === 'maya' ? 'Leo Martins' : 'Maya Chen';
  return <Shell title="Game challenge"><Card><Copy title>{sender} challenged {challengeRecipient === userId ? 'you' : recipientName}</Copy><Copy>{challengeGame} · Casual match · 5 + 0</Copy><Copy>Status · {challengeStatus}</Copy>{userId === challengeRecipient && challengeStatus === 'pending' ? <><Action title="Accept challenge" onPress={() => respondToChallenge(true)} /><Action title="Decline" secondary onPress={() => respondToChallenge(false)} /></> : userId !== challengeRecipient && challengeStatus === 'pending' ? <><Copy>Switch demo perspective to {recipientName} to respond.</Copy><Action title={`Switch to ${recipientName.split(' ')[0]}`} onPress={() => setUserId(challengeRecipient)} /></> : challengeStatus === 'accepted' ? <Action title="Open waiting room" onPress={() => router.push({ pathname: '/camera-setup', params: { mode: 'casual', game: challengeGame } })} /> : <Action title="Choose another game" secondary onPress={() => router.replace('/(main)/(tabs)/games')} />}</Card></Shell>;
}

export function ChallengeSentScreen() {
  const { challengeStatus, challengeGame, challengeRecipient, setUserId } = useDemo(); const recipient = users[challengeRecipient].name;
  return <Shell title="Challenge sent"><Card><Copy title>{challengeStatus === 'accepted' ? 'Challenge accepted' : challengeStatus === 'declined' ? 'Challenge declined' : `Waiting for ${recipient}`}</Copy><Copy>{challengeGame} · Casual · 5 + 0 · This friendly match is separate from crown qualification.</Copy></Card><Action title={`Switch to ${recipient.split(' ')[0]}’s inbox`} onPress={() => { setUserId(challengeRecipient); router.push('/challenge-inbox'); }} /><Action title="Back to Games" secondary onPress={() => router.replace('/(main)/(tabs)/games')} /></Shell>;
}

export function MySnatchesScreen() {
  const { personalSnatches, togglePersonalSnatch } = useDemo();
  return <Shell title="My Personal Snatches">{personalSnatches.length ? personalSnatches.map(item => <Card key={item.title}><Copy title>{item.title}</Copy><Copy>{item.description}</Copy><Action title="Edit" secondary onPress={() => router.push({ pathname: '/create-snatch', params: { edit: item.title } })} /><Action title={item.enabled ? 'Disable' : 'Enable'} secondary onPress={() => togglePersonalSnatch(item.title)} /></Card>) : <Card><Copy title>No personal snatches yet</Copy><Copy>Create an owner-controlled interaction and choose what requests you’re open to.</Copy></Card>}<Action title="Create a personal snatch" onPress={() => router.push('/create-snatch')} /></Shell>;
}

export function CreateSnatchScreen() {
  const params = useLocalSearchParams<{ edit?: string }>(); const originalTitle = params.edit; const current = useDemo().personalSnatches.find(item => item.title === originalTitle);
  const { dimension, fontSize } = useResponsiveMetrics(); const { colors } = useAppTheme(); const { createPersonalSnatch, updatePersonalSnatch } = useDemo(); const [title, setTitle] = useState(current?.title ?? ''); const [description, setDescription] = useState(current?.description ?? ''); const [rules, setRules] = useState('');
  return <Shell title={originalTitle ? 'Edit personal snatch' : 'Create personal snatch'}><Copy>Choose what people can ask you for. You always decide whether to accept.</Copy><TextInput value={title} onChangeText={setTitle} placeholder="Title · e.g. Snatch a Conversation" placeholderTextColor={colors.muted} style={{ padding: dimension(14), borderRadius: 12, backgroundColor: colors.field, color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(14) }} /><TextInput value={description} onChangeText={setDescription} placeholder="What does this mean to you?" placeholderTextColor={colors.muted} multiline style={{ minHeight: dimension(88), textAlignVertical: 'top', padding: dimension(14), borderRadius: 12, backgroundColor: colors.field, color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(14) }} /><TextInput value={rules} onChangeText={setRules} placeholder="Optional rules and boundaries" placeholderTextColor={colors.muted} multiline style={{ minHeight: dimension(90), textAlignVertical: 'top', padding: dimension(14), borderRadius: 12, backgroundColor: colors.field, color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(14) }} /><Action title={originalTitle ? 'Save changes' : 'Save personal snatch'} onPress={() => { if (title.trim().length < 3 || description.trim().length < 8) { Alert.alert('Complete the details', 'Add a title and a short description.'); return; } const combined = `${description.trim()}${rules.trim() ? ` Rules: ${rules.trim()}` : ''}`; if (originalTitle) updatePersonalSnatch(originalTitle, title.trim(), combined); else createPersonalSnatch(title.trim(), combined); router.replace('/my-snatches'); }} /></Shell>;
}

export function CommunityCrownScreen() {
  const { dimension, fontSize } = useResponsiveMetrics(); const { colors } = useAppTheme(); const { communityCrownTitle, communityCrownRules, communityHolder, communityJoined, createCommunityCrown, joinCommunityCrown, transferCommunityCrown } = useDemo(); const [title, setTitle] = useState(''); const [rules, setRules] = useState('');
  return <Shell title="Community Crowns"><Card><Copy title>{communityCrownTitle}</Copy><Copy>Community crown · Barricade · Held by {communityHolder}</Copy><Copy>Rules and verification: {communityCrownRules}</Copy><Action title={communityJoined ? 'Entry requested' : 'Request entry / challenge'} onPress={joinCommunityCrown} /><Action title="Simulate verified result · transfer holder" secondary onPress={transferCommunityCrown} /></Card><Card><Copy title>Create a community crown</Copy><TextInput value={title} onChangeText={setTitle} placeholder="Crown title" placeholderTextColor={colors.muted} style={{ padding: dimension(12), borderRadius: 10, backgroundColor: colors.field, color: colors.ink, fontSize: fontSize(14) }} /><TextInput value={rules} onChangeText={setRules} placeholder="Rules and result verification" placeholderTextColor={colors.muted} multiline style={{ minHeight: dimension(70), textAlignVertical: 'top', padding: dimension(12), borderRadius: 10, backgroundColor: colors.field, color: colors.ink, fontSize: fontSize(14) }} /><Action title="Create crown" onPress={() => { if (title.trim().length < 3 || rules.trim().length < 8) { Alert.alert('Add title and rules', 'Give the crown a title and short rules so challengers know how results are decided.'); return; } createCommunityCrown(title.trim(), rules.trim()); setTitle(''); setRules(''); }} /></Card></Shell>;
}

