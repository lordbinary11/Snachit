import { Pressable, StyleSheet, Text, View } from 'react-native';

import CrownIcon from '../../../assets/figma/home-feed-crown-nav.svg';
import GamepadIcon from '../../../assets/figma/home-feed-gamepad.svg';
import ActiveGamepadIcon from '../../../assets/figma/games-games-gamepad2.svg';
import ActiveHouseIcon from '../../../assets/figma/home-feed-house.svg';
import HouseIcon from '../../../assets/figma/games-games-house.svg';
import MessageIcon from '../../../assets/figma/home-feed-message-nav.svg';
import UserIcon from '../../../assets/figma/home-feed-user.svg';
import ActiveCrownIcon from '../../../assets/figma/home-tab-crown-active.svg';
import ActiveMessageIcon from '../../../assets/figma/home-tab-message-active.svg';
import ActiveUserIcon from '../../../assets/figma/home-tab-user-active.svg';
import { HomeIndicator } from '@/components/auth/status-bar';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

const tabs = [
  { label: 'Feed', routeName: 'home', Icon: HouseIcon, ActiveIcon: ActiveHouseIcon },
  { label: 'Games', routeName: 'games', Icon: GamepadIcon, ActiveIcon: ActiveGamepadIcon },
  { label: 'Arena', routeName: 'arena', Icon: CrownIcon, ActiveIcon: ActiveCrownIcon, medium: true },
  { label: 'Chats', routeName: 'chats', Icon: MessageIcon, ActiveIcon: ActiveMessageIcon },
  { label: 'Profile', routeName: 'profile', Icon: UserIcon, ActiveIcon: ActiveUserIcon },
];

type HomeFooterProps = {
  state: { index: number; routes: { key: string; name: string }[] };
  onNavigate: (routeKey: string) => void;
};

export function HomeFooter({ state, onNavigate }: HomeFooterProps) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const activeRouteName = state.routes[state.index]?.name;
  return (
    <View style={[styles.footer, { paddingTop: dimension(12), backgroundColor: colors.surface, borderTopColor: colors.divider }]}>
      <View style={styles.tabs}>
        {tabs.map(({ label, routeName, Icon, ActiveIcon, medium }) => {
          const selected = routeName === activeRouteName;
          const SelectedIcon = selected ? ActiveIcon : Icon;
          const route = state.routes.find((item) => item.name === routeName);
          return (
            <Pressable
              key={label}
              accessibilityRole="tab"
              accessibilityLabel={label}
              accessibilityState={{ selected }}
              onPress={() => route && onNavigate(route.key)}
              style={[styles.tab, { gap: dimension(4) }]}
            >
              <SelectedIcon color={selected ? colors.coral : colors.muted} />
              <Text style={[styles.label, { fontSize: fontSize(10), lineHeight: fontSize(15), color: selected ? colors.coral : colors.muted, fontFamily: medium ? fonts.semibold : fonts.regular }]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
      <HomeIndicator backgroundColor={colors.surface} />
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { width: '100%', borderTopWidth: 1, borderTopColor: '#DDDCD5', backgroundColor: '#FFFEFA' },
  tabs: { width: '100%', flexDirection: 'row', alignItems: 'flex-start' },
  tab: { flex: 1, alignItems: 'center' },
  label: {},
});
