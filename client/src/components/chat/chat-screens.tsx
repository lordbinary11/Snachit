import { useEffect, useMemo, useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';

import { HomeIndicator } from '@/components/auth/status-bar';
import { GameTopSpace } from '@/components/games/game-ui';
import { colors, fonts, fontSizes } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useKeyboardVisible } from '@/utils/use-keyboard-visible';
import { useAppTheme } from '@/theme/theme-provider';

import BackArrow from '../../../assets/figma/games-challenge-arrow-left.svg';
import HeartIcon from '../../../assets/figma/home-feed-heart.svg';
import SendIcon from '../../../assets/figma/home-feed-send-accent.svg';
import GamepadIcon from '../../../assets/figma/home-gamepad-2.svg';
import { useDemo, type DemoUserId } from '@/state/demo-provider';
import { useAuth } from '@/state/auth-provider';
import { RivalryCard } from '@/components/experiences/experience-screens';

const nina = require('../../../assets/figma/home-profile-nina.png');
const maya = require('../../../assets/figma/home-profile-maya.png');
const leo = require('../../../assets/figma/search-avatar-leo.png');
const amir = require('../../../assets/figma/notifications-avatar-amir.png');
const sofia = require('../../../assets/figma/home-profile-sofia.png');
const gameNight = require('../../../assets/figma/home-feed-photo-game-night.png');
const cafeChess = require('../../../assets/figma/home-feed-photo-cafe.png');

const people = [
  { id: 'nina', name: 'Nina Brooks', handle: '@ninabrooks', avatar: nina, status: 'online', message: 'That queen is looking dangerous 👀', time: 'Now', unread: 2 },
  { id: 'maya', name: 'Maya Chen', handle: '@mayaplays', avatar: maya, status: 'online', message: 'Game invite · Chess 5 + 0', time: '12m', unread: 1 },
  { id: 'leo', name: 'Leo Martins', handle: '@leomartins', avatar: leo, status: 'away', message: 'You played a great game!', time: '1h', unread: 0 },
  { id: 'amir', name: 'Amir Patel', handle: '@amirpatel', avatar: amir, status: 'offline', message: 'f7. That’s all I’m saying.', time: '2h', unread: 0 },
  { id: 'sofia', name: 'Sofia Reyes', handle: '@sofia.r', avatar: sofia, status: 'offline', message: 'Thanks for the match!', time: 'Yesterday', unread: 0 },
];

function Avatar({ source, size = 44, online = false }: { source: number; size?: number; online?: boolean }) {
  const { dimension } = useResponsiveMetrics();
  const px = dimension(size);
  return <View style={{ width: px, height: px }}>
    <Image source={source} style={{ width: px, height: px, borderRadius: px / 2 }} />
    {online ? <View style={{ position: 'absolute', right: 0, bottom: 0, width: dimension(11), height: dimension(11), borderRadius: dimension(6), backgroundColor: '#36B37E', borderWidth: dimension(2), borderColor: '#FFFFFF' }} /> : null}
  </View>;
}

function AppIcon({ name, color = colors.ink, size = 20 }: { name: 'compose' | 'search' | 'phone' | 'info' | 'more' | 'plus'; color?: string; size?: number }) {
  const { dimension } = useResponsiveMetrics();
  const px = dimension(size);
  return <Svg width={px} height={px} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {name === 'compose' ? <><Path d="M12 20h9"/><Path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></> : null}
    {name === 'search' ? <><Circle cx="10.8" cy="10.8" r="6.8"/><Path d="m16 16 4.5 4.5"/></> : null}
    {name === 'phone' ? <Path d="M21 16.3v3a2 2 0 0 1-2.2 2A19.7 19.7 0 0 1 10.2 18a19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 1.9 3.2 2 2 0 0 1 3.9 1h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.8 9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 .9 2.4Z"/> : null}
    {name === 'info' ? <><Circle cx="12" cy="12" r="9"/><Path d="M12 11v5M12 8h.01"/></> : null}
    {name === 'more' ? <><Circle cx="5" cy="12" r="1"/><Circle cx="12" cy="12" r="1"/><Circle cx="19" cy="12" r="1"/></> : null}
    {name === 'plus' ? <><Path d="M12 5v14M5 12h14"/></> : null}
  </Svg>;
}

