import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';
import { CreatePost } from './create-post';
import { FeedDivider } from './feed-divider';
import { FeedTabs, type FeedFilter } from './feed-tabs';
import { FriendActivity } from './friend-activity';
import { HomeHeader } from './home-header';
import { PostCard } from './post-card';
import { StoryStrip } from './story-strip';
import { useDemo } from '@/state/demo-provider';
import { SocialChallengeCard } from '@/components/experiences/experience-screens';
import { fonts } from '@/constants/design';

const posts = [
  {
    name: 'Maya Chen', handle: 'mayaplays', time: '12m',
    message: 'Four moves, one new crown. Still processing this one.',
    avatar: require('../../../assets/figma/home-feed-story-maya.png'), likes: '24', comments: '6', reposts: '2',
    crownAnnouncement: true, crownResult: true,
  },
  {
    name: 'Leo Martins', handle: 'leomartins', time: '18m',
    message: 'Maya earned that checkmate. I’m recovering with coffee and a friendly game. Anyone near the café?',
    avatar: require('../../../assets/figma/home-feed-story-leo.png'), likes: '18', comments: '5', reposts: '2',
    photo: require('../../../assets/figma/home-feed-photo-cafe.png'), shareAccent: true,
  },
  {
    name: 'Nina Brooks', handle: 'ninab', time: '12m',
    message: 'Friday night Barricade? Amir thinks he’s unbeatable. Let’s fix that. 👀',
    avatar: require('../../../assets/figma/home-feed-story-nina.png'), likes: '24', comments: '6', reposts: '2',
  },
  {
    name: 'Sofia', handle: 'sofiaplays', time: '24m',
    message: 'One spare seat for board games at mine, 7 tonight. New faces welcome. Bring a snack; we’ll teach the rules. Who’s in?',
    avatar: require('../../../assets/figma/home-feed-story-sofia.png'), likes: '12', comments: '8', reposts: '3', shareAccent: true,
  },
  {
    name: 'Nina Brooks', handle: 'ninab', time: '42m',
    message: 'Last night’s table: big plans, tiny wooden pieces, and snacks doing most of the heavy lifting. Same time next week?',
    avatar: require('../../../assets/figma/home-feed-story-nina.png'), likes: '31', comments: '7', reposts: '2',
    photo: require('../../../assets/figma/home-feed-photo-game-night.png'), shareAccent: true,
  },
  {
    name: 'Leo Martins', handle: 'leomartins', time: '1h',
    message: 'Anyone up for slow chess on Sunday? No clock, no stakes. Just trying a new opening and talking through the moves together.',
    avatar: require('../../../assets/figma/home-feed-story-leo.png'), likes: '9', comments: '4', reposts: '1', shareAccent: true,
  },
  {
    name: 'Maya Chen', handle: 'mayaplays', time: '2h',
    message: 'A quiet board before the clubhouse gets busy. Working on endgames today. What’s one chess habit you’re trying to build?',
    avatar: require('../../../assets/figma/home-feed-story-maya.png'), likes: '22', comments: '6', reposts: '1',
    photo: require('../../../assets/figma/home-feed-photo-chess-study.png'), shareAccent: true,
  },
];

export function HomeScreen() {
  const demo = useDemo();
  const [feedFilter, setFeedFilter] = useState<FeedFilter>('For You');
  const { contentWidth, dimension } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View pointerEvents="none" style={{ height: Platform.OS === 'web' ? dimension(59) : insets.top }} />
      <HomeHeader />
      <StoryStrip />
      <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={styles.feedContent} showsVerticalScrollIndicator={false}>
        <FeedTabs selected={feedFilter} onSelect={setFeedFilter} />
        <CreatePost />
        <FeedDivider />
        {feedFilter === 'Challenges' ? demo.challenges.filter(item => !['cancelled'].includes(item.status)).map(item => <View key={item.id} style={{ padding: dimension(12) }}><SocialChallengeCard challenge={item} /></View>) : null}
        {feedFilter === 'Live' ? <Pressable onPress={() => router.push('/arena-live-match')} style={{ marginHorizontal: dimension(20), padding: dimension(16), borderRadius: dimension(16), backgroundColor: colors.ink }}><Text style={{ color: colors.background, fontFamily: fonts.semibold, fontSize: dimension(12) }}>LIVE · The Weekly Mind crown final</Text><Text style={{ color: colors.background, fontFamily: 'serif', fontSize: dimension(20), marginTop: dimension(5) }}>Watch Maya vs Leo</Text></Pressable> : null}
        {feedFilter !== 'Challenges' && feedFilter !== 'Live' ? demo.posts.map((message, index) => <PostCard key={`demo-${index}`} name="Maya Chen" handle="mayaplays" time="now" message={message} avatar={require('../../../assets/figma/home-feed-story-maya.png')} likes="0" comments="0" reposts="0" />) : null}
        {feedFilter !== 'Challenges' && feedFilter !== 'Live' ? posts.filter(post => feedFilter !== 'Friends' || post.name !== 'Sofia').map((post, index) => {
          if (index !== 0) return <PostCard key={`${post.handle}-${post.time}-${index}`} {...post} />;
          const mayaHoldsCrown = demo.crownHolder === 'Maya Chen';
          return <PostCard key="crown-announcement" {...post} name={demo.crownHolder} handle={mayaHoldsCrown ? 'mayaplays' : 'leomartins'} message={mayaHoldsCrown ? 'Four moves, one new crown. Maya Chen is the reigning Weekly Mind champion.' : 'The Weekly Mind remains with Leo Martins. Maya earned the next championship challenge.'} avatar={mayaHoldsCrown ? require('../../../assets/figma/home-feed-story-maya.png') : require('../../../assets/figma/home-feed-story-leo.png')} />;
        }) : null}
        <FriendActivity />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  feedContent: { width: '100%', paddingBottom: 24 },
});
