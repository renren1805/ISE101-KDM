import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { Announcement } from '../../types/announcements';

type AnnouncementListProps = {
  announcements: Announcement[];
};

export default function AnnouncementList({ announcements }: AnnouncementListProps) {
  return (
    <FlatList
      data={announcements}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.title}>{item.title}</Text>
        </View>
      )}
      style={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    width: '100%',
  },
  item: {
    width: '100%',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 16,
  },
});