function SectionHeading({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  const { fontSize } = useResponsiveMetrics();
  return <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><Text style={{ color: colors.ink, fontFamily: 'serif', fontWeight: '700', fontSize: fontSize(fontSizes.sectionTitle) }}>{title}</Text>{action ? <Pressable onPress={onPress}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.label) }}>{action}</Text></Pressable> : null}</View>;
}

function openConversation(id: string) {
  router.push({ pathname: '/chat/[id]', params: { id } });
}

export function ChatListScreen() {
  const { colors: palette } = useAppTheme();
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const demo = useDemo();
  const [query, setQuery] = useState('');
  const [unreadOnly, setUnreadOnly] = useState(false);
  const filtered = useMemo(() => people.map(person => {
    const thread = demo.messages.filter(message => (message.senderId === person.id && message.recipientId === demo.userId) || (message.senderId === demo.userId && message.recipientId === person.id));
    const latest = thread[thread.length - 1];
    return latest ? { ...person, message: latest.text, time: latest.time, unread: latest.recipientId === demo.userId && !latest.read ? 1 : 0 } : person;
  }).filter(person => person.name.toLowerCase().includes(query.toLowerCase()) && (!unreadOnly || person.unread > 0)), [query, unreadOnly, demo.messages, demo.userId]);
  return <View style={[styles.screen, { backgroundColor: palette.background }]}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(56), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <Text style={{ color: colors.ink, fontFamily: 'serif', fontStyle: 'italic', fontSize: fontSize(28) }}>Chats</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(18) }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Search chats"><AppIcon name="search" /></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Start a new chat"><AppIcon name="compose" /></Pressable>
      </View>
    </View>
    <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(8), paddingBottom: dimension(24), gap: dimension(19) }} showsVerticalScrollIndicator={false}>
      <View style={{ height: dimension(46), flexDirection: 'row', alignItems: 'center', gap: dimension(9), backgroundColor: palette.field, borderRadius: dimension(13), paddingHorizontal: dimension(13) }}><AppIcon name="search" color="#747985" size={18} /><TextInput value={query} onChangeText={setQuery} placeholder="Search conversations" placeholderTextColor="#747985" style={{ flex: 1, paddingVertical: 0, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.bodySmall), color: colors.ink }} /></View>
      <View style={{ gap: dimension(12) }}>
        <SectionHeading title="Active now" action="See all" />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>{people.filter(p => p.status === 'online').map(person => <Pressable key={person.id} onPress={() => openConversation(person.id)} style={{ alignItems: 'center', gap: dimension(6), width: dimension(76) }}><Avatar source={person.avatar} size={56} online /><Text numberOfLines={1} style={{ color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>{person.name.split(' ')[0]}</Text></Pressable>)}</View>
      </View>
      <View style={{ gap: dimension(8) }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><SectionHeading title="Messages" /><Pressable onPress={() => setUnreadOnly(v => !v)} style={{ paddingHorizontal: dimension(12), paddingVertical: dimension(7), borderRadius: dimension(16), backgroundColor: unreadOnly ? palette.subtle : palette.field }}><Text style={{ color: unreadOnly ? colors.coral : '#747985', fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.label) }}>Unread</Text></Pressable></View>
        {filtered.map((person, index) => <Pressable key={person.id} accessibilityRole="button" onPress={() => openConversation(person.id)} style={{ minHeight: dimension(78), flexDirection: 'row', alignItems: 'center', gap: dimension(12), borderBottomWidth: index === filtered.length - 1 ? 0 : StyleSheet.hairlineWidth, borderBottomColor: palette.divider, paddingVertical: dimension(9) }}>
          <Avatar source={person.avatar} size={54} online={person.status === 'online'} />
          <View style={{ flex: 1, minWidth: 0, gap: dimension(5) }}><View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: dimension(8) }}><Text numberOfLines={1} style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall), flex: 1 }}>{person.name}</Text><Text style={{ color: person.unread ? colors.coral : '#9297A0', fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>{person.time}</Text></View><View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: dimension(8) }}><Text numberOfLines={1} style={{ color: person.unread ? colors.ink : '#747985', fontFamily: person.unread ? fonts.semibold : fonts.regular, fontSize: fontSize(fontSizes.caption), flex: 1 }}>{person.message}</Text>{person.unread ? <View style={{ minWidth: dimension(20), height: dimension(20), borderRadius: dimension(10), paddingHorizontal: dimension(5), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.coral }}><Text style={{ color: '#FFFFFF', fontFamily: fonts.bold, fontSize: fontSize(10) }}>{person.unread}</Text></View> : null}</View></View>
        </Pressable>)}
        {filtered.length === 0 ? <Text style={{ textAlign: 'center', color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.body), paddingVertical: dimension(28) }}>No conversations found.</Text> : null}
      </View>
    </ScrollView>
  </View>;
}

