import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';

const PersonalizedPlanScreen = () => {
  const [childName, setChildName] = useState('Emma');
  const [childAge, setChildAge] = useState('14 months');
  const [milestones, setMilestones] = useState([
    { id: 1, text: 'Says first words', completed: true, ageRange: '12-18 months' },
    { id: 2, text: 'Walks independently', completed: true, ageRange: '12-15 months' },
    { id: 3, text: 'Points to objects', completed: false, ageRange: '12-18 months' },
    { id: 4, text: 'Follows simple instructions', completed: false, ageRange: '15-18 months' },
    { id: 5, text: 'Drinks from a cup', completed: true, ageRange: '12-24 months' },
  ]);

  const dailyActivities = [
    { id: 1, title: 'Reading Time', description: 'Read colorful picture books together', duration: '15 min' },
    { id: 2, title: 'Sensory Play', description: 'Explore different textures with safe objects', duration: '20 min' },
    { id: 3, title: 'Music & Movement', description: 'Dance and sing to simple songs', duration: '10 min' },
    { id: 4, title: 'Outdoor Walk', description: 'Fresh air and new sights for development', duration: '30 min' },
  ];

  const toggleMilestone = (id) => {
    setMilestones(prev => 
      prev.map(milestone => 
        milestone.id === id 
          ? { ...milestone, completed: !milestone.completed }
          : milestone
      )
    );
  };

  const editChild = () => {
    Alert.alert('Edit Child Info', 'Feature coming soon!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Child Header */}
        <View style={styles.childHeader}>
          <View style={styles.childAvatar}>
            <Icon name="child-care" size={40} color="#6B73FF" />
          </View>
          <View style={styles.childInfo}>
            <Text style={styles.childName}>{childName}</Text>
            <Text style={styles.childAge}>{childAge} old</Text>
          </View>
          <TouchableOpacity onPress={editChild} style={styles.editButton}>
            <Icon name="edit" size={20} color="#6B73FF" />
          </TouchableOpacity>
        </View>

        {/* Milestones Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Developmental Milestones</Text>
          {milestones.map((milestone) => (
            <TouchableOpacity 
              key={milestone.id}
              style={styles.milestoneItem}
              onPress={() => toggleMilestone(milestone.id)}
            >
              <View style={styles.milestoneLeft}>
                <Icon 
                  name={milestone.completed ? 'check-circle' : 'radio-button-unchecked'} 
                  size={24} 
                  color={milestone.completed ? '#4CAF50' : '#ccc'} 
                />
                <View style={styles.milestoneText}>
                  <Text style={[styles.milestoneTitle, milestone.completed && styles.completedText]}>
                    {milestone.text}
                  </Text>
                  <Text style={styles.ageRange}>{milestone.ageRange}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Daily Activities Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Activities</Text>
          {dailyActivities.map((activity) => (
            <View key={activity.id} style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Icon name="play-circle-fill" size={20} color="#6B73FF" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>{activity.title}</Text>
                <Text style={styles.activityDescription}>{activity.description}</Text>
                <Text style={styles.activityDuration}>{activity.duration}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Customization Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Customize Plan</Text>
          <TouchableOpacity style={styles.customButton}>
            <Icon name="tune" size={20} color="#6B73FF" />
            <Text style={styles.customButtonText}>Adjust Activities</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.customButton}>
            <Icon name="schedule" size={20} color="#6B73FF" />
            <Text style={styles.customButtonText}>Set Routine Times</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  childHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  childAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E8EAFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  childInfo: {
    flex: 1,
    marginLeft: 16,
  },
  childName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  childAge: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  editButton: {
    padding: 8,
  },
  section: {
    backgroundColor: 'white',
    margin: 16,
    marginTop: 0,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  milestoneItem: {
    marginBottom: 16,
  },
  milestoneLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  milestoneText: {
    marginLeft: 12,
    flex: 1,
  },
  milestoneTitle: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#666',
  },
  ageRange: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  activityIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  activityDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  activityDuration: {
    fontSize: 12,
    color: '#6B73FF',
    marginTop: 4,
    fontWeight: '500',
  },
  customButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 12,
  },
  customButtonText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});

export default PersonalizedPlanScreen;
