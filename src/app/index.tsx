import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Announcement } from '../../types/announcements';
import { getUnreadAnnouncements } from '../../services/announcementUtils';
import WelcomeCard from '../components/WelcomeCard';
import AnnouncementPanel from '../components/AnnouncementPanel';
import UnreadCounter from '../components/UnreadCounter';
import ConnectionStatus from '../components/ConnectionStatus';
import LifecycleStatus from '../components/LifecycleStatus';

const sampleAnnouncements: Announcement[] = [
  { id: 'a1', title: 'Enrollment reminders', category: 'Academic', read: false },
  { id: 'a2', title: 'Campus orientation', category: 'Events', read: true },
];

export default function HomeScreen() {
  const unread = getUnreadAnnouncements(sampleAnnouncements);

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Campus Connect</Text>
        <Text>One campus. Connected students.</Text>
        <Text>Welcome to the Week 1 project foundation.</Text>
        <WelcomeCard
          title="Welcome to Campus Connect"
          message="Your campus updates and announcements in one place."
        />
        <AnnouncementPanel />
        <UnreadCounter />
        <ConnectionStatus />
        <LifecycleStatus />
        <Text style={styles.unread}>Unread announcements: {unread.length}</Text>
        {sampleAnnouncements.map((item) => (
          <Text key={item.id} style={styles.item}>{item.title}</Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#adecc0',
  },
  container: {
    alignItems: 'center',
    padding: 24,
  },
  content: {
    width: '100%',
    maxWidth: 520,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
  },
  unread: {
    marginTop: 12,
    marginBottom: 8,
  },
  item: {
    marginTop: 4,
  },
});
