import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { sessions } from '../data/sessions';
import type { RootStackParamList } from '../navigation/types';
import PrimaryButton from '../components/PrimaryButton';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'SessionDetails'
>;

export default function SessionDetailsScreen({
  route,
  navigation,
}: Props) {
  const { sessionId } = route.params;

  const session = sessions.find(
    (item) => item.id === sessionId,
  );

  if (!session) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>
          Session not found.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View
        style={[
          styles.banner,
          { backgroundColor: session.color },
        ]}
      >
        <Text style={styles.initial}>
          {session.subject.charAt(0)}
        </Text>
      </View>

      <Text style={styles.subject}>{session.subject}</Text>
      <Text style={styles.category}>{session.category}</Text>

      <Text style={styles.description}>
        {session.description}
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.label}>Tutor</Text>
        <Text style={styles.value}>{session.tutor}</Text>

        <Text style={styles.label}>Schedule</Text>
        <Text style={styles.value}>
          {session.day}, {session.start_time} - {session.end_time}
        </Text>

        <Text style={styles.label}>Location</Text>
        <Text style={styles.value}>{session.room}</Text>

        <Text style={styles.label}>Available Seats</Text>
        <Text style={styles.value}>{session.seats}</Text>
      </View>

      <PrimaryButton
        title="Book This Session"
        onPress={() =>
          navigation.navigate('BookSession', {
            sessionId: session.id,
          })
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  banner: {
    height: 145,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  initial: {
    color: '#FFFFFF',
    fontSize: 65,
    fontWeight: 'bold',
  },
  subject: {
    color: '#172554',
    fontSize: 25,
    fontWeight: 'bold',
  },
  category: {
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 5,
  },
  description: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 15,
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 22,
  },
  label: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 12,
  },
  value: {
    color: '#172554',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFound: {
    color: '#DC2626',
    fontSize: 16,
  },
});
