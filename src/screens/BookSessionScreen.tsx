import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../navigation/types';
import { sessions } from '../data/sessions';
import FormField from '../components/FormField';
import PrimaryButton from '../components/PrimaryButton';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'BookSession'
>;

export default function BookSessionScreen({
  route,
  navigation,
}: Props) {
  const { sessionId } = route.params;

  const session = sessions.find(
    (item) => item.id === sessionId,
  );

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [studentIdError, setStudentIdError] = useState('');
  const [topicError, setTopicError] = useState('');

  if (!session) {
    return (
      <View style={styles.center}>
        <Text>Session not found.</Text>
      </View>
    );
  }

  const handleBooking = () => {
    let valid = true;

    setStudentIdError('');
    setTopicError('');

    if (!/^\d{10}$/.test(studentId)) {
      setStudentIdError(
        'Student ID must contain exactly 10 digits.',
      );
      valid = false;
    }

    if (topic.trim().length < 5) {
      setTopicError(
        'Your topic must contain at least 5 characters.',
      );
      valid = false;
    }

    if (!valid) {
      return;
    }

    Alert.alert(
      'Booking Submitted',
      `Your booking for ${session.subject} has been submitted successfully.`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ],
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 20}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Book a Session</Text>

        <Text style={styles.subtitle}>
          Complete the form to request your tutoring session.
        </Text>

        <View style={styles.sessionCard}>
          <Text style={styles.sessionTitle}>
            {session.subject}
          </Text>

          <Text style={styles.sessionDetails}>
            {session.category} · {session.day}
          </Text>

          <Text style={styles.sessionDetails}>
            {session.start_time} - {session.end_time}
          </Text>

          <Text style={styles.sessionDetails}>
            {session.room}
          </Text>
        </View>

        <FormField
          label="Student ID"
          value={studentId}
          onChangeText={(value) => {
            setStudentId(value);
            setStudentIdError('');
          }}
          placeholder="Enter your 10-digit student ID"
          keyboardType="number-pad"
          error={studentIdError}
        />

        <FormField
          label="What topic do you need help with?"
          value={topic}
          onChangeText={(value) => {
            setTopic(value);
            setTopicError('');
          }}
          placeholder="Describe the topic you want to learn"
          multiline
          error={topicError}
        />

        <PrimaryButton
          title="Submit Booking"
          onPress={handleBooking}
        />

        <Text style={styles.note}>
          Please double-check your information before submitting.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    color: '#172554',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 6,
    marginBottom: 20,
  },
  sessionCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 22,
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
  },
  sessionTitle: {
    color: '#172554',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  sessionDetails: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 4,
  },
  note: {
    color: '#94A3B8',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 15,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
