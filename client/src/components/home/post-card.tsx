import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import CrownEmblem from '../../../assets/figma/home-feed-crown-emblem.svg';
import EllipsisIcon from '../../../assets/figma/home-feed-ellipsis.svg';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';
import { FeedActions } from './feed-actions';
import { SharedResultCard } from './shared-result-card';

export type PostCardProps = {
  name: string;
  handle: string;
  time: string;
  message: string;
  avatar: number;
  likes: string;
  comments: string;
  reposts: string;
  photo?: number;
  crownAnnouncement?: boolean;
  crownResult?: boolean;
  shareAccent?: boolean;
};

export function PostCard({
  name, handle, time, message, avatar, likes, comments, reposts,
  photo, crownAnnouncement = false, crownResult = false, shareAccent = false,
}: PostCardProps) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const postId = `${handle}:${time}:${message}`;

  return (
    <View style={[styles.card, { paddingTop: dimension(16), paddingBottom: dimension(24), gap: dimension(crownAnnouncement ? 12 : 0), backgroundColor: colors.background }]}>
      {crownAnnouncement ? (
        <View style={[styles.announcement, { paddingHorizontal: dimension(20), gap: dimension(6) }]}>
          <CrownEmblem />
          <Text style={[styles.announcementText, { fontSize: fontSize(10), color: colors.ink }]}>A NEW NAME ON THE CROWN</Text>
        </View>
      ) : null}
      <View style={{ gap: dimension(13) }}>
        <View style={[styles.author, { paddingHorizontal: dimension(20), gap: dimension(10) }]}>
          <Image source={avatar} resizeMode="cover" style={{ width: dimension(36), height: dimension(36), borderRadius: dimension(18) }} />
          <View style={styles.identity}>
            <Text numberOfLines={1} style={[styles.name, { fontSize: fontSize(13), lineHeight: fontSize(19), color: colors.ink }]}>{name}</Text>
            <Text numberOfLines={1} style={[styles.meta, { fontSize: fontSize(11), lineHeight: fontSize(16), color: colors.muted }]}>@{handle} · {time}</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel={`More options for ${name}'s post`} hitSlop={8}>
            <EllipsisIcon color={colors.muted} />
          </Pressable>
        </View>
        <Text style={[styles.message, { paddingHorizontal: dimension(20), fontSize: fontSize(14), lineHeight: fontSize(20), color: colors.ink }]}>{message}</Text>
        {crownResult ? <View style={{ paddingHorizontal: dimension(20) }}><SharedResultCard /></View> : null}
        {photo ? <Image source={photo} resizeMode="cover" style={{ width: '100%', height: dimension(260) }} /> : null}
        <FeedActions postId={postId} likes={likes} comments={comments} reposts={reposts} shareAccent={shareAccent} />
      </View>
      <View style={[styles.divider, { backgroundColor: colors.divider }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', backgroundColor: '#FFFFFF' },
  announcement: { flexDirection: 'row', alignItems: 'center' },
  announcementText: { color: '#222D40', fontFamily: fonts.bold, letterSpacing: 0.15 },
  author: { width: '100%', flexDirection: 'row', alignItems: 'center' },
  identity: { flex: 1, minWidth: 0 },
  name: { color: '#23262F', fontFamily: fonts.semibold },
  meta: { color: '#747985', fontFamily: fonts.regular },
  message: { width: '100%', color: '#23262F', fontFamily: fonts.regular },
  divider: { width: '100%', height: 1, backgroundColor: '#DDDCD5' },
});
