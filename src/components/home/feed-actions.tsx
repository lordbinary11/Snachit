import { Pressable, StyleSheet, Text, View } from 'react-native';

import HeartIcon from '../../../assets/figma/home-feed-heart.svg';
import MessageIcon from '../../../assets/figma/home-feed-message-circle.svg';
import RepeatIcon from '../../../assets/figma/home-feed-repeat.svg';
import SendAccentIcon from '../../../assets/figma/home-feed-send-accent.svg';
import SendDefaultIcon from '../../../assets/figma/home-feed-send-default.svg';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

type FeedActionsProps = { likes: string; comments: string; reposts: string; shareAccent?: boolean };

export function FeedActions({ likes, comments, reposts, shareAccent = false }: FeedActionsProps) {
  const { fontSize, dimension } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const ShareIcon = shareAccent ? SendAccentIcon : SendDefaultIcon;
  const actions = [
    { Icon: HeartIcon, count: likes, label: 'Like' },
    { Icon: MessageIcon, count: comments, label: 'Comment' },
    { Icon: RepeatIcon, count: reposts, label: 'Repost' },
  ];

  return (
    <View style={[styles.row, { paddingHorizontal: dimension(20), gap: dimension(22) }]}>
      {actions.map(({ Icon, count, label }) => (
        <Pressable key={label} accessibilityRole="button" accessibilityLabel={`${label}, ${count}`} style={[styles.action, { gap: dimension(6), minHeight: dimension(32) }]}>
          <View style={[styles.iconSlot, { width: dimension(24), height: dimension(24) }]}>
            <Icon color={colors.muted} style={styles.instagramSizeIcon} />
          </View>
          <Text style={[styles.count, { fontSize: fontSize(12), lineHeight: fontSize(16), color: colors.muted }]}>{count}</Text>
        </Pressable>
      ))}
      <View style={styles.fill} />
      <Pressable accessibilityRole="button" accessibilityLabel="Share" hitSlop={8} style={[styles.iconSlot, { width: dimension(24), height: dimension(24) }]}>
        <ShareIcon color={shareAccent ? colors.coral : colors.muted} style={styles.instagramSizeIcon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { width: '100%', flexDirection: 'row', alignItems: 'center' },
  action: { flexDirection: 'row', alignItems: 'center' },
  iconSlot: { alignItems: 'center', justifyContent: 'center' },
  instagramSizeIcon: { transform: [{ scale: 4 / 3 }] },
  count: { color: '#747985', fontFamily: fonts.regular },
  fill: { flex: 1 },
});
