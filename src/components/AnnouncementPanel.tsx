import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import AnnouncementCard from "./AnnouncementCard";
import CampusBanner from "./CampusBanner";
type AnnouncementItem = {
  id: string;
  title: string;
  category: string;
  read: boolean;
};
export default function AnnouncementPanel() {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([
    {
      id: "ANN-001",
      title: "Enrollment Reminder",
      category: "Academic",
      read: false,
    },
    {
      id: "ANN-002",
      title: "Sports Festival Announcement",
      category: "Events",
      read: false,
    },
    {
      id: "ANN-003",
      title: "Campus Clean-up Drive",
      category: "Community",
      read: true,
    },
  ]);

  const unreadCount = announcements.filter(
    (announcement) => !announcement.read
  ).length;

  const handleMarkRead = (id: string) => {
    setAnnouncements((currentAnnouncements) =>
      currentAnnouncements.map((announcement) =>
        announcement.id === id
          ? { ...announcement, read: !announcement.read }
          : announcement
      )
 );
  };

  return (
    <View style={styles.container}>
      <View style={styles.overview}>
        <Text style={styles.heading}>Campus Announcements</Text>
        <Text style={styles.subheading}>Stay updated with the latest campus news.</Text>
        <Pressable accessibilityRole="button" style={styles.viewAllButton}>
          <Text style={styles.viewAllText}>View All Announcements</Text>
        </Pressable>
        <CampusBanner />
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Announcement Utility Test</Text>
        <Text style={styles.summaryText}>Total Announcements: {announcements.length}</Text>
        <Text style={styles.summaryText}>Unread Announcements: {unreadCount}</Text>
        <Text style={styles.summaryText}>• Enrollment Reminder</Text>
      </View>

      <Text style={styles.counter}>Campus Announcements</Text>

      {announcements.map((announcement) => (
        <AnnouncementCard
          key={announcement.id}
          title={announcement.title}
          category={announcement.category}
          read={announcement.read}
          onMarkRead={() => handleMarkRead(announcement.id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginTop: 8,
  },
  heading: {
    fontSize: 21,
    fontWeight: "700",
    color: "#1F2937",
  },
  subheading: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 4,
  },
  overview: {
    backgroundColor: "#FFFFFF",
    borderWidth: 3,
    borderColor: "#EF4444",
    borderRadius: 0,
    padding: 12,
  },
  viewAllButton: {
    backgroundColor: "#2563EB",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 44,
    marginTop: 12,
  },
  viewAllText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  summary: {
    backgroundColor: "#EEF2F5",
    borderRadius: 8,
    padding: 16,
    marginTop: 12,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 14,
    color: "#475569",
    lineHeight: 20,
  },
  counter: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 12,
    color: "#2563EB",
  },
});
