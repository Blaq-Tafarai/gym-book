import { useTheme } from '@/contexts/ThemeContext';
import { mockClasses } from '@/mocks/data';
import { FitnessClass } from '@/types';
import { Clock, Edit2, Plus, Search, Trash2, Users as UsersIcon, X } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AdminClasses() {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedClass, setSelectedClass] = useState<FitnessClass | null>(null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  const filteredClasses = useMemo(() => {
    return mockClasses.filter(cls => 
      cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.gymName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View style={[styles.searchContainer, { backgroundColor: colors.card }]}>
          <Search size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search classes..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={() => setShowAddModal(true)}
          testID="add-class-button"
        >
          <Plus size={24} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add Class</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.classList} showsVerticalScrollIndicator={false}>
        {filteredClasses.map((classItem) => (
          <TouchableOpacity
            key={classItem.id}
            style={[styles.classCard, { backgroundColor: colors.card }]}
            onPress={() => setSelectedClass(classItem)}
            testID={`class-${classItem.id}`}
          >
            <View style={styles.classHeader}>
              <View style={styles.classInfo}>
                <Text style={[styles.className, { color: colors.text }]} numberOfLines={1}>
                  {classItem.name}
                </Text>
                <Text style={[styles.classGym, { color: colors.textSecondary }]} numberOfLines={1}>
                  {classItem.gymName}
                </Text>
              </View>
              <View style={[styles.typeBadge, { backgroundColor: `${colors.primary}20` }]}>
                <Text style={[styles.typeText, { color: colors.primary }]}>
                  {classItem.type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </Text>
              </View>
            </View>

            <View style={styles.trainerSection}>
              <View style={[styles.trainerAvatar, { backgroundColor: `${colors.secondary}20` }]}>
                <Text style={[styles.trainerInitial, { color: colors.secondary }]}>
                  {classItem.trainer.name.split(' ').map(n => n[0]).join('')}
                </Text>
              </View>
              <Text style={[styles.trainerName, { color: colors.textSecondary }]}>
                {classItem.trainer.name}
              </Text>
            </View>

            <View style={styles.classStats}>
              <View style={styles.stat}>
                <Clock size={16} color={colors.textSecondary} />
                <Text style={[styles.statText, { color: colors.textSecondary }]}>
                  {classItem.duration}min
                </Text>
              </View>
              <View style={styles.stat}>
                <UsersIcon size={16} color={colors.textSecondary} />
                <Text style={[styles.statText, { color: colors.textSecondary }]}>
                  {classItem.bookedSeats}/{classItem.capacity}
                </Text>
              </View>
              <Text style={[styles.dateText, { color: colors.textSecondary }]}>
                {new Date(classItem.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </Text>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: `${colors.primary}20` }]}
                onPress={(e) => {
                  e.stopPropagation();
                }}
              >
                <Edit2 size={16} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: '#EF444420' }]}
                onPress={(e) => {
                  e.stopPropagation();
                }}
              >
                <Trash2 size={16} color="#EF4444" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal
        visible={selectedClass !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedClass(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Class Details</Text>
              <TouchableOpacity onPress={() => setSelectedClass(null)}>
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            {selectedClass && (
              <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
                <Text style={[styles.modalClassName, { color: colors.text }]}>
                  {selectedClass.name}
                </Text>
                <Text style={[styles.modalDescription, { color: colors.textSecondary }]}>
                  {selectedClass.description}
                </Text>

                <View style={styles.detailsSection}>
                  <View style={styles.detailRow}>
                    <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                      Gym
                    </Text>
                    <Text style={[styles.detailValue, { color: colors.text }]}>
                      {selectedClass.gymName}
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                      Trainer
                    </Text>
                    <Text style={[styles.detailValue, { color: colors.text }]}>
                      {selectedClass.trainer.name}
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                      Duration
                    </Text>
                    <Text style={[styles.detailValue, { color: colors.text }]}>
                      {selectedClass.duration} minutes
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                      Capacity
                    </Text>
                    <Text style={[styles.detailValue, { color: colors.text }]}>
                      {selectedClass.capacity} seats
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                      Booked
                    </Text>
                    <Text style={[styles.detailValue, { color: colors.text }]}>
                      {selectedClass.bookedSeats} / {selectedClass.capacity}
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                      Available
                    </Text>
                    <Text style={[styles.detailValue, { color: '#10B981' }]}>
                      {selectedClass.capacity - selectedClass.bookedSeats} seats
                    </Text>
                  </View>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      <Modal
        visible={showAddModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Add New Class</Text>
              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              <Text style={[styles.formLabel, { color: colors.text }]}>
                Class Name
              </Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
                placeholder="e.g., Morning Yoga"
                placeholderTextColor={colors.textSecondary}
              />

              <Text style={[styles.formLabel, { color: colors.text }]}>
                Description
              </Text>
              <TextInput
                style={[styles.textArea, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
                placeholder="Class description..."
                placeholderTextColor={colors.textSecondary}
                multiline
                numberOfLines={4}
              />

              <TouchableOpacity
                style={[styles.submitButton, { backgroundColor: colors.primary }]}
                onPress={() => setShowAddModal(false)}
              >
                <Text style={styles.submitButtonText}>Create Class</Text>
              </TouchableOpacity>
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
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    marginBottom: 16,
  },
  addButtonText: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: '#FFFFFF',
  },
  classList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  classCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  classInfo: {
    flex: 1,
  },
  className: {
    fontSize: 16,
    fontWeight: '600' as const,
    marginBottom: 4,
  },
  classGym: {
    fontSize: 13,
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600' as const,
  },
  trainerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  trainerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trainerInitial: {
    fontSize: 12,
    fontWeight: '700' as const,
  },
  trainerName: {
    fontSize: 13,
  },
  classStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 12,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
  },
  dateText: {
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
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
  modalClassName: {
    fontSize: 22,
    fontWeight: '700' as const,
    marginBottom: 8,
  },
  modalDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  detailsSection: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600' as const,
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
  submitButton: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  submitButtonText: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: '#FFFFFF',
  },
});