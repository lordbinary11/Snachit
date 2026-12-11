import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { router, type Href } from 'expo-router';

import BellIcon from '../../../assets/figma/notifications-bell.svg';
import CrownIcon from '../../../assets/figma/notifications-crown.svg';
import UnreadIcon from '../../../assets/figma/notifications-unread.svg';
import { PageHeader } from '@/components/main/page-header';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';
import { useDemo } from '@/state/demo-provider';

type EntryProps = { avatar: number; message: string; time: string; unread?: boolean; allRead: boolean };

function NotificationEntry({ avatar, message, time, unread = false, allRead }: EntryProps) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.entry, { gap: dimension(10) }]}>
      <Image source={avatar} resizeMode="cover" style={{ width: dimension(40), height: dimension(40), borderRadius: dimension(20) }} />
      <View style={[styles.entryCopy, { gap: dimension(5) }]}>
        <Text style={[styles.message, { fontSize: fontSize(13), lineHeight: fontSize(19.5), color: colors.ink }]}>{message}</Text>
        <Text style={[styles.time, { fontSize: fontSize(10), lineHeight: fontSize(15), color: colors.muted }]}>{time}</Text>
      </View>
      {unread && !allRead ? <UnreadIcon /> : null}
    </View>
  );
}

function StatusRibbon({ children, crown = false }: { children: string; crown?: boolean }) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.ribbon, { paddingHorizontal: dimension(8), paddingVertical: dimension(6), borderRadius: dimension(4), gap: dimension(5), backgroundColor: crown ? '#F6E9BD' : '#E6F2EE' }]}>
      {crown ? <CrownIcon /> : null}
      <Text style={[styles.ribbonText, { fontSize: fontSize(9), color: crown ? colors.ink : colors.coral }]}>{children}</Text>
    </View>
  );
}

function NotificationCard({ children, backgroundColor = '#F7F3EB' }: { children: ReactNode; backgroundColor?: string }) {
  const { dimension } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return <View style={[styles.card, { padding: dimension(16), borderRadius: dimension(18), gap: dimension(12), backgroundColor: backgroundColor === '#F7F3EB' ? colors.field : colors.subtle }]}>{children}</View>;
}

