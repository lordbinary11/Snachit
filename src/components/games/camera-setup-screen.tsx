import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useState } from 'react';

import VideoIcon from '../../../assets/figma/games-camera-video.svg';
import MicIcon from '../../../assets/figma/games-camera-mic.svg';
import FlipIcon from '../../../assets/figma/games-camera-refresh-cw.svg';
import WifiIcon from '../../../assets/figma/games-camera-wifi.svg';
import CheckIcon from '../../../assets/figma/games-camera-circle-check.svg';
import { GameAction, GameHomeIndicator, GamePageHeader, GameTopSpace } from './game-ui';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';

function DeviceToggle({ label, Icon, enabled, onPress }: { label: string; Icon: React.ComponentType; enabled: boolean; onPress: () => void }) {
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: enabled }} onPress={onPress} style={{ alignItems: 'center', gap: dimension(6) }}>
      <View style={{ width: dimension(44), height: dimension(44), borderRadius: dimension(22), backgroundColor: enabled ? colors.subtle : colors.field, alignItems: 'center', justifyContent: 'center' }}><Icon /></View>
      <Text style={{ fontSize: fontSize(10), color: colors.ink, fontFamily: fonts.regular }}>{label}</Text>
    </Pressable>
  );
}

export function CameraSetupScreen() {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [flipped, setFlipped] = useState(false);
  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <GameTopSpace />
      <GamePageHeader title="Before you go live" close />
      <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ paddingHorizontal: dimension(20), paddingTop: dimension(14), paddingBottom: dimension(24), gap: dimension(22) }} showsVerticalScrollIndicator={false}>
        <Text style={[styles.intro, { fontSize: fontSize(13), lineHeight: fontSize(20), color: colors.muted }]}>A quick check before your crown final. Your camera will be visible to spectators.</Text>
        <View style={[styles.previewCard, { width: contentWidth - dimension(40), paddingBottom: dimension(16), borderRadius: dimension(18), gap: dimension(16), backgroundColor: colors.surface }]}>
          <View style={{ width: '100%', height: dimension(194), overflow: 'hidden', borderRadius: dimension(7) }}>
            <Image source={require('../../../assets/figma/games-camera-camera-feed.png')} resizeMode="cover" style={[styles.cameraFeed, flipped ? { transform: [{ scaleX: -1 }] } : null]} />
            {!cameraOn ? <View style={styles.cameraOff}><Text style={{ color: '#FFFFFF', fontFamily: fonts.semibold }}>Camera off</Text></View> : null}
            {cameraOn ? <View style={[styles.privateLabel, { left: dimension(7), bottom: dimension(7), paddingHorizontal: dimension(5), paddingVertical: dimension(3), borderRadius: dimension(4) }]}><Text style={[styles.privateText, { fontSize: fontSize(11) }]}>ONLY YOU CAN SEE THIS</Text></View> : null}
          </View>
          <View style={[styles.deviceControls, { gap: dimension(24) }]}>
            <DeviceToggle label={cameraOn ? 'Camera on' : 'Camera off'} Icon={VideoIcon} enabled={cameraOn} onPress={() => setCameraOn(!cameraOn)} />
            <DeviceToggle label={micOn ? 'Mic on' : 'Mic off'} Icon={MicIcon} enabled={micOn} onPress={() => setMicOn(!micOn)} />
            <DeviceToggle label="Flip" Icon={FlipIcon} enabled onPress={() => setFlipped(!flipped)} />
          </View>
        </View>
        <View style={styles.connection}>
          <WifiIcon />
          <Text style={[styles.connectionLabel, { fontSize: fontSize(12) }]}>Connection looks good</Text>
          <Text style={[styles.latency, { fontSize: fontSize(11) }]}>24 ms</Text>
        </View>
        <View style={[styles.matchCard, { padding: dimension(16), borderRadius: dimension(18), gap: dimension(10), backgroundColor: colors.surface }]}>
          <View style={styles.matchIdentity}>
            <Image source={require('../../../assets/figma/games-camera-profile-photo.png')} style={{ width: dimension(40), height: dimension(40), borderRadius: dimension(20) }} />
            <View style={{ gap: dimension(3) }}>
              <Text style={[styles.matchTitle, { fontSize: fontSize(13), color: colors.ink }]}>You vs Leo Martins</Text>
              <Text style={[styles.matchSubtitle, { fontSize: fontSize(11), color: colors.muted }]}>The Weekly Mind · Chess · 5 + 0</Text>
            </View>
          </View>
          <View style={[styles.readyRow, { gap: dimension(7) }]}><CheckIcon /><Text style={[styles.readyText, { fontSize: fontSize(10) }]}>Leo is ready</Text></View>
        </View>
        <GameAction label="I'm ready · Join match" onPress={() => router.push('/live-chess')} style={{ width: '100%' }} />
        <Text style={[styles.note, { fontSize: fontSize(11), lineHeight: fontSize(16), color: colors.muted }]}>You can turn off your camera or microphone anytime.</Text>
      </ScrollView>
      <View style={{ width: contentWidth }}><GameHomeIndicator /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', backgroundColor: '#FFFFFF' },
  intro: { color: '#737883', fontFamily: fonts.regular },
  previewCard: { alignSelf: 'center', backgroundColor: '#FFFEFA', overflow: 'hidden' },
  cameraFeed: { width: '100%', height: '100%' },
  privateLabel: { position: 'absolute', backgroundColor: 'rgba(20,25,35,0.6)' },
  privateText: { color: '#FFFFFF', fontFamily: fonts.regular },
  cameraOff: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: '#222D40' },
  deviceControls: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  connection: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  connectionLabel: { flex: 1, color: '#FC3844', fontFamily: fonts.regular },
  latency: { color: '#737883', fontFamily: fonts.regular },
  matchCard: { width: '100%', backgroundColor: '#FFFEFA' },
  matchIdentity: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  matchTitle: { color: '#222D40', fontFamily: fonts.semibold },
  matchSubtitle: { color: '#737883', fontFamily: fonts.regular },
  readyRow: { flexDirection: 'row', alignItems: 'center' },
  readyText: { color: '#FC3844', fontFamily: fonts.regular },
  note: { color: '#737883', fontFamily: fonts.regular, textAlign: 'center' },
});
