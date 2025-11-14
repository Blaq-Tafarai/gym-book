import { useTheme } from '@/contexts/ThemeContext';
import { mockClasses } from '@/mocks/data';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Calendar, Clock, Users } from 'lucide-react-native';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ClassesScreen() {
  const { colors } = useTheme();
  const [filter, setFilter] = useState<string>('all');

  const filters = ['all', 'yoga', 'crossfit', 'zumba', 'weight_training'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {filters.map((f) => (
          <TouchableOpacity
            key={f}
            style={[
              styles.filterChip,
              filter === f && { backgroundColor: colors.primary },
              filter !== f && { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 },
            ]}
            onPress={() => setFilter(f)}
            testID={`filter-${f}`}
          >
            <Text
              style={[
                styles.filterText,
                filter === f ? { color: '#FFFFFF' } : { color: colors.text },
              ]}
            >
              {f === 'all' ? 'All' : f.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.classList} showsVerticalScrollIndicator={false}>
        {mockClasses
          .filter((c) => filter === 'all' || c.type === filter)
          .map((classItem) => (
            <TouchableOpacity
              key={classItem.id}
              style={[styles.classCard, { backgroundColor: colors.card }]}
              onPress={() => router.push(`/class/${classItem.id}`)}
              testID={`class-${classItem.id}`}
            >
              <Image source={{ uri: classItem.image }} style={styles.classImage} />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.classOverlay}
              >
                <View style={styles.classContent}>
                  <Text style={styles.className} numberOfLines={1}>
                    {classItem.name}
                  </Text>
                  <Text style={styles.classGym} numberOfLines={1}>
                    {classItem.gymName}
                  </Text>
                  <View style={styles.classStats}>
                    <View style={styles.stat}>
                      <Calendar size={14} color="#FFFFFF" />
                      <Text style={styles.statText}>
                        {new Date(classItem.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </Text>
                    </View>
                    <View style={styles.stat}>
                      <Clock size={14} color="#FFFFFF" />
                      <Text style={styles.statText}>{classItem.duration}min</Text>
                    </View>
                    <View style={styles.stat}>
                      <Users size={14} color="#FFFFFF" />
                      <Text style={styles.statText}>{classItem.capacity - classItem.bookedSeats} left</Text>
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 8,
  },
  filterContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    maxHeight: 70,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  classList: {
    paddingHorizontal: 20,
  },
  classCard: {
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
  },
  classImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E5E7EB',
  },
  classOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  classContent: {
    padding: 16,
  },
  className: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  classGym: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 12,
  },
  classStats: {
    flexDirection: 'row',
    gap: 16,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500' as const,
  },
});