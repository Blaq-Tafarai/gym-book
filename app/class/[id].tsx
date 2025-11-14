import { useTheme } from '@/contexts/ThemeContext';
import { useUser } from '@/contexts/UserContext';
import { mockClasses } from '@/mocks/data';
import type { Booking } from '@/types';
import { LinearGradient } from 'expo-linear-gradient';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Calendar, Clock, MapPin, Star, Users } from 'lucide-react-native';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ClassDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const { addBooking, user } = useUser();
  
  const classItem = mockClasses.find((c) => c.id === id);

  if (!classItem) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>Class not found</Text>
      </View>
    );
  }

  const handleBookClass = () => {
    const booking: Booking = {
      id: `b${Date.now()}`,
      classId: classItem.id,
      userId: user?.id || '',
      date: classItem.date,
      status: 'upcoming',
      class: classItem,
    };
    addBooking(booking);
    router.push('/bookings');
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: '',
          headerTransparent: true,
          headerTintColor: '#FFFFFF',
        }}
      />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.imageContainer}>
            <Image source={{ uri: classItem.image }} style={styles.image} />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.6)']}
              style={styles.imageOverlay}
            />
          </View>

          <View style={styles.content}>
            <Text style={[styles.className, { color: colors.text }]}>
              {classItem.name}
            </Text>

            <View style={styles.gymInfo}>
              <MapPin size={16} color={colors.textSecondary} />
              <Text style={[styles.gymName, { color: colors.textSecondary }]}>
                {classItem.gymName}
              </Text>
            </View>

            <View style={styles.statsRow}>
              <View style={[styles.statCard, { backgroundColor: colors.card }]}>
                <Calendar size={20} color={colors.primary} />
                <Text style={[styles.statValue, { color: colors.text }]}>
                  {new Date(classItem.date).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric' 
                  })}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Date</Text>
              </View>

              <View style={[styles.statCard, { backgroundColor: colors.card }]}>
                <Clock size={20} color={colors.primary} />
                <Text style={[styles.statValue, { color: colors.text }]}>
                  {classItem.duration}min
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Duration</Text>
              </View>

              <View style={[styles.statCard, { backgroundColor: colors.card }]}>
                <Users size={20} color={colors.primary} />
                <Text style={[styles.statValue, { color: colors.text }]}>
                  {classItem.capacity - classItem.bookedSeats}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Spots Left</Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>About Class</Text>
              <Text style={[styles.description, { color: colors.textSecondary }]}>
                {classItem.description}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Instructor</Text>
              <View style={[styles.trainerCard, { backgroundColor: colors.card }]}>
                <Image source={{ uri: classItem.trainer.avatar }} style={styles.trainerAvatar} />
                <View style={styles.trainerInfo}>
                  <Text style={[styles.trainerName, { color: colors.text }]}>
                    {classItem.trainer.name}
                  </Text>
                  <Text style={[styles.trainerSpec, { color: colors.textSecondary }]}>
                    {classItem.trainer.specialization.join(', ')}
                  </Text>
                  <View style={styles.trainerRating}>
                    <Star size={14} color={colors.secondary} fill={colors.secondary} />
                    <Text style={[styles.ratingText, { color: colors.text }]}>
                      {classItem.trainer.rating}
                    </Text>
                    <Text style={[styles.experienceText, { color: colors.textSecondary }]}>
                      • {classItem.trainer.experience} years exp
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>

        <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <TouchableOpacity
            style={styles.bookButton}
            onPress={handleBookClass}
            testID="book-class-button"
          >
            <LinearGradient
              colors={[colors.primary, colors.secondary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.bookButtonText}>Book Class</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    height: 300,
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E5E7EB',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 100,
  },
  className: {
    fontSize: 28,
    fontWeight: '700' as const,
    marginBottom: 8,
  },
  gymInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
  },
  gymName: {
    fontSize: 14,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700' as const,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
  },
  trainerCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
  },
  trainerAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
    backgroundColor: '#E5E7EB',
  },
  trainerInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  trainerName: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  trainerSpec: {
    fontSize: 13,
    marginBottom: 6,
  },
  trainerRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '600' as const,
  },
  experienceText: {
    fontSize: 13,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
  bookButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600' as const,
  },
});