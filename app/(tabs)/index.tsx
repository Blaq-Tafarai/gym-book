import { useTheme } from '@/contexts/ThemeContext';
import { useUser } from '@/contexts/UserContext';
import { mockClasses, mockGyms } from '@/mocks/data';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Clock, MapPin, Star, Users } from 'lucide-react-native';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const { colors } = useTheme();
  const { user } = useUser();

  const upcomingClasses = mockClasses.slice(0, 3);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <Text style={styles.greeting}>Hey, {user?.name || 'there'}! 💪</Text>
          <Text style={styles.tagline}>Ready to crush your goals today?</Text>
        </LinearGradient>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Upcoming Classes</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/classes')}>
              <Text style={[styles.seeAll, { color: colors.primary }]}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {upcomingClasses.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.classCard, { backgroundColor: colors.card }]}
              onPress={() => router.push(`/class/${item.id}`)}
              testID={`class-${item.id}`}
            >
              <Image source={{ uri: item.image }} style={styles.classImage} />
              <View style={styles.classInfo}>
                <Text style={[styles.className, { color: colors.text }]} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={[styles.classGym, { color: colors.textSecondary }]} numberOfLines={1}>
                  {item.gymName}
                </Text>
                <View style={styles.classDetails}>
                  <View style={styles.classDetail}>
                    <Clock size={14} color={colors.textSecondary} />
                    <Text style={[styles.classDetailText, { color: colors.textSecondary }]}>
                      {item.duration}min
                    </Text>
                  </View>
                  <View style={styles.classDetail}>
                    <Users size={14} color={colors.textSecondary} />
                    <Text style={[styles.classDetailText, { color: colors.textSecondary }]}>
                      {item.capacity - item.bookedSeats} left
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Gyms</Text>
          </View>
          
          {mockGyms.map((gym) => (
            <TouchableOpacity
              key={gym.id}
              style={[styles.gymCard, { backgroundColor: colors.card }]}
              testID={`gym-${gym.id}`}
            >
              <Image source={{ uri: gym.banner }} style={styles.gymBanner} />
              <View style={styles.gymInfo}>
                <View style={styles.gymHeader}>
                  <Text style={[styles.gymName, { color: colors.text }]} numberOfLines={1}>
                    {gym.name}
                  </Text>
                  <View style={styles.rating}>
                    <Star size={16} color={colors.secondary} fill={colors.secondary} />
                    <Text style={[styles.ratingText, { color: colors.text }]}>{gym.rating}</Text>
                  </View>
                </View>
                <View style={styles.gymLocation}>
                  <MapPin size={14} color={colors.textSecondary} />
                  <Text style={[styles.gymAddress, { color: colors.textSecondary }]} numberOfLines={1}>
                    {gym.address}
                  </Text>
                </View>
                <View style={styles.services}>
                  {gym.services.slice(0, 3).map((service, idx) => (
                    <View key={idx} style={[styles.serviceBadge, { backgroundColor: colors.background }]}>
                      <Text style={[styles.serviceText, { color: colors.textSecondary }]}>{service}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  classCard: {
    flexDirection: 'row',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
  },
  classImage: {
    width: 100,
    height: 100,
    backgroundColor: '#E5E7EB',
  },
  classInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  className: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  classGym: {
    fontSize: 13,
    marginBottom: 8,
  },
  classDetails: {
    flexDirection: 'row',
    gap: 16,
  },
  classDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  classDetailText: {
    fontSize: 12,
  },
  gymCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
  },
  gymBanner: {
    width: '100%',
    height: 140,
    backgroundColor: '#E5E7EB',
  },
  gymInfo: {
    padding: 16,
  },
  gymHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  gymName: {
    fontSize: 18,
    fontWeight: '700' as const,
    flex: 1,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  gymLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  gymAddress: {
    fontSize: 13,
    flex: 1,
  },
  services: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  serviceBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  serviceText: {
    fontSize: 12,
    fontWeight: '500' as const,
  },
});
