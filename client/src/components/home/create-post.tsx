import { Image, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';

import ImageIcon from '../../../assets/figma/home-feed-compose-image.svg';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';
import { useAppTheme } from '@/theme/theme-provider';
import { useDemo } from '@/state/demo-provider';

export function CreatePost() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const { dimension, fontSize } = useResponsiveMetrics();
  const { colors } = useAppTheme();
  const { addPost } = useDemo();
  return (
    <>
    <View style={[styles.row, { height: dimension(52), paddingHorizontal: dimension(20), paddingVertical: dimension(8), gap: dimension(10), backgroundColor: colors.background }]}>
      <Image source={require('../../../assets/figma/home-feed-story-maya.png')} style={{ width: dimension(36), height: dimension(36), borderRadius: dimension(18) }} />
      <Pressable accessibilityRole="button" onPress={() => setOpen(true)} style={styles.prompt}>
        <Text numberOfLines={1} style={[styles.placeholder, { fontSize: fontSize(12), color: colors.muted }]}>What’s your next move, Maya?</Text>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Add image" hitSlop={8} onPress={() => setOpen(true)}>
        <ImageIcon />
      </Pressable>
    </View>
    <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(15,20,30,0.35)' }}>
        <View style={{ padding: dimension(22), paddingBottom: dimension(34), backgroundColor: colors.background, borderTopLeftRadius: dimension(22), borderTopRightRadius: dimension(22), gap: dimension(14) }}>
          <Text style={{ color: colors.ink, fontFamily: 'serif', fontSize: fontSize(22) }}>Create a post</Text>
          <TextInput autoFocus multiline value={message} onChangeText={setMessage} placeholder="What’s your next move, Maya?" placeholderTextColor={colors.muted} style={{ minHeight: dimension(130), textAlignVertical: 'top', padding: dimension(14), borderRadius: dimension(12), backgroundColor: colors.field, color: colors.ink, fontSize: fontSize(14) }} />
          <Pressable onPress={() => { const text = message.trim(); if (!text) return; addPost(text); setMessage(''); setOpen(false); }} style={{ height: dimension(48), borderRadius: dimension(12), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.coral }}><Text style={{ color: '#FFFFFF', fontFamily: fonts.semibold, fontSize: fontSize(14) }}>Share post</Text></Pressable>
          <Pressable onPress={() => setOpen(false)} style={{ alignItems: 'center', padding: dimension(8) }}><Text style={{ color: colors.muted, fontFamily: fonts.regular }}>Cancel</Text></Pressable>
        </View>
      </View>
    </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  row: { width: '100%', flexDirection: 'row', alignItems: 'center' },
  prompt: { flex: 1, minWidth: 0 },
  placeholder: { color: '#737883', fontFamily: fonts.regular },
});
