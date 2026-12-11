import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/constants/design';
import { useAppTheme } from '@/theme/theme-provider';
import { useResponsiveMetrics } from '@/utils/responsive';

export function SafeAreaTopSpacer() {
  const { top } = useSafeAreaInsets();
  return <View pointerEvents="none" style={{ height: top }} />;
}

export function HomeIndicator({ backgroundColor = colors.background, indicatorColor = undefined }: { backgroundColor?: string; indicatorColor?: string } = {}) {
  const responsive = useResponsiveMetrics();
  const { colors: palette } = useAppTheme();

  return (
    <View style={[styles.homeArea, { height: responsive.dimension(34), paddingBottom: responsive.dimension(8), backgroundColor }]}>
      <View style={[styles.homeIndicator, { backgroundColor: indicatorColor ?? palette.ink }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  homeArea: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: colors.background,
  },
  homeIndicator: {
    width: 124,
    height: 4,
    borderRadius: 4,
    backgroundColor: colors.ink,
  },
});
