import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function UnreadCounter() {
  const [unreadCount, setUnreadCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Unread announcements: {unreadCount}</Text>
      <Pressable
        style={styles.button}
        onPress={() => setUnreadCount((count) => count + 1)}>
        <Text style={styles.buttonText}>Simulate new announcement</Text>
      </Pressable>
      <Pressable
        style={styles.button}
        onPress={() => setUnreadCount(0)}>
        <Text style={styles.buttonText}>Clear counter</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 8,
    marginVertical: 12,
  },
  text: {
    fontSize: 16,
  },
  button: {
    alignItems: 'center',
    padding: 10,
    borderRadius: 6,
    backgroundColor: '#2563EB',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
