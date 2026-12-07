import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import ImageIcon from '../../../assets/figma/home-feed-compose-image.svg';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

export function CreatePost() {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <View style={[styles.row, { height: dimension(52), paddingHorizontal: dimension(20), paddingVertical: dimension(8), gap: dimension(10), backgroundColor: colors.background }]}>
      <Image source={require('../../../assets/figma/home-feed-story-maya.png')} style={{ width: dimension(36), height: dimension(36), borderRadius: dimension(18) }} />
      <Pressable accessibilityRole="button" style={styles.prompt}>
        <Text numberOfLines={1} style={[styles.placeholder, { fontSize: fontSize(12), color: colors.muted }]}>What’s your next move, Maya?</Text>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Add image" hitSlop={8}>
        <ImageIcon />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { width: '100%', flexDirection: 'row', alignItems: 'center' },
  prompt: { flex: 1, minWidth: 0 },
  placeholder: { color: '#737883', fontFamily: fonts.regular },
});
