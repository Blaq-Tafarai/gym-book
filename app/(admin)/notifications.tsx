import { useTheme } from '@/contexts/ThemeContext';
import { AdminNotification } from '@/types';
import { CheckCircle, Clock, Plus, Send, UserCheck, Users, X } from 'lucide-react-native';
import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AdminNotifications() {
  const { colors } = useTheme();
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [notificationType, setNotificationType] = useState<'all' | 'specific' | 'group'>('all');
  const [title, setTitle] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [notifications] = useState<AdminNotification[]>([
    {
      id: 'n1',
      title: 'New Yoga Class Added',
      message: 'Join our morning yoga session starting next week!',
      type: 'all',
      status: 'sent',
      createdAt: new Date('2024-01-15'),
    },
    {
      id: 'n2',
      title: 'Membership Renewal Reminder',
      message: 'Your membership expires in 7 days. Renew now to continue enjoying our facilities.',
      type: 'group',
      targetGroup: 'expiring_soon',
      status: 'sent',
      createdAt: new Date('2024-01-14'),
    },
    {
      id: 'n3',
      title: 'Gym Maintenance Notice',
      message: 'The gym will be closed this Sunday for maintenance.',
      type: 'all',
      status: 'scheduled',
      scheduledDate: new Date('2024-01-20'),
      createdAt: new Date('2024-01-13'),
    },
    {
      id: 'n4',
      title: 'Special Offer',
      message: 'Get 20% off on annual membership. Limited time offer!',
      type: 'all',
      status: 'draft',
      createdAt: new Date('2024-01-12'),
    },
  ]);

  const statusColors = {
    draft: '#6B7280',
    scheduled: '#F59E0B',
    sent: '#10B981',
  } as const;

  const statusIcons = {
    draft: Clock,
    scheduled: Clock,
    sent: CheckCircle,
  } as const;

  const handleCreate = () => {
    console.log('Creating notification:', { title, message, type: notificationType });
    setShowCreateModal(false);
    setTitle('');
    setMessage('');
    setNotificationType('all');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.createButton, { backgroundColor: colors.primary }]}
          onPress={() => setShowCreateModal(true)}
          testID="create-notification"
        >
          <Plus size={20} color="#FFFFFF" />
          <Text style={styles.createButtonText}>Create Notification</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.notificationsList} showsVerticalScrollIndicator={false}>
        {notifications.map((notification) => {
          const StatusIcon = statusIcons[notification.status];
          
          return (
            <View
              key={notification.id}
              style={[styles.notificationCard, { backgroundColor: colors.card }]}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.iconContainer, { backgroundColor: `${statusColors[notification.status]}20` }]}>
                  <StatusIcon size={20} color={statusColors[notification.status]} />
                </View>
                <View style={styles.headerInfo}>
                  <Text style={[styles.notificationTitle, { color: colors.text }]} numberOfLines={1}>
                    {notification.title}
                  </Text>
                  <View style={styles.typeRow}>
                    {notification.type === 'all' ? (
                      <Users size={12} color={colors.textSecondary} />
                    ) : (
                      <UserCheck size={12} color={colors.textSecondary} />
                    )}
                    <Text style={[styles.typeText, { color: colors.textSecondary }]}>
                      {notification.type === 'all' ? 'All Users' : notification.type === 'specific' ? 'Specific Users' : 'Group'}
                    </Text>
                  </View>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: `${statusColors[notification.status]}20` }]}>
                  <Text style={[styles.statusText, { color: statusColors[notification.status] }]}>
                    {notification.status}
                  </Text>
                </View>
              </View>

              <Text style={[styles.notificationMessage, { color: colors.textSecondary }]} numberOfLines={2}>
                {notification.message}
              </Text>

              <View style={styles.cardFooter}>
                <Text style={[styles.dateText, { color: colors.textSecondary }]}>
                  Created: {notification.createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </Text>
                {notification.scheduledDate && (
                  <Text style={[styles.scheduledText, { color: colors.primary }]}>
                    Scheduled: {notification.scheduledDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </Text>
                )}
              </View>

              {notification.status === 'draft' && (
                <TouchableOpacity
                  style={[styles.sendButton, { backgroundColor: `${colors.primary}20` }]}
                >
                  <Send size={16} color={colors.primary} />
                  <Text style={[styles.sendButtonText, { color: colors.primary }]}>
                    Send Now
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </ScrollView>

      <Modal
        visible={showCreateModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCreateModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Create Notification</Text>
              <TouchableOpacity onPress={() => setShowCreateModal(false)}>
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              <Text style={[styles.formLabel, { color: colors.text }]}>
                Title
              </Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
                placeholder="Notification title..."
                placeholderTextColor={colors.textSecondary}
                value={title}
                onChangeText={setTitle}
              />

              <Text style={[styles.formLabel, { color: colors.text }]}>
                Message
              </Text>
              <TextInput
                style={[styles.textArea, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
                placeholder="Notification message..."
                placeholderTextColor={colors.textSecondary}
                value={message}
                onChangeText={setMessage}
                multiline
                numberOfLines={4}
              />

              <Text style={[styles.formLabel, { color: colors.text }]}>
                Target Audience
              </Text>
              <View style={styles.typeSelector}>
                {(['all', 'specific', 'group'] as const).map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.typeOption,
                      notificationType === type && { backgroundColor: colors.primary },
                      notificationType !== type && { backgroundColor: colors.background, borderColor: colors.border, borderWidth: 1 },
                    ]}
                    onPress={() => setNotificationType(type)}
                  >
                    <Text
                      style={[
                        styles.typeOptionText,
                        notificationType === type ? { color: '#FFFFFF' } : { color: colors.text },
                      ]}
                    >
                      {type === 'all' ? 'All Users' : type === 'specific' ? 'Specific Users' : 'Group'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.draftButton, { backgroundColor: colors.background, borderColor: colors.border }]}
                  onPress={() => {
                    console.log('Saving draft');
                    setShowCreateModal(false);
                  }}
                >
                  <Text style={[styles.draftButtonText, { color: colors.text }]}>Save Draft</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.submitButton, { backgroundColor: colors.primary }]}
                  onPress={handleCreate}
                >
                  <Send size={16} color="#FFFFFF" />
                  <Text style={styles.submitButtonText}>Send Now</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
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
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    marginBottom: 16,
  },
  createButtonText: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: '#FFFFFF',
  },
  notificationsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  notificationCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 15,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  typeText: {
    fontSize: 12,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600' as const,
    textTransform: 'capitalize',
  },
  notificationMessage: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
  },
  scheduledText: {
    fontSize: 12,
    fontWeight: '600' as const,
  },
  sendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
    marginTop: 12,
  },
  sendButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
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
    height: '80%',
    borderRadius: 24,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
  },
  modalBody: {
    flex: 1,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    fontSize: 15,
    borderWidth: 1,
  },
  textArea: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    fontSize: 15,
    borderWidth: 1,
    height: 100,
    textAlignVertical: 'top',
  },
  typeSelector: {
    gap: 8,
  },
  typeOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  typeOptionText: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  draftButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  draftButtonText: {
    fontSize: 15,
    fontWeight: '600' as const,
  },
  submitButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 6,
  },
  submitButtonText: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: '#FFFFFF',
  },
});