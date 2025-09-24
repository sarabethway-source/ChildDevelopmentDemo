import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import * as Progress from 'react-native-progress';

const ProgressTrackingScreen = () => {
  const [noteModalVisible, setNoteModalVisible] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [notes, setNotes] = useState([
    { id: 1, date: '2024-01-15', text: 'Emma said "mama" clearly for the first time!' },
    { id: 2, date: '2024-01-12', text: 'Walked 5 steps without holding onto anything' },
    { id: 3, date: '2024-01-10', text: 'Showed interest in stacking blocks' },
  ]);

  const progressData = [
    { category: 'Language', progress: 0.7, color: '#FF6B6B' },
    { category: 'Motor Skills', progress: 0.8, color: '#4ECDC4' },
    { category: 'Social', progress: 0.6, color: '#45B7D1' },
    { category: 'Cognitive', progress: 0.75, color: '#96CEB4' },
  ];

  const goals = [
    { id: 1, text: 'Say 5 clear words', progress: 0.6, target: '18 months' },
    { id: 2, text: 'Walk steadily', progress: 0.9, target: '15 months' },
    { id: 3, text: 'Follow simple commands', progress: 0.4, target: '18 months' },
  ];

  const addNote = () => {
    if (newNote.trim()) {
      const newNoteObj = {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        text: newNote.trim(),
      };
      setNotes([newNoteObj, ...notes]);
      setNewNote('');
      setNoteModalVisible(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Overall Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Development Overview</Text>
          {progressData.map((item, index) => (
            <View key={index} style={styles.progressItem}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>{item.category}</Text>
                <Text style={styles.progressPercent}>
                  {Math.round(item.progress * 100)}%
                </Text>
              </View>
              <Progress.Bar
                progress={item.progress}
                width={null}
                height={8}
                color={item.color}
                unfilledColor="#E0E0E0"
                borderWidth={0}
                borderRadius={4}
                style={styles.progressBar}
              />
            </View>
          ))}
        </View>

        {/* Goals Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Current Goals</Text>
            <TouchableOpacity>
              <Icon name="add-circle" size={24} color="#6B73FF" />
            </TouchableOpacity>
          </View>
          {goals.map((goal) => (
            <View key={goal.id} style={styles.goalItem}>
              <View style={styles.goalContent}>
                <Text style={styles.goalText}>{goal.text}</Text>
                <Text style={styles.goalTarget}>Target: {goal.target}</Text>
                <View style={styles.goalProgressContainer}>
                  <Progress.Bar
                    progress={goal.progress}
                    width={200}
                    height={6}
                    color="#6B73FF"
                    unfilledColor="#E0E0E0"
                    borderWidth={0}
                    borderRadius={3}
                  />
                  <Text style={styles.goalProgressText}>
                    {Math.round(goal.progress * 100)}%
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Notes & Observations */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Notes & Observations</Text>
            <TouchableOpacity 
              onPress={() => setNoteModalVisible(true)}
              style={styles.addButton}
            >
              <Icon name="add" size={20} color="white" />
            </TouchableOpacity>
          </View>
          {notes.map((note) => (
            <View key={note.id} style={styles.noteItem}>
              <View style={styles.noteDate}>
                <Icon name="event" size={16} color="#666" />
                <Text style={styles.noteDateText}>{formatDate(note.date)}</Text>
              </View>
              <Text style={styles.noteText}>{note.text}</Text>
            </View>
          ))}
        </View>

        {/* Milestones Chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Milestone Timeline</Text>
          <View style={styles.timeline}>
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: '#4CAF50' }]} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>First Steps</Text>
                <Text style={styles.timelineDate}>13 months</Text>
              </View>
            </View>
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: '#4CAF50' }]} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>First Words</Text>
                <Text style={styles.timelineDate}>12 months</Text>
              </View>
            </View>
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: '#FFC107' }]} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Following Commands</Text>
                <Text style={styles.timelineDate}>In Progress</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Add Note Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={noteModalVisible}
        onRequestClose={() => setNoteModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Observation</Text>
            <TextInput
              style={styles.noteInput}
              placeholder="What did you observe today?"
              value={newNote}
              onChangeText={setNewNote}
              multiline={true}
              numberOfLines={4}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setNoteModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton]}
                onPress={addNote}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  section: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  progressItem: {
    marginBottom: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  progressPercent: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6B73FF',
  },
  progressBar: {
    marginBottom: 8,
  },
  goalItem: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  goalContent: {
    flex: 1,
  },
  goalText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  goalTarget: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  goalProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalProgressText: {
    marginLeft: 12,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6B73FF',
  },
  addButton: {
    backgroundColor: '#6B73FF',
    borderRadius: 20,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noteItem: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  noteDate: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  noteDateText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#666',
  },
  noteText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  timeline: {
    paddingLeft: 10,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 16,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  timelineDate: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    padding: 24,
    width: '90%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  noteInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    textAlignVertical: 'top',
    marginBottom: 16,
    minHeight: 100,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  saveButton: {
    backgroundColor: '#6B73FF',
    marginLeft: 8,
  },
  cancelButtonText: {
    color: '#666',
    fontWeight: '500',
  },
  saveButtonText: {
    color: 'white',
    fontWeight: '500',
  },
});

export default ProgressTrackingScreen;
