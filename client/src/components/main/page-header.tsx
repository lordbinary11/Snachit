import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import NotificationsBack from '../../../assets/figma/notifications-back.svg';
import NotificationsCheck from '../../../assets/figma/notifications-check-check.svg';
import SearchBack from '../../../assets/figma/search-back.svg';
import SearchMore from '../../../assets/figma/search-more.svg';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

type PageHeaderProps = {
  title: string;
  variant: 'search' | 'notifications';
  onMarkAllRead?: () => void;
};

export function PageHeader({ title, variant, onMarkAllRead }: PageHeaderProps) {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const BackIcon = variant === 'search' ? SearchBack : NotificationsBack;
  const RightIcon = variant === 'search' ? SearchMore : NotificationsCheck;

  return (
    <View style={[styles.bar, { width: contentWidth, height: dimension(58), paddingHorizontal: dimension(20), gap: dimension(12), backgroundColor: colors.background }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        hitSlop={10}
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))}
      >
        <BackIcon color={colors.ink} />
      </Pressable>
      <View style={[styles.titleArea, { paddingHorizontal: dimension(20) }]}>
        <Text style={[styles.title, { fontSize: fontSize(22), lineHeight: fontSize(32), color: colors.ink }]}>{title}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={variant === 'notifications' ? 'Mark all read' : 'More search options'}
        hitSlop={10}
        onPress={onMarkAllRead}
      >
        <RightIcon color={colors.ink} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { alignSelf: 'center', flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF' },
  titleArea: { flex: 1, height: '100%', justifyContent: 'center' },
  title: { color: '#222D40', fontFamily: 'serif' },
});