type Message = { id: number | string; text: string; sent: boolean; time?: string };

export function ChatConversationScreen() {
  const { id = 'nina' } = useLocalSearchParams<{ id: string }>();
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const recipient = people.find(person => person.id === id) ?? people[0];
  const demo = useDemo();
  const [draft, setDraft] = useState('');
  const keyboardVisible = useKeyboardVisible();
  const { colors: palette } = useAppTheme();
  const { markMessagesRead, sendMessage: sendSharedMessage } = demo;
  const [localMessages, setLocalMessages] = useState<Message[]>([
    { id: 1, text: 'Hey! Are you free for a quick game tonight?', sent: false, time: '9:32' },
    { id: 2, text: 'Absolutely. What did you have in mind?', sent: true, time: '9:34' },
    { id: 3, text: 'I’ve sent you a chess challenge!', sent: false, time: '9:35' },
    { id: 4, text: 'Let’s do it! ♟', sent: true, time: '9:36' },
  ]);
  const sharedMessages: Message[] = demo.messages.filter(message => (message.senderId === demo.userId && message.recipientId === id) || (message.senderId === id && message.recipientId === demo.userId)).map(message => ({ id: message.id, text: message.text, sent: message.senderId === demo.userId, time: message.time }));
  const messages = [...localMessages, ...sharedMessages];
  useEffect(() => {
    if (id === 'maya' || id === 'nina' || id === 'leo') markMessagesRead(id as DemoUserId);
  }, [markMessagesRead, id]);
  const sendMessage = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    if (id === 'maya' || id === 'nina' || id === 'leo') sendSharedMessage(id as DemoUserId, trimmed);
    else setLocalMessages(current => [...current, { id: Date.now(), text: trimmed, sent: true, time: 'Now' }]);
    setDraft('');
  };
  return <View style={[styles.screen, { backgroundColor: palette.background }]}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(58), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center' }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Back to chats" hitSlop={8} onPress={() => router.dismissTo('/(main)/(tabs)/chats')}><BackArrow color={palette.ink} /></Pressable>
      <Pressable onPress={() => router.push('/(main)/(tabs)/profile')} style={{ marginLeft: dimension(10) }}><Avatar source={recipient.avatar} size={38} online={recipient.status === 'online'} /></Pressable>
      <Pressable onPress={() => router.push('/(main)/(tabs)/profile')} style={{ marginLeft: dimension(10), flex: 1, minWidth: 0 }}><Text numberOfLines={1} style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>{recipient.name}</Text><Text style={{ color: recipient.status === 'online' ? '#36B37E' : '#747985', fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>{recipient.status === 'online' ? 'Active now' : 'View profile'}</Text></Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Call" hitSlop={8} style={{ padding: dimension(5) }}><AppIcon name="phone" /></Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Conversation info" hitSlop={8} style={{ padding: dimension(5), marginLeft: dimension(10) }}><AppIcon name="info" /></Pressable>
    </View>
    <KeyboardAvoidingView style={{ width: contentWidth, flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(12), paddingBottom: dimension(18), gap: dimension(18) }} keyboardShouldPersistTaps="handled" keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'} showsVerticalScrollIndicator={false}>
      <Text style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label), textAlign: 'center' }}>You’re connected on Snachit · Say hello!</Text>
      {messages.slice(0, 3).map(message => <View key={message.id} style={{ width: '100%', flexDirection: 'row', justifyContent: message.sent ? 'flex-end' : 'flex-start' }}><View style={{ maxWidth: '80%', backgroundColor: message.sent ? palette.subtle : palette.surface, borderRadius: dimension(16), borderBottomRightRadius: message.sent ? dimension(5) : dimension(16), borderBottomLeftRadius: message.sent ? dimension(16) : dimension(5), paddingHorizontal: dimension(14), paddingVertical: dimension(12) }}><Text style={{ color: palette.ink, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.bodySmall), lineHeight: fontSize(fontSizes.bodyLarge) }}>{message.text}</Text><Text style={{ marginTop: dimension(5), color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(10), textAlign: message.sent ? 'right' : 'left' }}>{message.time}</Text></View></View>)}
      <View style={{ width: '88%', alignSelf: 'flex-start', backgroundColor: palette.surface, borderRadius: dimension(16), overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: '#DDDCD5' }}>
        <View style={{ height: dimension(8), flexDirection: 'row' }}>{Array.from({ length: 40 }, (_, i) => <View key={i} style={{ flex: 1, backgroundColor: i % 2 ? '#FFFEFA' : colors.coral }} />)}</View>
        <View style={{ padding: dimension(15), gap: dimension(12) }}>
          <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: dimension(6), backgroundColor: '#F2E4E5', paddingHorizontal: dimension(8), paddingVertical: dimension(5), borderRadius: dimension(5) }}><GamepadIcon width={dimension(17)} height={dimension(17)} /><Text style={{ color: colors.coral, fontFamily: fonts.bold, fontSize: fontSize(fontSizes.label) }}>GAME INVITATION</Text></View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(10) }}><Avatar source={recipient.avatar} size={38} /><View style={{ flex: 1, gap: dimension(3) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>{recipient.name} invited you</Text><Text style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>Chess · Casual · 5 + 0</Text></View></View>
          <Text style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption), lineHeight: fontSize(fontSizes.body) }}>Ready to play a friendly match? Make your next move.</Text>
          <Pressable onPress={() => router.push('/challenge-setup')} style={{ height: dimension(46), borderRadius: dimension(10), backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#FFFFFF', fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Accept invitation</Text></Pressable>
          <Text style={{ color: '#9297A0', fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label), textAlign: 'center' }}>2 players · 5 minutes</Text>
        </View>
      </View>
      {messages.slice(3).map(message => <View key={message.id} style={{ width: '100%', flexDirection: 'row', justifyContent: 'flex-end' }}><View style={{ maxWidth: '80%', backgroundColor: palette.subtle, borderRadius: dimension(16), borderBottomRightRadius: dimension(5), paddingHorizontal: dimension(14), paddingVertical: dimension(12) }}><Text style={{ color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.bodySmall), lineHeight: fontSize(fontSizes.bodyLarge) }}>{message.text}</Text><Text style={{ marginTop: dimension(5), color: '#9297A0', fontFamily: fonts.regular, fontSize: fontSize(10), textAlign: 'right' }}>{message.time}</Text></View></View>)}
      <Text style={{ color: '#9297A0', fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label), textAlign: 'right' }}>Seen</Text>
    </ScrollView>
    <View style={{ width: contentWidth, paddingHorizontal: dimension(20), paddingTop: dimension(8), paddingBottom: dimension(6), flexDirection: 'row', alignItems: 'flex-end', gap: dimension(8), backgroundColor: palette.background }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Add attachment" style={{ width: dimension(28), height: dimension(28), borderRadius: dimension(14), backgroundColor: palette.subtle, alignItems: 'center', justifyContent: 'center', marginBottom: dimension(9) }}><AppIcon name="plus" color={colors.coral} size={18} /></Pressable>
      <View style={{ flex: 1, minHeight: dimension(46), maxHeight: dimension(126), borderRadius: dimension(12), backgroundColor: palette.field, flexDirection: 'row', alignItems: 'center', paddingHorizontal: dimension(13), paddingVertical: dimension(7) }}><TextInput value={draft} onChangeText={setDraft} onSubmitEditing={sendMessage} blurOnSubmit returnKeyType="send" multiline placeholder="Message Nina…" placeholderTextColor="#747985" style={{ flex: 1, minHeight: dimension(30), maxHeight: dimension(112), paddingVertical: 0, color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.bodySmall), textAlignVertical: 'center' }} /></View>
      <Pressable accessibilityRole="button" accessibilityLabel="Send message" onPress={sendMessage} style={{ marginBottom: dimension(10) }}><SendIcon width={dimension(20)} height={dimension(20)} /></Pressable>
    </View>
    {!keyboardVisible ? <HomeIndicator /> : null}
    </KeyboardAvoidingView>
  </View>;
}

