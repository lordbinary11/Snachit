import { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { colors, fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { CommunityFooter } from './community-footer';
import { FormField } from './form-field';
import { ProviderButtons } from './provider-buttons';
import { SignInHeader } from './sign-in-header';
import { HomeIndicator, SafeAreaTopSpacer } from './status-bar';
import { useAuth } from '@/state/auth-provider';

function SignInForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { signIn } = useAuth();
  const responsive = useResponsiveMetrics();

  const handleSignIn = async () => {
    if (!username.trim() || !password) return Alert.alert('Enter your details', 'Add your username and password to sign in.');
    setSubmitting(true);
    try { await signIn(username, password); router.replace('/home'); }
    catch (error) { Alert.alert('Could not sign in', error instanceof Error ? error.message : 'Please try again.'); }
    finally { setSubmitting(false); }
  };

  return (
    <View style={[styles.form, { gap: responsive.dimension(28) }]}>
      <View style={[styles.introduction, { gap: responsive.dimension(8) }]}>
        <Text style={[styles.title, { fontSize: responsive.fontSize(24), lineHeight: responsive.dimension(29) }]}>Sign in</Text>
        <Text style={[styles.description, { fontSize: responsive.fontSize(13), lineHeight: responsive.dimension(20) }]}>Welcome back. Your people are here.</Text>
      </View>

      <View style={[styles.fields, { gap: responsive.dimension(16) }]}>
        <FormField
          autoComplete="username"
          label="Username"
          onChangeText={setUsername}
          placeholder="Your username"
          value={username}
        />
        <FormField
          autoComplete="current-password"
          label="Password"
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
          value={password}
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => Alert.alert('Forgot password?', 'We’ll build password recovery next.')}
          style={[styles.forgotButton, { minHeight: responsive.dimension(15) }]}
        >
          <Text style={[styles.forgotText, { fontSize: responsive.fontSize(12) }]}>Forgot password?</Text>
        </Pressable>
      </View>

      <Pressable
        accessibilityRole="button"
        disabled={submitting}
        onPress={() => void handleSignIn()}
        style={[styles.primaryButton, { height: responsive.dimension(48), paddingHorizontal: responsive.dimension(18), borderRadius: responsive.dimension(12) }]}
      >
        {submitting ? <ActivityIndicator color="#FFFFFF" /> : <Text style={[styles.primaryButtonText, { fontSize: responsive.fontSize(14) }]}>Sign in</Text>}
      </Pressable>

      <ProviderButtons />

      <Text
        style={[
          styles.accountSwitch,
          { fontSize: responsive.fontSize(12), lineHeight: responsive.dimension(18) },
        ]}
      >
        <Text>New to Snachit? </Text>
        <Text
          accessibilityRole="link"
          onPress={() => router.push('/(auth)/create-account')}
          style={styles.linkText}
        >
          Create account
        </Text>
      </Text>
    </View>
  );
}

export function SignInScreen() {
  const responsive = useResponsiveMetrics();

  return (
    <View style={[styles.screen, { width: responsive.contentWidth }]}>
      <SafeAreaTopSpacer />
      <SignInHeader />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.content}
      >
        <ScrollView
          contentContainerStyle={[
            styles.contentInner,
            {
              paddingHorizontal: responsive.inset,
              paddingTop: responsive.dimension(12),
              paddingBottom: responsive.dimension(24),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <SignInForm />
          <CommunityFooter />
        </ScrollView>
      </KeyboardAvoidingView>
      <HomeIndicator backgroundColor="transparent" indicatorColor="#222D40" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignSelf: 'center', backgroundColor: colors.background },
  content: { flex: 1 },
  contentInner: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  form: { width: '100%' },
  introduction: {},
  title: { color: colors.ink, fontFamily: fonts.bold },
  description: { color: colors.muted, fontFamily: fonts.regular },
  fields: {},
  forgotButton: { alignSelf: 'flex-end', paddingVertical: 0 },
  forgotText: { color: colors.coral, fontSize: 12, fontFamily: fonts.semibold },
  primaryButton: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.coral,
  },
  primaryButtonText: { color: '#FFFFFF', fontFamily: fonts.semibold },
  accountSwitch: { color: colors.muted, textAlign: 'center', fontFamily: fonts.regular },
  linkText: { color: colors.coral, fontFamily: fonts.semibold },
});
