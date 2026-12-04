import { StyleSheet, Text, View } from 'react-native';

type WelcomeCardProps = {
  title: string;
  message: string;
};

export default function WelcomeCard({ title, message }: WelcomeCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    marginVertical: 12,
    padding: 16,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  message: {
    fontSize: 16,
  },
});
