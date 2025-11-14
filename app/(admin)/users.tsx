import { useTheme } from '@/contexts/ThemeContext';
import { User } from '@/types';
import { Search, Shield, UserCheck, UserX, X } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AdminUsers() {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'suspended'>('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [users] = useState<User[]>([
    { id: 'u1', email: 'john@example.com', name: 'John Doe', membershipPlan: 'Pro', role: 'user', status: 'active' },
    { id: 'u2', email: 'jane@example.com', name: 'Jane Smith', membershipPlan: 'Elite', role: 'user', status: 'active' },
    { id: 'u3', email: 'mike@example.com', name: 'Mike Johnson', membershipPlan: 'Basic', role: 'user', status: 'suspended' },
    { id: 'u4', email: 'sarah@example.com', name: 'Sarah Williams', membershipPlan: 'Pro', role: 'admin', status: 'active' },
    { id: 'u5', email: 'alex@example.com', name: 'Alex Brown', membershipPlan: 'Elite', role: 'user', status: 'active' },
  ]);

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [users, searchQuery, filterStatus]);

  const statusColors = {
    active: '#10B981',
    suspended: '#EF4444',
    pending: '#F59E0B',
  } as const;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View style={[styles.searchContainer, { backgroundColor: colors.card }]}>
          <Search size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search users..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        <View style={styles.filterContainer}>
          {(['all', 'active', 'suspended'] as const).map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.filterChip,
                filterStatus === status && { backgroundColor: colors.primary },
                filterStatus !== status && { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 },
              ]}
              onPress={() => setFilterStatus(status)}
            >
              <Text
                style={[
                  styles.filterText,
                  filterStatus === status ? { color: '#FFFFFF' } : { color: colors.text },
                ]}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView style={styles.usersList} showsVerticalScrollIndicator={false}>
        {filteredUsers.map((user) => (
          <TouchableOpacity
            key={user.id}
            style={[styles.userCard, { backgroundColor: colors.card }]}
            onPress={() => setSelectedUser(user)}
            testID={`user-${user.id}`}
          >
            <View style={[styles.avatar, { backgroundColor: `${colors.primary}20` }]}>
              <Text style={[styles.avatarText, { color: colors.primary }]}>
                {user.name.split(' ').map(n => n[0]).join('')}
              </Text>
            </View>
            
            <View style={styles.userInfo}>
              <View style={styles.userHeader}>
                <Text style={[styles.userName, { color: colors.text }]} numberOfLines={1}>
                  {user.name}
                </Text>
                {user.role === 'admin' && (
                  <View style={[styles.adminBadge, { backgroundColor: '#8B5CF620' }]}>
                    <Shield size={12} color="#8B5CF6" />
                  </View>
                )}
              </View>
              <Text style={[styles.userEmail, { color: colors.textSecondary }]} numberOfLines={1}>
                {user.email}
              </Text>
              <View style={styles.userMeta}>
                <Text style={[styles.planText, { color: colors.textSecondary }]}>
                  {user.membershipPlan} Plan
                </Text>
                <View style={[styles.statusDot, { backgroundColor: statusColors[user.status || 'active'] }]} />
                <Text style={[styles.statusText, { color: statusColors[user.status || 'active'] }]}>
                  {user.status || 'active'}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal
        visible={selectedUser !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedUser(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>User Details</Text>
              <TouchableOpacity onPress={() => setSelectedUser(null)}>
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            {selectedUser && (
              <View style={styles.modalBody}>
                <View style={[styles.modalAvatar, { backgroundColor: `${colors.primary}20` }]}>
                  <Text style={[styles.modalAvatarText, { color: colors.primary }]}>
                    {selectedUser.name.split(' ').map(n => n[0]).join('')}
                  </Text>
                </View>

                <Text style={[styles.modalUserName, { color: colors.text }]}>
                  {selectedUser.name}
                </Text>
                <Text style={[styles.modalUserEmail, { color: colors.textSecondary }]}>
                  {selectedUser.email}
                </Text>

                <View style={styles.detailsGrid}>
                  <View style={styles.detailItem}>
                    <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                      Role
                    </Text>
                    <Text style={[styles.detailValue, { color: colors.text }]}>
                      {selectedUser.role || 'user'}
                    </Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                      Status
                    </Text>
                    <Text style={[styles.detailValue, { color: statusColors[selectedUser.status || 'active'] }]}>
                      {selectedUser.status || 'active'}
                    </Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                      Plan
                    </Text>
                    <Text style={[styles.detailValue, { color: colors.text }]}>
                      {selectedUser.membershipPlan}
                    </Text>
                  </View>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: selectedUser.status === 'active' ? '#EF444420' : '#10B98120' }]}
                  >
                    {selectedUser.status === 'active' ? (
                      <>
                        <UserX size={20} color="#EF4444" />
                        <Text style={[styles.actionButtonText, { color: '#EF4444' }]}>
                          Suspend User
                        </Text>
                      </>
                    ) : (
                      <>
                        <UserCheck size={20} color="#10B981" />
                        <Text style={[styles.actionButtonText, { color: '#10B981' }]}>
                          Activate User
                        </Text>
                      </>
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </View>
      </Modal>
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
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  usersList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  userCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700' as const,
  },
  userInfo: {
    flex: 1,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600' as const,
    flex: 1,
  },
  adminBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userEmail: {
    fontSize: 13,
    marginBottom: 8,
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  planText: {
    fontSize: 12,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 24,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
  },
  modalBody: {
    alignItems: 'center',
  },
  modalAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalAvatarText: {
    fontSize: 28,
    fontWeight: '700' as const,
  },
  modalUserName: {
    fontSize: 24,
    fontWeight: '700' as const,
    marginBottom: 4,
  },
  modalUserEmail: {
    fontSize: 14,
    marginBottom: 24,
  },
  detailsGrid: {
    width: '100%',
    gap: 16,
    marginBottom: 24,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600' as const,
    textTransform: 'capitalize',
  },
  actionButtons: {
    width: '100%',
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: '600' as const,
  },
});