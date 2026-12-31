import React, { memo } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';
import type { TutorSession } from '../types/tutoring';

type Props = {
  session: TutorSession;
  booked?: boolean;
  onPress: () => void;
};

function SessionCard({ session, booked = false, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.initial, { backgroundColor: session.color }]}>
        <Text style={styles.initialText}>
          {session.subject.charAt(0)}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.subject}>{session.subject}</Text>
          {booked && (
            <Text style={styles.booked}>Booked</Text>
          )}
        </View>

        <Text style={styles.tutor}>{session.tutor}</Text>
        <Text style={styles.category}>{session.category}</Text>

        <Text style={styles.schedule}>
          {session.day} · {session.start_time}–{session.end_time}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {session.description}
        </Text>

        <Text style={styles.room}>{session.room}</Text>
      </View>
    </Pressable>
  );
}

export default memo(SessionCard);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 3,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 5,
      },
      default: {},
    }),
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.99 }],
  },
  initial: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  initialText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  subject: {
    color: '#172554',
    fontSize: 16,
    fontWeight: 'bold',
    flexShrink: 1,
  },
  booked: {
    color: '#15803D',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    fontSize: 11,
    fontWeight: 'bold',
  },
  tutor: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 3,
  },
  category: {
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
  },
  schedule: {
    color: '#334155',
    fontSize: 12,
    marginTop: 7,
  },
  description: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 6,
    lineHeight: 18,
  },
  room: {
    color: '#475569',
    fontSize: 11,
    marginTop: 6,
  },
});