export function ProfileScreen() {
  const { colors: palette } = useAppTheme();
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const [activeTab, setActiveTab] = useState('Posts');
  const demo = useDemo();
  const { user } = useAuth();
  const profileUsers = {
    maya: { name: 'Maya Chen', handle: '@mayaplays', avatar: maya, friendId: 'nina' as const, about: 'Always up for a good game, a clever strategy, and meeting new friends across the board.', followers: '1,204', following: '386', wins: '18', rating: '1,786', winRate: '62%' },
    nina: { name: 'Nina Brooks', handle: '@ninabrooks', avatar: nina, friendId: 'maya' as const, about: 'Finding good company, new games, and the next clever move.', followers: '986', following: '412', wins: '24', rating: '1,640', winRate: '68%' },
    leo: { name: 'Leo Martins', handle: '@leomartins', avatar: leo, friendId: 'maya' as const, about: 'Chess, coffee, and friendly games. Always happy to talk through a tricky position.', followers: '823', following: '290', wins: '32', rating: '1,824', winRate: '71%' },
  };
  const currentUser = { ...profileUsers[demo.userId], name: user?.displayName ?? profileUsers[demo.userId].name, handle: `@${user?.username ?? profileUsers[demo.userId].handle.replace(/^@/, '')}`, about: user ? user.bio ?? '' : profileUsers[demo.userId].about };
  const friend = profileUsers[currentUser.friendId];
  const shareProfile = () => { void Share.share({ message: `Find ${currentUser.name} on Snachit — ${currentUser.handle}` }); };
  return <View style={[styles.screen, { backgroundColor: palette.background }]}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(58), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Pressable accessibilityRole="button" accessibilityLabel="Back" hitSlop={8} onPress={() => router.canGoBack() ? router.back() : undefined}><BackArrow color={palette.ink} /></Pressable><Text style={{ color: palette.ink, fontFamily: 'serif', fontSize: fontSize(fontSizes.title) }}>My Profile</Text><Pressable accessibilityRole="button" accessibilityLabel="User settings" hitSlop={8} onPress={() => router.push('/settings')}><AppIcon name="more" /></Pressable></View>
    <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(14), paddingBottom: dimension(28), gap: dimension(20) }} showsVerticalScrollIndicator={false}>
      <View style={{ gap: dimension(14) }}>
        <View style={{ height: dimension(110), width: '100%', overflow: 'hidden', borderRadius: dimension(14), backgroundColor: '#CADDE2' }}><Image source={gameNight} resizeMode="cover" style={{ width: '100%', height: '100%' }} /><View style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(34,45,64,0.12)' }} /></View>
        <View style={{ height: dimension(74), flexDirection: 'row', alignItems: 'center', gap: dimension(14) }}>{user?.avatarUrl ? <Image source={{ uri: user.avatarUrl }} style={{ width: dimension(74), height: dimension(74), borderRadius: dimension(37) }} /> : <Avatar source={currentUser.avatar} size={74} />}<View style={{ flex: 1, gap: dimension(5) }}><Text style={{ color: colors.ink, fontFamily: 'serif', fontWeight: '700', fontSize: fontSize(fontSizes.title) }}>{currentUser.name}</Text><Text style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption) }}>{currentUser.handle} · Chess enthusiast</Text></View></View>
      </View>
      {currentUser.about ? <Text style={{ color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.bodySmall), lineHeight: fontSize(fontSizes.bodyLarge) }}>{currentUser.about}</Text> : null}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(20) }}><Text style={{ color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption) }}><Text style={{ fontFamily: fonts.semibold }}>{currentUser.followers}</Text> followers</Text><Text style={{ color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption) }}><Text style={{ fontFamily: fonts.semibold }}>{currentUser.following}</Text> following</Text></View>
      <Pressable onPress={shareProfile} style={{ height: dimension(48), backgroundColor: palette.surface, borderWidth: 1, borderColor: palette.divider, borderRadius: dimension(10), alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Share my profile</Text></Pressable>
      <Pressable onPress={() => router.push('/edit-profile')} style={{ height: dimension(46), borderRadius: dimension(10), borderWidth: 1, borderColor: palette.divider, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Edit profile</Text></Pressable>
      <Pressable onPress={() => router.push('/my-activity')} style={{ backgroundColor: palette.surface, borderRadius: dimension(14), padding: dimension(14) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>My Activity · invitations and experiences</Text></Pressable>
      <Pressable onPress={() => router.push('/my-circles')} style={{ backgroundColor: palette.surface, borderRadius: dimension(14), padding: dimension(14) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>My Circles · shared activities</Text></Pressable>
      <Pressable onPress={() => router.push('/my-snatches')} style={{ backgroundColor: palette.surface, borderRadius: dimension(14), padding: dimension(14) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>My Personal Snatches · manage / create</Text></Pressable>
      {demo.personalSnatches.some(item => item.enabled) ? <View style={{ padding: dimension(14), borderRadius: dimension(14), backgroundColor: palette.surface, gap: dimension(7) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Available on your profile</Text>{demo.personalSnatches.filter(item => item.enabled).map(item => <Text key={item.title} style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption) }}>{item.title}</Text>)}</View> : null}
      <Pressable onPress={() => router.push('/my-activity')} style={{ backgroundColor: palette.subtle, borderRadius: dimension(14), padding: dimension(14) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Snatch requests and activity · {demo.requestStatus ?? 'none'}</Text></Pressable>
      <View style={{ backgroundColor: palette.surface, borderRadius: dimension(18), padding: dimension(16), flexDirection: 'row' }}>{[[currentUser.wins, 'WINS'], [currentUser.rating, 'RATING'], [currentUser.winRate, 'WIN RATE']].map(([value, label]) => <View key={label} style={{ flex: 1, alignItems: 'center', gap: dimension(4) }}><Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(28), lineHeight: fontSize(36) }}>{value}</Text><Text style={{ color: palette.muted, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.label) }}>{label}</Text></View>)}</View>
      <Pressable onPress={() => openConversation(currentUser.friendId)} style={{ backgroundColor: palette.surface, borderRadius: dimension(16), padding: dimension(16), flexDirection: 'row', alignItems: 'center', gap: dimension(12) }}><View style={{ width: dimension(40), height: dimension(40), borderRadius: dimension(20), backgroundColor: palette.subtle, alignItems: 'center', justifyContent: 'center' }}><HeartIcon width={dimension(24)} height={dimension(24)} /></View><View style={{ flex: 1, gap: dimension(3) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Challenge {friend.name.split(' ')[0]}</Text><Text style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>Make the first move with a friendly challenge.</Text></View><Text style={{ color: palette.muted, fontSize: fontSize(20) }}>›</Text></Pressable>
      <View style={{ flexDirection: 'row', backgroundColor: palette.field, borderRadius: dimension(12), padding: dimension(4) }}>{['Posts', 'Games', 'Crowns'].map(tab => <Pressable key={tab} onPress={() => setActiveTab(tab)} style={{ flex: 1, height: dimension(38), alignItems: 'center', justifyContent: 'center', borderRadius: dimension(9), backgroundColor: activeTab === tab ? palette.surface : 'transparent' }}><Text style={{ color: activeTab === tab ? colors.coral : palette.muted, fontFamily: activeTab === tab ? fonts.semibold : fonts.regular, fontSize: fontSize(fontSizes.caption) }}>{tab}</Text></Pressable>)}</View>
      {activeTab === 'Posts' ? <View style={{ borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#DDDCD5', paddingVertical: dimension(16), gap: dimension(12) }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(9) }}><Avatar source={currentUser.avatar} size={38} /><View style={{ flex: 1 }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>{currentUser.name}</Text><Text style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>Yesterday · Chess</Text></View><AppIcon name="more" color="#747985" size={18} /></View>
        <Text style={{ color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.bodySmall), lineHeight: fontSize(fontSizes.bodyLarge) }}>A quiet afternoon, a good cup of coffee, and one more game. ☕♟</Text>
        <Image source={cafeChess} resizeMode="cover" style={{ width: '100%', height: dimension(170), borderRadius: dimension(12) }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: dimension(14) }}><HeartIcon width={dimension(21)} height={dimension(21)} /><Text style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>24 likes</Text><Text style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>8 comments</Text></View>
      </View> : activeTab === 'Games' ? <View style={{ gap: dimension(12) }}><View style={{ backgroundColor: palette.surface, borderRadius: dimension(16), padding: dimension(16), gap: dimension(11) }}><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Recent games</Text><Text style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption) }}>{currentUser.name} played {friend.name} · Chess · 5 + 0</Text><Text style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption) }}>{currentUser.name} drew with {demo.userId === 'maya' ? 'Leo Martins' : 'Nina Brooks'} · Chess · 10 + 0</Text></View><RivalryCard /></View> : <View style={{ backgroundColor: palette.surface, borderRadius: dimension(16), padding: dimension(16), flexDirection: 'row', alignItems: 'center', gap: dimension(12) }}><View style={{ width: dimension(42), height: dimension(42), borderRadius: dimension(12), backgroundColor: '#F6E9BD', alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: colors.ink, fontSize: fontSize(23) }}>♛</Text></View><View><Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>{currentUser.name === demo.crownHolder ? 'The Weekly Mind' : currentUser.name === 'Nina Brooks' ? 'The Pathfinder' : 'No active crowns'}</Text><Text style={{ color: palette.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.label) }}>{currentUser.name === demo.crownHolder ? 'Chess · Reigning holder' : currentUser.name === 'Nina Brooks' ? 'Barricade · Reigning holder' : 'Enter an Open to qualify for a crown'}</Text></View></View>}
    </ScrollView>
  </View>;
}

const styles = StyleSheet.create({ screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' } });
