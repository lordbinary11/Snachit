import { Modal, Pressable, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';

import HeartIcon from '../../../assets/figma/home-feed-heart.svg';
import MessageIcon from '../../../assets/figma/home-feed-message-circle.svg';
import RepeatIcon from '../../../assets/figma/home-feed-repeat.svg';
import SendAccentIcon from '../../../assets/figma/home-feed-send-accent.svg';
import SendDefaultIcon from '../../../assets/figma/home-feed-send-default.svg';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';
import { useDemo } from '@/state/demo-provider';

type FeedActionsProps = { postId: string; likes: string; comments: string; reposts: string; shareAccent?: boolean };

export function FeedActions({ postId, likes, comments, reposts, shareAccent = false }: FeedActionsProps) {
  const { fontSize, dimension } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const demo = useDemo();
  const ShareIcon = shareAccent ? SendAccentIcon : SendDefaultIcon;
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [comment, setComment] = useState('');
  const liked = (demo.postLikes[postId] ?? []).includes(demo.userId);
  const reposted = (demo.postReposts[postId] ?? []).includes(demo.userId);
  const saved = (demo.savedPostIds[postId] ?? []).includes(demo.userId);
  const postComments = demo.postComments[postId] ?? [];
  const actions = [
    { Icon: HeartIcon, count: Number(likes) + (demo.postLikes[postId]?.length ?? 0), label: 'Like', onPress: () => demo.togglePostLike(postId) },
    { Icon: MessageIcon, count: Number(comments) + postComments.length, label: 'Comment', onPress: () => setCommentsOpen(true) },
    { Icon: RepeatIcon, count: Number(reposts) + (demo.postReposts[postId]?.length ?? 0), label: 'Repost', onPress: () => demo.togglePostRepost(postId) },
  ];

  return <>
    <View style={[styles.row, { paddingHorizontal: dimension(20), gap: dimension(22) }]}>
      {actions.map(({ Icon, count, label, onPress }) => <Pressable key={label} accessibilityRole="button" accessibilityState={{ selected: label === 'Like' ? liked : label === 'Repost' ? reposted : undefined }} accessibilityLabel={`${label}, ${count}`} onPress={onPress} style={[styles.action, { gap: dimension(6), minHeight: dimension(36) }]}>
        <View style={[styles.iconSlot, { width: dimension(24), height: dimension(24) }]}><Icon color={label === 'Like' && liked ? colors.coral : colors.muted} style={styles.instagramSizeIcon} /></View>
        <Text style={[styles.count, { fontSize: fontSize(12), lineHeight: fontSize(16), color: colors.muted }]}>{count}</Text>
      </Pressable>)}
      <Pressable accessibilityRole="button" accessibilityState={{ selected: saved }} onPress={() => demo.togglePostSaved(postId)} style={{ minHeight: dimension(36), justifyContent: 'center' }}><Text style={{ color: saved ? colors.coral : colors.muted, fontFamily: fonts.semibold, fontSize: fontSize(10) }}>{saved ? 'Saved' : 'Save'}</Text></Pressable>
      <View style={styles.fill} />
      <Pressable accessibilityRole="button" accessibilityLabel="Share" hitSlop={8} onPress={() => void Share.share({ message: 'Join me on Snachit for friendly games and good company.' })} style={[styles.iconSlot, { width: dimension(24), height: dimension(24) }]}><ShareIcon color={shareAccent ? colors.coral : colors.muted} style={styles.instagramSizeIcon} /></Pressable>
    </View>
    <Modal visible={commentsOpen} transparent animationType="slide" onRequestClose={() => setCommentsOpen(false)}>
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(15,20,30,0.35)' }}><View style={{ padding: dimension(20), paddingBottom: dimension(32), gap: dimension(14), backgroundColor: colors.background, borderTopLeftRadius: dimension(22), borderTopRightRadius: dimension(22) }}>
        <Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(20) }}>Comments</Text>
        {postComments.length ? postComments.map(item => <Text key={item.id} style={{ color: colors.ink, fontSize: fontSize(14) }}>{item.authorId === 'maya' ? 'Maya' : item.authorId === 'nina' ? 'Nina' : 'Leo'} · {item.text}</Text>) : <Text style={{ color: colors.muted, fontSize: fontSize(13) }}>Join the conversation.</Text>}
        <TextInput value={comment} onChangeText={setComment} placeholder="Write a comment…" placeholderTextColor={colors.muted} style={{ minHeight: dimension(44), paddingHorizontal: dimension(12), borderRadius: dimension(12), backgroundColor: colors.field, color: colors.ink, fontSize: fontSize(14) }} />
        <Pressable onPress={() => { const value = comment.trim(); if (!value) return; demo.addPostComment(postId, value); setComment(''); }} style={{ minHeight: dimension(44), alignItems: 'center', justifyContent: 'center', borderRadius: dimension(10), backgroundColor: colors.coral }}><Text style={{ color: '#FFFFFF', fontFamily: fonts.semibold }}>Add comment</Text></Pressable>
        <Pressable onPress={() => setCommentsOpen(false)} style={{ alignItems: 'center', padding: dimension(6) }}><Text style={{ color: colors.muted }}>Close</Text></Pressable>
      </View></View>
    </Modal>
  </>;
}

const styles = StyleSheet.create({ row: { width: '100%', flexDirection: 'row', alignItems: 'center' }, action: { flexDirection: 'row', alignItems: 'center' }, iconSlot: { alignItems: 'center', justifyContent: 'center' }, instagramSizeIcon: { transform: [{ scale: 4 / 3 }] }, count: { color: '#747985', fontFamily: fonts.regular }, fill: { flex: 1 } });
