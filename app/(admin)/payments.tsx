import { useTheme } from '@/contexts/ThemeContext';
import { PaymentRecord } from '@/types';
import { CreditCard, Download, Search, Smartphone, TrendingUp, Wallet as WalletIcon } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AdminPayments() {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('all');

  const [payments] = useState<PaymentRecord[]>([
    {
      id: 'pay1',
      userId: 'u1',
      userName: 'John Doe',
      amount: 2499,
      type: 'membership',
      paymentMethod: 'upi',
      status: 'completed',
      date: new Date('2024-01-15'),
      planId: 'p2',
    },
    {
      id: 'pay2',
      userId: 'u2',
      userName: 'Jane Smith',
      amount: 1000,
      type: 'wallet_topup',
      paymentMethod: 'card',
      status: 'completed',
      date: new Date('2024-01-14'),
    },
    {
      id: 'pay3',
      userId: 'u3',
      userName: 'Mike Johnson',
      amount: 999,
      type: 'membership',
      paymentMethod: 'netbanking',
      status: 'completed',
      date: new Date('2024-01-14'),
      planId: 'p1',
    },
    {
      id: 'pay4',
      userId: 'u4',
      userName: 'Sarah Williams',
      amount: 500,
      type: 'booking',
      paymentMethod: 'wallet',
      status: 'completed',
      date: new Date('2024-01-13'),
    },
    {
      id: 'pay5',
      userId: 'u5',
      userName: 'Alex Brown',
      amount: 2499,
      type: 'membership',
      paymentMethod: 'upi',
      status: 'pending',
      date: new Date('2024-01-13'),
      planId: 'p2',
    },
    {
      id: 'pay6',
      userId: 'u1',
      userName: 'John Doe',
      amount: 500,
      type: 'refund',
      paymentMethod: 'upi',
      status: 'completed',
      date: new Date('2024-01-12'),
    },
  ]);

  const filteredPayments = useMemo(() => {
    return payments.filter(payment => {
      const matchesSearch = payment.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          payment.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'all' || payment.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [payments, searchQuery, filterType]);

  const totalRevenue = useMemo(() => {
    return payments
      .filter(p => p.status === 'completed' && p.type !== 'refund')
      .reduce((sum, p) => sum + p.amount, 0);
  }, [payments]);

  const statusColors = {
    completed: '#10B981',
    pending: '#F59E0B',
    failed: '#EF4444',
  } as const;

  const paymentMethodIcons = {
    upi: Smartphone,
    card: CreditCard,
    netbanking: TrendingUp,
    wallet: WalletIcon,
  } as const;

  const filters = ['all', 'membership', 'wallet_topup', 'booking', 'refund'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View style={[styles.revenueCard, { backgroundColor: colors.primary }]}>
          <Text style={styles.revenueLabel}>Total Revenue</Text>
          <Text style={styles.revenueValue}>${totalRevenue.toLocaleString()}</Text>
          <Text style={styles.revenueSubtext}>+15.3% from last month</Text>
        </View>

        <View style={[styles.searchContainer, { backgroundColor: colors.card }]}>
          <Search size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search transactions..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterChip,
                filterType === filter && { backgroundColor: colors.primary },
                filterType !== filter && { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 },
              ]}
              onPress={() => setFilterType(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  filterType === filter ? { color: '#FFFFFF' } : { color: colors.text },
                ]}
              >
                {filter === 'all' ? 'All' : filter.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={[styles.exportButton, { backgroundColor: colors.card, borderColor: colors.border }]}
          testID="export-button"
        >
          <Download size={18} color={colors.text} />
          <Text style={[styles.exportText, { color: colors.text }]}>Export CSV</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.paymentsList} showsVerticalScrollIndicator={false}>
        {filteredPayments.map((payment) => {
          const PaymentMethodIcon = paymentMethodIcons[payment.paymentMethod];
          
          return (
            <View
              key={payment.id}
              style={[styles.paymentCard, { backgroundColor: colors.card }]}
            >
              <View style={styles.paymentHeader}>
                <View style={[styles.iconContainer, { backgroundColor: `${colors.primary}20` }]}>
                  <PaymentMethodIcon size={20} color={colors.primary} />
                </View>
                <View style={styles.paymentInfo}>
                  <Text style={[styles.userName, { color: colors.text }]} numberOfLines={1}>
                    {payment.userName}
                  </Text>
                  <Text style={[styles.paymentId, { color: colors.textSecondary }]} numberOfLines={1}>
                    {payment.id}
                  </Text>
                </View>
                <View style={styles.amountContainer}>
                  <Text style={[styles.amount, { color: payment.type === 'refund' ? '#EF4444' : colors.text }]}>
                    {payment.type === 'refund' ? '-' : '+'}${payment.amount}
                  </Text>
                </View>
              </View>

              <View style={styles.paymentMeta}>
                <View style={[styles.typeBadge, { backgroundColor: `${colors.primary}15` }]}>
                  <Text style={[styles.typeText, { color: colors.primary }]}>
                    {payment.type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </Text>
                </View>
                <Text style={[styles.dateText, { color: colors.textSecondary }]}>
                  {payment.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </Text>
                <View style={styles.statusContainer}>
                  <View style={[styles.statusDot, { backgroundColor: statusColors[payment.status] }]} />
                  <Text style={[styles.statusText, { color: statusColors[payment.status] }]}>
                    {payment.status}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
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
  },
  revenueCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  revenueLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  revenueValue: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  revenueSubtext: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 12,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
  },
  filterContainer: {
    maxHeight: 50,
    marginBottom: 16,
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
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
    marginBottom: 16,
  },
  exportText: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  paymentsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  paymentCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  paymentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  paymentInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600' as const,
    marginBottom: 2,
  },
  paymentId: {
    fontSize: 12,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 18,
    fontWeight: '700' as const,
  },
  paymentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600' as const,
  },
  dateText: {
    fontSize: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginLeft: 'auto',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600' as const,
    textTransform: 'capitalize',
  },
});