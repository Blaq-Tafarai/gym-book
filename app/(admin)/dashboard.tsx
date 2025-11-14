import { useTheme } from '@/contexts/ThemeContext';
import { AdminStats } from '@/types';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Calendar, CheckCircle, DollarSign, TrendingUp, Users, XCircle } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const cardWidth = (width - 60) / 2;

export default function AdminDashboard() {
  const { colors } = useTheme();
  
  const [stats] = useState<AdminStats>({
    totalUsers: 1247,
    activeMembers: 892,
    totalRevenue: 478920,
    upcomingClasses: 38,
    todayBookings: 156,
    cancelledToday: 12,
  });

  const [revenueData] = useState([
    { month: 'Jan', amount: 45000 },
    { month: 'Feb', amount: 52000 },
    { month: 'Mar', amount: 48000 },
    { month: 'Apr', amount: 63000 },
    { month: 'May', amount: 71000 },
    { month: 'Jun', amount: 67000 },
  ]);

  const maxRevenue = useMemo(() => Math.max(...revenueData.map(d => d.amount)), [revenueData]);

  const statCards = [
    { id: 1, title: 'Total Users', value: stats.totalUsers.toLocaleString(), icon: Users, color: colors.primary, change: '+12.5%' },
    { id: 2, title: 'Active Members', value: stats.activeMembers.toLocaleString(), icon: CheckCircle, color: '#10B981', change: '+8.2%' },
    { id: 3, title: 'Total Revenue', value: `₹${(stats.totalRevenue / 1000).toFixed(0)}K`, icon: DollarSign, color: '#F59E0B', change: '+15.3%' },
    { id: 4, title: 'Today Bookings', value: stats.todayBookings.toLocaleString(), icon: Calendar, color: '#8B5CF6', change: '+5.1%' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <Text style={styles.greeting}>Admin Dashboard</Text>
          <Text style={styles.tagline}>Monitor and manage your fitness center</Text>
        </LinearGradient>

        <View style={styles.statsGrid}>
          {statCards.map((stat) => (
            <View
              key={stat.id}
              style={[styles.statCard, { backgroundColor: colors.card, width: cardWidth }]}
            >
              <View style={[styles.iconBox, { backgroundColor: `${stat.color}20` }]}>
                <stat.icon size={24} color={stat.color} />
              </View>
              <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
              <Text style={[styles.statTitle, { color: colors.textSecondary }]}>{stat.title}</Text>
              <Text style={[styles.statChange, { color: stat.color }]}>{stat.change}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Revenue Trend</Text>
          <View style={[styles.chartCard, { backgroundColor: colors.card }]}>
            <View style={styles.chart}>
              {revenueData.map((item, index) => {
                const barHeight = (item.amount / maxRevenue) * 120;
                return (
                  <View key={index} style={styles.barContainer}>
                    <View style={styles.barWrapper}>
                      <LinearGradient
                        colors={[colors.primary, colors.secondary]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0, y: 1 }}
                        style={[styles.bar, { height: barHeight }]}
                      />
                    </View>
                    <Text style={[styles.barLabel, { color: colors.textSecondary }]}>{item.month}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity
              style={[styles.actionCard, { backgroundColor: colors.card }]}
              testID="action-add-class"
              onPress={() => router.push('/(admin)/classes')}
            >
              <View style={[styles.actionIcon, { backgroundColor: `${colors.primary}20` }]}>
                <Calendar size={28} color={colors.primary} />
              </View>
              <Text style={[styles.actionTitle, { color: colors.text }]}>Add Class</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionCard, { backgroundColor: colors.card }]}
              testID="action-send-notification"
              onPress={() => router.push('/(admin)/notifications')}
            >
              <View style={[styles.actionIcon, { backgroundColor: '#10B98120' }]}>
                <TrendingUp size={28} color="#10B981" />
              </View>
              <Text style={[styles.actionTitle, { color: colors.text }]}>Send Notification</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Today&apos;s Summary</Text>
          <View style={[styles.summaryCard, { backgroundColor: colors.card }]}>
            <View style={styles.summaryRow}>
              <View style={styles.summaryItem}>
                <CheckCircle size={20} color="#10B981" />
                <View style={styles.summaryText}>
                  <Text style={[styles.summaryValue, { color: colors.text }]}>
                    {stats.todayBookings}
                  </Text>
                  <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
                    Bookings
                  </Text>
                </View>
              </View>
              
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              
              <View style={styles.summaryItem}>
                <XCircle size={20} color="#EF4444" />
                <View style={styles.summaryText}>
                  <Text style={[styles.summaryValue, { color: colors.text }]}>
                    {stats.cancelledToday}
                  </Text>
                  <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>
                    Cancelled
                  </Text>
                </View>
              </View>
            </View>
          </View>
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 12,
  },
  statCard: {
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700' as const,
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 8,
  },
  statChange: {
    fontSize: 12,
    fontWeight: '600' as const,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    marginBottom: 16,
  },
  chartCard: {
    padding: 20,
    borderRadius: 16,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barWrapper: {
    width: '70%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  bar: {
    width: '100%',
    borderRadius: 8,
    minHeight: 20,
  },
  barLabel: {
    fontSize: 11,
    marginTop: 8,
    fontWeight: '500' as const,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  actionIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600' as const,
    textAlign: 'center',
  },
  summaryCard: {
    padding: 20,
    borderRadius: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  summaryText: {
    flex: 1,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: '700' as const,
    marginBottom: 2,
  },
  summaryLabel: {
    fontSize: 13,
  },
  divider: {
    width: 1,
    height: 40,
    marginHorizontal: 16,
  },
});