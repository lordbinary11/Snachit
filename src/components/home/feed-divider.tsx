import { StyleSheet, View } from 'react-native';

export function FeedDivider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({ divider: { width: '100%', height: 1, backgroundColor: '#DDDCD5' } });
