import { useTheme } from '@/contexts/ThemeContext';
import { useUser } from '@/contexts/UserContext';
import { router, Stack } from 'expo-router';
import { Calendar, Clock, MapPin, Star } from 'lucide-react-native';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function BookingsScreen() {
  const { colors } = useTheme();
  const { bookings, cancelBooking } = useUser();

  const handleCancelBooking = (bookingId: string) => {
    cancelBooking(bookingId);
  };

  const upcomingBookings = bookings.filter(b => b.status === 'upcoming');
  const pastBookings = bookings.filter(b => b.status !== 'upcoming');

  return (
    <>
      <Stack.Screen
        options={{
          title: 'My Bookings',
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerShadowVisible: false,
        }}
      />
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {bookings.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No Bookings Yet</Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              Book your first class to get started on your fitness journey!
            </Text>
            <TouchableOpacity
              style={[styles.browseButton, { backgroundColor: colors.primary }]}
              onPress={() => router.push('/(tabs)/classes')}
            >
              <Text style={styles.browseButtonText}>Browse Classes</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {upcomingBookings.length > 0 && (
              <View style={styles.section}>
                {upcomingBookings.map((booking) => (
                  <TouchableOpacity
                    key={booking.id}
                    style={[styles.bookingCard, { backgroundColor: colors.card }]}
                    onPress={() => router.push(`/class/${booking.classId}`)}
                  >
                    <Image source={{ uri: booking.class.image }} style={styles.classImage} />
                    <View style={styles.bookingContent}>
                      <Text style={[styles.className, { color: colors.text }]}>
                        {booking.class.name}
                      </Text>
                      <View style={styles.gymInfo}>
                        <MapPin size={14} color={colors.textSecondary} />
                        <Text style={[styles.gymName, { color: colors.textSecondary }]}>
                          {booking.class.gymName}
                        </Text>
                      </View>
                      <View style={styles.bookingDetails}>
                        <View style={styles.detailRow}>
                          <Calendar size={14} color={colors.primary} />
                          <Text style={[styles.detailText, { color: colors.text }]}>
                            {new Date(booking.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </Text>
                        </View>
                        <View style={styles.detailRow}>
                          <Clock size={14} color={colors.primary} />
                          <Text style={[styles.detailText, { color: colors.text }]}>
                            {booking.class.duration}min
                          </Text>
                        </View>
                      </View>
                      <View style={styles.trainerInfo}>
                        <Image source={{ uri: booking.class.trainer.avatar }} style={styles.trainerAvatar} />
                        <View style={styles.trainerDetails}>
                          <Text style={[styles.trainerName, { color: colors.text }]}>
                            {booking.class.trainer.name}
                          </Text>
                          <View style={styles.trainerRating}>
                            <Star size={12} color={colors.secondary} fill={colors.secondary} />
                            <Text style={[styles.ratingText, { color: colors.text }]}>
                              {booking.class.trainer.rating}
                            </Text>
                          </View>
                        </View>
                      </View>
                      <TouchableOpacity
                        style={[styles.cancelButton, { borderColor: colors.error }]}
                        onPress={() => handleCancelBooking(booking.id)}
                      >
                        <Text style={[styles.cancelButtonText, { color: colors.error }]}>Cancel</Text>
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {pastBookings.length > 0 && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Past Classes</Text>
                {pastBookings.map((booking) => (
                  <View
                    key={booking.id}
                    style={[styles.bookingCard, { backgroundColor: colors.card }]}
                  >
                    <Image source={{ uri: booking.class.image }} style={styles.classImage} />
                    <View style={styles.bookingContent}>
                      <Text style={[styles.className, { color: colors.text }]}>
                        {booking.class.name}
                      </Text>
                      <View style={styles.gymInfo}>
                        <MapPin size={14} color={colors.textSecondary} />
                        <Text style={[styles.gymName, { color: colors.textSecondary }]}>
                          {booking.class.gymName}
                        </Text>
                      </View>
                      <View style={styles.bookingDetails}>
                        <View style={styles.detailRow}>
                          <Calendar size={14} color={colors.primary} />
                          <Text style={[styles.detailText, { color: colors.text }]}>
                            {new Date(booking.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </Text>
                        </View>
                        <View style={styles.detailRow}>
                          <Clock size={14} color={colors.primary} />
                          <Text style={[styles.detailText, { color: colors.text }]}>
                            {booking.class.duration}min
                          </Text>
                        </View>
                      </View>
                      <View style={styles.statusBadge}>
                        <Text style={[styles.statusText, {
                          color: booking.status === 'completed' ? colors.success : colors.error
                        }]}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </>
        )}
      </ScrollView>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 100,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  browseButton: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  browseButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    marginBottom: 16,
  },
  bookingCard: {
    flexDirection: 'column',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  classImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#E5E7EB',
  },
  bookingContent: {
    flex: 1,
    padding: 16,
  },
  className: {
    fontSize: 18,
    fontWeight: '700' as const,
    marginBottom: 8,
  },
  gymInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  gymName: {
    fontSize: 14,
  },
  bookingDetails: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 14,
    fontWeight: '500' as const,
  },
  trainerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  trainerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
    backgroundColor: '#E5E7EB',
  },
  trainerDetails: {
    flex: 1,
  },
  trainerName: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  trainerRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600' as const,
  },
  cancelButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    width: '100%',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
    textAlign: 'center',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600' as const,
  },
});
