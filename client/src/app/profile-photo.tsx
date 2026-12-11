import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { router } from 'expo-router';

import { fonts } from '@/constants/design';
import { useAuth } from '@/state/auth-provider';
import { useAppTheme } from '@/theme/theme-provider';
import { useResponsiveMetrics } from '@/utils/responsive';
import { HomeIndicator, SafeAreaTopSpacer } from '@/components/auth/status-bar';

export default function ProfilePhotoRoute() {
  const responsive = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const { ready, user, updateProfile } = useAuth();
  const [photoUri, setPhotoUri] = useState<string | null>(user?.avatarUrl ?? null);
  const [picking, setPicking] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (ready && !user) router.replace('/(auth)/create-account');
  }, [ready, user]);

  const choosePhoto = async () => {
    setPicking(true);
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Photo access needed', 'Allow Snachit to access your photos so you can choose a profile picture.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      });
      if (!result.canceled && result.assets[0]?.uri) setPhotoUri(result.assets[0].uri);
    } catch {
      Alert.alert('Could not open photos', 'Please try choosing your profile picture again.');
    } finally {
      setPicking(false);
    }
  };

  const continueToInterests = async () => {
    if (!photoUri || photoUri === user?.avatarUrl) {
      router.replace('/interests');
      return;
    }
    setSaving(true);
    try {
      let savedUri = photoUri;
      if (FileSystem.documentDirectory) {
        const extension = photoUri.split('?')[0].match(/\.(png|jpe?g|webp)$/i)?.[1] ?? 'jpg';
        const destination = `${FileSystem.documentDirectory}profile-${user?.id}.${extension}`;
        await FileSystem.deleteAsync(destination, { idempotent: true });
        await FileSystem.copyAsync({ from: photoUri, to: destination });
        savedUri = destination;
      }
      await updateProfile({ avatarUrl: savedUri });
      router.replace('/interests');
    } catch (error) {
      Alert.alert('Could not save your photo', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const initials = user?.displayName.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'S';

  return (
    <View style={[styles.screen, { width: responsive.contentWidth, backgroundColor: colors.background }]}>
      <SafeAreaTopSpacer />
      <View style={[styles.content, { paddingHorizontal: responsive.inset, paddingTop: responsive.dimension(28), paddingBottom: responsive.dimension(12) }]}>
        <View style={{ alignItems: 'center' }}>
          <View style={[styles.progressTrack, { backgroundColor: colors.divider }]}><View style={[styles.progressFill, { backgroundColor: colors.coral }]} /></View>
          <Text style={[styles.progressLabel, { color: colors.muted, fontSize: responsive.fontSize(11), marginTop: responsive.dimension(10) }]}>Profile setup · 1 of 2</Text>
          <Text style={[styles.title, { color: colors.ink, fontSize: responsive.fontSize(25), marginTop: responsive.dimension(34) }]}>Add a profile picture</Text>
          <Text style={[styles.subtitle, { color: colors.muted, fontSize: responsive.fontSize(14), lineHeight: responsive.dimension(21), marginTop: responsive.dimension(9) }]}>Help your friends recognize you around Snachit.</Text>

          <Pressable accessibilityRole="button" accessibilityLabel="Choose a profile picture" disabled={picking} onPress={() => void choosePhoto()} style={[styles.avatarButton, { width: responsive.dimension(176), height: responsive.dimension(176), borderRadius: responsive.dimension(88), backgroundColor: colors.subtle, marginTop: responsive.dimension(42) }]}>
            {photoUri ? <Image source={{ uri: photoUri }} resizeMode="cover" style={{ width: '100%', height: '100%', borderRadius: responsive.dimension(88) }} /> : <View style={[styles.placeholder, { borderColor: colors.coral }]}><Text style={[styles.initials, { color: colors.coral, fontSize: responsive.fontSize(42) }]}>{initials}</Text><Text style={[styles.addMark, { backgroundColor: colors.coral, color: colors.onAccent }]}>+</Text></View>}
          </Pressable>
          <Pressable accessibilityRole="button" disabled={picking} onPress={() => void choosePhoto()} style={{ minHeight: responsive.dimension(44), justifyContent: 'center', marginTop: responsive.dimension(12) }}>
            <Text style={[styles.chooseText, { color: colors.coral, fontSize: responsive.fontSize(14) }]}>{picking ? 'Opening photos…' : photoUri ? 'Choose another photo' : 'Choose from library'}</Text>
          </Pressable>
        </View>

        <View style={{ gap: responsive.dimension(12) }}>
          <Pressable accessibilityRole="button" disabled={saving || picking} onPress={() => void continueToInterests()} style={[styles.primary, { minHeight: responsive.dimension(50), borderRadius: responsive.dimension(12), backgroundColor: colors.coral, opacity: saving ? 0.75 : 1 }]}>
            {saving ? <ActivityIndicator color={colors.onAccent} /> : <Text style={[styles.primaryText, { color: colors.onAccent, fontSize: responsive.fontSize(14) }]}>{photoUri ? 'Save and continue' : 'Continue'}</Text>}
          </Pressable>
          <Pressable accessibilityRole="button" disabled={saving || picking} onPress={() => router.replace('/interests')} style={styles.skipButton}>
            <Text style={[styles.skipText, { color: colors.muted, fontSize: responsive.fontSize(13) }]}>Skip for now</Text>
          </Pressable>
        </View>
      </View>
      <HomeIndicator backgroundColor={colors.background} indicatorColor={colors.ink} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignSelf: 'center' },
  content: { flex: 1, justifyContent: 'space-between' },
  progressTrack: { width: '100%', height: 3, borderRadius: 3, overflow: 'hidden' },
  progressFill: { width: '50%', height: '100%' },
  progressLabel: { fontFamily: fonts.regular },
  title: { textAlign: 'center', fontFamily: fonts.bold },
  subtitle: { textAlign: 'center', fontFamily: fonts.regular },
  avatarButton: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  placeholder: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderStyle: 'dashed', borderRadius: 999 },
  initials: { fontFamily: fonts.bold },
  addMark: { position: 'absolute', right: 5, bottom: 5, width: 36, height: 36, borderRadius: 18, textAlign: 'center', textAlignVertical: 'center', overflow: 'hidden', fontSize: 25, fontFamily: fonts.regular },
  chooseText: { fontFamily: fonts.semibold },
  primary: { alignItems: 'center', justifyContent: 'center' },
  primaryText: { fontFamily: fonts.semibold },
  skipButton: { alignItems: 'center', justifyContent: 'center', minHeight: 36 },
  skipText: { fontFamily: fonts.regular },
});