export function NotificationsScreen() {
  const demo = useDemo();
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [allRead, setAllRead] = useState(false);
  const [challengeVisible, setChallengeVisible] = useState(true);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View pointerEvents="none" style={{ height: Platform.OS === 'web' ? dimension(59) : insets.top }} />
      <PageHeader title="Notifications" variant="notifications" onMarkAllRead={() => setAllRead(true)} />
      <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={[styles.content, { paddingHorizontal: dimension(20), paddingTop: dimension(14), paddingBottom: dimension(24), gap: dimension(22), minHeight: dimension(658) }]} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeading}>
          <Text style={[styles.heading, { fontSize: fontSize(20), lineHeight: fontSize(25), color: colors.ink }]}>Today</Text>
          <Pressable accessibilityRole="button" onPress={() => setAllRead(true)}>
            <Text style={[styles.markRead, { fontSize: fontSize(11), color: colors.coral }]}>Mark all read</Text>
          </Pressable>
        </View>

        {demo.notifications.map((message, index) => {
          const lower = message.toLowerCase();
          const destination = lower.includes('snatch') ? '/incoming-requests' : lower.includes('community crown') ? '/community-crowns' : lower.includes('your challenge') || lower.includes('challenge is complete') || lower.includes('challenge “') ? '/social-challenges' : lower.includes('weekly mind') || lower.includes('crown') ? '/crown-final' : lower.includes('challenge') ? '/challenge-inbox' : '/my-activity';
          const senderId = lower.includes('from maya chen') ? 'maya' : lower.includes('from nina brooks') ? 'nina' : lower.includes('from leo martins') ? 'leo' : null;
          return <Pressable key={`demo-notification-${index}`} onPress={() => senderId ? router.push({ pathname: '/chat/[id]', params: { id: senderId } }) : router.push(destination as Href)}><NotificationCard backgroundColor="#F2E4E5"><NotificationEntry avatar={require('../../../assets/figma/notifications-avatar-nina.png')} message={message} time="Just now" unread={index === 0} allRead={allRead} /></NotificationCard></Pressable>;
        })}

        {challengeVisible ? (
          <NotificationCard backgroundColor="#F2E4E5">
            <StatusRibbon>JUST FOR FUN</StatusRibbon>
            <NotificationEntry avatar={require('../../../assets/figma/notifications-avatar-nina.png')} message="Nina Brooks challenged you to a game of Barricade." time="2 minutes ago" unread allRead={allRead} />
            <View style={[styles.challengeActions, { gap: dimension(8) }]}>
              <Pressable accessibilityRole="button" onPress={() => setAllRead(true)} style={[styles.primaryAction, { height: dimension(48), paddingHorizontal: dimension(18), borderRadius: dimension(12) }]}>
                <Text style={[styles.primaryText, { fontSize: fontSize(14) }]}>View challenge</Text>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={() => setChallengeVisible(false)} style={[styles.secondaryAction, { height: dimension(48), paddingHorizontal: dimension(18), borderRadius: dimension(12), backgroundColor: colors.surface }]}>
                <Text style={[styles.secondaryText, { fontSize: fontSize(14), color: colors.ink }]}>Not now</Text>
              </Pressable>
            </View>
          </NotificationCard>
        ) : null}

        <NotificationCard>
          <StatusRibbon crown>CROWN FINAL REMINDER</StatusRibbon>
          <NotificationEntry avatar={require('../../../assets/figma/notifications-avatar-leo.png')} message="Your crown final against Leo starts in 15 minutes. Ready to make your move?" time="15 minutes ago" unread allRead={allRead} />
        </NotificationCard>

        <NotificationCard>
          <NotificationEntry avatar={require('../../../assets/figma/notifications-avatar-amir.png')} message="Amir Patel and 23 others liked your post." time="28 minutes ago" unread allRead={allRead} />
          <NotificationEntry avatar={require('../../../assets/figma/notifications-avatar-sofia.png')} message="Sofia Reyes started following you." time="1 hour ago" allRead={allRead} />
        </NotificationCard>

        <View style={styles.sectionHeading}>
          <Text style={[styles.heading, { fontSize: fontSize(20), lineHeight: fontSize(25), color: colors.ink }]}>Yesterday</Text>
        </View>
        <NotificationCard>
          <NotificationEntry avatar={require('../../../assets/figma/notifications-avatar-leo.png')} message="You qualified for The Weekly Mind. Beat the reigning holder to claim the crown." time="Yesterday · 8:24 PM" allRead={allRead} />
          <NotificationEntry avatar={require('../../../assets/figma/notifications-avatar-nina.png')} message="Nina replied: “That endgame was so clean.”" time="Yesterday · 6:12 PM" allRead={allRead} />
        </NotificationCard>

        <View style={[styles.preferences, { gap: dimension(6) }]}>
          <BellIcon />
          <Text style={[styles.preferencesText, { fontSize: fontSize(10), lineHeight: fontSize(15), color: colors.muted }]}>You’re all caught up. Manage notifications</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  content: { width: '100%' },
  sectionHeading: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heading: { color: '#222D40', fontFamily: 'serif' },
  markRead: { color: '#FC3844', fontFamily: fonts.semibold },
  card: { width: '100%' },
  ribbon: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center' },
  ribbonText: { fontFamily: fonts.bold },
  entry: { width: '100%', flexDirection: 'row', alignItems: 'flex-start' },
  entryCopy: { flex: 1, minWidth: 0 },
  message: { width: '100%', color: '#222D40', fontFamily: fonts.regular },
  time: { color: '#737883', fontFamily: fonts.regular },
  challengeActions: { width: '100%', flexDirection: 'row', alignItems: 'center' },
  primaryAction: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FC3844' },
  primaryText: { color: '#FFFFFF', fontFamily: fonts.semibold },
  secondaryAction: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFEFA' },
  secondaryText: { color: '#23262F', fontFamily: fonts.semibold },
  preferences: { width: '100%', flexDirection: 'row', alignItems: 'center' },
  preferencesText: { flex: 1, color: '#737883', fontFamily: fonts.regular },
});
