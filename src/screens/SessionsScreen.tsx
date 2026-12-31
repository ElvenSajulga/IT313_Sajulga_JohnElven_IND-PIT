import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import SessionCard from '../components/SessionCard';
import { sessions } from '../data/sessions';
import { filterSessions } from '../utils/filterSessions';
import type { Category } from '../types/tutoring';
import type { RootStackParamList } from '../navigation/types';

const categories: (Category | 'All')[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export default function SessionsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');

  const filteredSessions = useMemo(
    () => filterSessions(sessions, query, category),
    [query, category],
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filteredSessions}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <Text style={styles.heading}>Find a Tutor</Text>

            <Text style={styles.subtitle}>
              Discover peer tutoring sessions at USTP Villanueva.
            </Text>

            <TextInput
              style={styles.search}
              placeholder="Search subject or tutor..."
              placeholderTextColor="#94A3B8"
              value={query}
              onChangeText={setQuery}
            />

            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={categories}
              keyExtractor={(item) => item}
              contentContainerStyle={styles.categories}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => setCategory(item)}
                  style={[
                    styles.chip,
                    category === item && styles.activeChip,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      category === item && styles.activeChipText,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              )}
            />

            <Text style={styles.count}>
              Available Sessions ({filteredSessions.length})
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <SessionCard
            session={item}
            onPress={() =>
              navigation.navigate('SessionDetails', {
                sessionId: item.id,
              })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No sessions match your search.
          </Text>
        }
        refreshing={false}
        onRefresh={() => {}}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  list: {
    padding: 16,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#172554',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
    marginBottom: 18,
  },
  search: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: '#0F172A',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  categories: {
    paddingVertical: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },
  activeChip: {
    backgroundColor: '#172554',
  },
  chipText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '600',
  },
  activeChipText: {
    color: '#FFFFFF',
  },
  count: {
    color: '#172554',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  empty: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 40,
  },
});
