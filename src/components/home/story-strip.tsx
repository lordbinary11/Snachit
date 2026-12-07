import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

const stories = [
  { name: 'Maya', image: require('../../../assets/figma/home-feed-story-maya.png'), fresh: true },
  { name: 'Nina', image: require('../../../assets/figma/home-feed-story-nina.png') },
  { name: 'Sofia', image: require('../../../assets/figma/home-feed-story-sofia.png') },
  { name: 'Leo', image: require('../../../assets/figma/home-feed-story-leo.png') },
];

export function StoryStrip() {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const horizontalInset = dimension(20);
  const itemWidth = (contentWidth - horizontalInset * 2 - dimension(36)) / 4;

  return (
    <View style={[styles.section, { height: dimension(112), paddingVertical: dimension(14), backgroundColor: colors.background }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: horizontalInset, gap: dimension(12) }}>
        {stories.map((story) => (
          <Pressable key={story.name} accessibilityRole="button" accessibilityLabel={`${story.name}'s story`} style={[styles.story, { width: itemWidth, gap: dimension(8) }]}>
            <View style={[styles.avatarFrame, { width: dimension(64), height: dimension(64), borderWidth: story.fresh ? dimension(2) : 0, borderColor: '#FC3844' }]}>
              <Image source={story.image} resizeMode="cover" style={styles.avatar} />
            </View>
            <Text style={[styles.name, { fontSize: fontSize(10), lineHeight: fontSize(12), color: colors.ink }]}>{story.name}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { width: '100%', backgroundColor: '#FFFFFF' },
  story: { alignItems: 'center', overflow: 'hidden' },
  avatarFrame: { overflow: 'hidden', borderRadius: 999 },
  avatar: { width: '100%', height: '100%', borderRadius: 999 },
  name: { minWidth: '100%', textAlign: 'center', color: '#222D40', fontFamily: fonts.semibold },
});
