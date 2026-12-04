import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function LifecycleStatus() {
  const [updateCount, setUpdateCount] = useState(0);
  const [message, setMessage] = useState('Mounting lifecycle demo...');

  useEffect(() => {
    const timer = setInterval(() => {
      setMessage(`Update ${updateCount}: announcements synchronized`);
    }, 2000);

    return () => {
      clearInterval(timer);
    };
  }, [updateCount]);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
      <Pressable
        style={styles.button}
        onPress={() => setUpdateCount((count) => count + 1)}>
        <Text style={styles.buttonText}>Trigger update</Text>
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
