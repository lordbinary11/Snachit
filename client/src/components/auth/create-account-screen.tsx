import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Animated, Keyboard, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';

import { colors, fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useKeyboardVisible } from '@/utils/use-keyboard-visible';
import { useAuth } from '@/state/auth-provider';
import { authApi } from '@/services/auth-api';
import { FormField } from './form-field';
import { SignInHeader } from './sign-in-header';
import { HomeIndicator, SafeAreaTopSpacer } from './status-bar';

type SignupStep = 0 | 1 | 2;

export function CreateAccountScreen() {
  const responsive = useResponsiveMetrics();
  const { height } = useWindowDimensions();
  const keyboardVisible = useKeyboardVisible();
  const { register, user } = useAuth();
  const [step, setStep] = useState<SignupStep>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [usernameState, setUsernameState] = useState<'idle' | 'available' | 'taken' | 'error'>('idle');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const slide = useRef(new Animated.Value(0)).current;
  const slideDirection = useRef(1);
  const didAnimate = useRef(false);
  const compact = responsive.contentWidth < 360 || height < 760;

  useEffect(() => {
    if (user) router.replace('/profile-photo');
  }, [user]);

  useEffect(() => {
    if (!didAnimate.current) {
      didAnimate.current = true;
      return;
    }
    const pageWidth = responsive.contentWidth - responsive.inset * 2;
    slide.setValue(slideDirection.current * pageWidth);
    Animated.timing(slide, { toValue: 0, duration: 220, useNativeDriver: true }).start();
  }, [responsive.contentWidth, responsive.inset, slide, step]);

  const moveTo = (nextStep: SignupStep) => {
    slideDirection.current = nextStep > step ? 1 : -1;
    Keyboard.dismiss();
    setStep(nextStep);
  };

  const continueFromDetails = () => {
    if (!name.trim()) return Alert.alert('Add your name', 'Enter the name you want people to see.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return Alert.alert('Check your email', 'Enter a valid email address to continue.');
    moveTo(1);
  };

  const continueFromUsername = async () => {
    const normalizedUsername = username.trim().toLowerCase();
    if (!/^[a-z0-9_]{3,30}$/.test(normalizedUsername)) {
      setUsernameState('error');
      return;
    }
    setBusy(true);
    setUsernameState('idle');
    try {
      const result = await authApi.checkUsername(normalizedUsername);
      if (!result.available) {
        setUsernameState('taken');
        return;
      }
      setUsername(normalizedUsername);
      setUsernameState('available');
      moveTo(2);
    } catch {
      setUsernameState('error');
    } finally {
      setBusy(false);
    }
  };

  const createAccount = async () => {
    if (password.length < 10) return Alert.alert('Choose a stronger password', 'Use at least 10 characters.');
    if (password !== confirmPassword) return Alert.alert('Passwords do not match', 'Enter the same password in both password fields.');
    setBusy(true);
    try {
      await register({ displayName: name.trim(), username: username.trim().toLowerCase(), email: email.trim(), password });
    } catch (error) {
      Alert.alert('Could not create account', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const continueStep = step === 0 ? continueFromDetails : step === 1 ? continueFromUsername : createAccount;
  const nextLabel = step === 2 ? 'Create account' : busy && step === 1 ? 'Checking username…' : 'Next';

  return (
    <View style={[styles.screen, { width: responsive.contentWidth }]}>
      <SafeAreaTopSpacer />
      <SignInHeader onBack={step > 0 ? () => moveTo((step - 1) as SignupStep) : undefined} />

      <View style={[styles.progress, { paddingHorizontal: responsive.inset, gap: responsive.dimension(8) }]}>
        <View style={styles.progressTrack}>
          {[0, 1, 2].map((item) => <View key={item} style={[styles.progressSegment, { backgroundColor: item <= step ? colors.coral : colors.divider }]} />)}
        </View>
        <Text style={[styles.progressLabel, { fontSize: responsive.fontSize(11) }]}>Step {step + 1} of 3</Text>
      </View>

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={[styles.content, { paddingHorizontal: responsive.inset, paddingTop: responsive.dimension(compact ? 8 : 18), paddingBottom: responsive.dimension(12) }]}>
          <View style={styles.pageWindow}>
            <Animated.View style={[styles.page, { width: responsive.contentWidth - responsive.inset * 2, transform: [{ translateX: slide }] }]}>
              {step === 0 ? (
                <>
                  <StepHeading title="Your details" subtitle="Start with the name and email for your account." responsive={responsive} />
                  <View style={{ gap: responsive.dimension(compact ? 10 : 16) }}>
                    <FormField compact={compact} hideLabel={keyboardVisible} label="Name" placeholder="Your full name" value={name} onChangeText={setName} autoComplete="name" shellColor={colors.surface} />
                    <FormField compact={compact} hideLabel={keyboardVisible} label="Email" placeholder="you@example.com" value={email} onChangeText={setEmail} autoComplete="email" keyboardType="email-address" shellColor="#EDE4E4" />
                  </View>
                </>
              ) : step === 1 ? (
                <>
                  <StepHeading title="Choose a username" subtitle="This is how friends will find and mention you." responsive={responsive} />
                  <View style={{ gap: responsive.dimension(10) }}>
                    <FormField compact={compact} hideLabel={keyboardVisible} label="Username" placeholder="Choose a username" value={username} onChangeText={(value) => { setUsername(value); setUsernameState('idle'); }} autoComplete="username" />
                    <Text style={[styles.helper, { color: usernameState === 'available' ? '#23835D' : usernameState === 'taken' || usernameState === 'error' ? colors.coral : colors.muted, fontSize: responsive.fontSize(12) }]}>
                      {usernameState === 'available' ? 'That username is available.' : usernameState === 'taken' ? 'That username is already taken. Try another.' : usernameState === 'error' ? 'Use 3–30 letters, numbers, or underscores, and check your connection.' : 'Use 3–30 letters, numbers, or underscores.'}
                    </Text>
                  </View>
                </>
              ) : (
                <>
                  <StepHeading title="Create a password" subtitle="Choose a password with at least 10 characters." responsive={responsive} />
                  <View style={{ gap: responsive.dimension(compact ? 10 : 16) }}>
                    <FormField compact={compact} hideLabel={keyboardVisible} label="Password" placeholder="Create a password" value={password} onChangeText={setPassword} autoComplete="new-password" secureTextEntry />
                    <FormField compact={compact} hideLabel={keyboardVisible} label="Confirm password" placeholder="Re-enter your password" value={confirmPassword} onChangeText={setConfirmPassword} autoComplete="new-password" secureTextEntry />
                  </View>
                </>
              )}
            </Animated.View>
          </View>

          <View style={{ gap: responsive.dimension(compact ? 12 : 18) }}>
            <View style={[styles.actions, { gap: responsive.dimension(10) }]}>
              {step > 0 ? <Pressable accessibilityRole="button" onPress={() => moveTo((step - 1) as SignupStep)} style={[styles.backButton, { height: responsive.dimension(48), borderRadius: responsive.dimension(12), paddingHorizontal: responsive.dimension(20) }]}><Text style={[styles.backText, { fontSize: responsive.fontSize(14) }]}>Back</Text></Pressable> : null}
              <Pressable accessibilityRole="button" disabled={busy} onPress={() => void continueStep()} style={[styles.primary, { flex: 1, height: responsive.dimension(48), borderRadius: responsive.dimension(12), opacity: busy ? 0.75 : 1 }]}>
                {busy ? <ActivityIndicator color="#FFFFFF" /> : <Text style={[styles.primaryText, { fontSize: responsive.fontSize(14) }]}>{nextLabel}</Text>}
              </Pressable>
            </View>
            {!keyboardVisible ? <Text style={[styles.switch, { fontSize: responsive.fontSize(12) }]}>Already have an account? <Text onPress={() => router.replace('/(auth)/sign-in')} style={styles.link}>Sign in</Text></Text> : null}
          </View>
        </View>
      </KeyboardAvoidingView>
      {!keyboardVisible ? <HomeIndicator backgroundColor="transparent" indicatorColor="#222D40" /> : null}
    </View>
  );
}

function StepHeading({ title, subtitle, responsive }: { title: string; subtitle: string; responsive: ReturnType<typeof useResponsiveMetrics> }) {
  return (
    <View style={{ gap: responsive.dimension(7), marginBottom: responsive.dimension(20) }}>
      <Text style={[styles.title, { fontSize: responsive.fontSize(24) }]}>{title}</Text>
      <Text style={[styles.subtitle, { fontSize: responsive.fontSize(13), lineHeight: responsive.dimension(19) }]}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignSelf: 'center', backgroundColor: colors.background },
  flex: { flex: 1 },
  progress: { height: 36, justifyContent: 'center', gap: 5 },
  progressTrack: { flexDirection: 'row', gap: 5, height: 3 },
  progressSegment: { flex: 1, borderRadius: 3 },
  progressLabel: { color: colors.muted, fontFamily: fonts.regular },
  content: { flex: 1, justifyContent: 'space-between' },
  pageWindow: { overflow: 'hidden' },
  page: {},
  title: { color: colors.ink, fontFamily: fonts.bold },
  subtitle: { color: colors.muted, fontFamily: fonts.regular },
  helper: { fontFamily: fonts.regular },
  actions: { flexDirection: 'row', alignItems: 'center' },
  backButton: { alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.divider, backgroundColor: colors.surface },
  backText: { color: colors.ink, fontFamily: fonts.semibold },
  primary: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.coral },
  primaryText: { color: '#FFFFFF', fontFamily: fonts.semibold },
  switch: { color: colors.muted, textAlign: 'center', fontFamily: fonts.regular },
  link: { color: colors.coral, fontFamily: fonts.semibold },
});
