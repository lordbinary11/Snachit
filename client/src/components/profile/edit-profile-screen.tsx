import { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import BackArrow from '../../../assets/figma/games-challenge-arrow-left.svg';
import { FormField } from '@/components/auth/form-field';
import { GameTopSpace } from '@/components/games/game-ui';
import { useAuth } from '@/state/auth-provider';
import { fonts, fontSizes } from '@/constants/design';
import { useAppTheme } from '@/theme/theme-provider';
import { useResponsiveMetrics } from '@/utils/responsive';

export function EditProfileScreen() {
  const { user, updateProfile } = useAuth();
  const { colors } = useAppTheme();
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const [displayName, setDisplayName] = useState(user?.displayName ?? '');
  const [username, setUsername] = useState(user?.username ?? '');
  const [bio, setBio] = useState(user?.bio ?? '');
  const [saving, setSaving] = useState(false);
  const save = async () => {
    setSaving(true);
    try { await updateProfile({ displayName: displayName.trim(), username: username.trim(), bio: bio.trim() }); router.back(); }
    catch (error) { Alert.alert('Could not save profile', error instanceof Error ? error.message : 'Please try again.'); }
    finally { setSaving(false); }
  };
  return <View style={[styles.screen, { backgroundColor: colors.background }]}>
    <GameTopSpace />
    <View style={{ width: contentWidth, height: dimension(58), paddingHorizontal: dimension(20), flexDirection: 'row', alignItems: 'center', gap: dimension(14) }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={() => router.back()}><BackArrow color={colors.ink} /></Pressable>
      <Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(fontSizes.title) }}>Edit profile</Text>
    </View>
    <ScrollView style={{ width: contentWidth, flex: 1 }} contentContainerStyle={{ padding: dimension(20), gap: dimension(18) }} keyboardShouldPersistTaps="handled">
      <FormField label="Name" placeholder="Your name" value={displayName} onChangeText={setDisplayName} autoComplete="name" />
      <FormField label="Username" placeholder="Choose a username" value={username} onChangeText={setUsername} autoComplete="username" />
      <View style={{ gap: dimension(7) }}>
        <Text style={{ color: colors.ink, fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Bio</Text>
        <TextInput value={bio} onChangeText={setBio} multiline maxLength={240} placeholder="A little about you" placeholderTextColor={colors.muted} style={{ minHeight: dimension(118), borderRadius: dimension(12), padding: dimension(14), backgroundColor: colors.field, color: colors.ink, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.bodySmall), textAlignVertical: 'top' }} />
        <Text style={{ color: colors.muted, fontFamily: fonts.regular, fontSize: fontSize(fontSizes.caption), textAlign: 'right' }}>{bio.length}/240</Text>
      </View>
      <Pressable accessibilityRole="button" disabled={saving} onPress={() => void save()} style={{ minHeight: dimension(50), borderRadius: dimension(12), backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center' }}>{saving ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontFamily: fonts.semibold, fontSize: fontSize(fontSizes.bodySmall) }}>Save changes</Text>}</Pressable>
    </ScrollView>
  </View>;
}
const styles = StyleSheet.create({ screen: { flex: 1, alignItems: 'center' } });
