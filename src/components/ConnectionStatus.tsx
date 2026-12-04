import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ConnectionStatus() {
  const [status, setStatus] = useState('Checking...');

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus('Ready for Campus Connect');
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 12,
  },
  text: {
    fontSize: 16,
  },
});
