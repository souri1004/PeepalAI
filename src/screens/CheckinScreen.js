import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SafeView from '../components/SafeView';

export default function CheckinScreen() {
  const [mood, setMood] = useState('Good');
  const [energy, setEnergy] = useState('High');

  return (
    <SafeView>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>P</Text>
          </View>
          <Text style={styles.appName}>PeepalAI</Text>
        </View>
        <TouchableOpacity style={styles.avatarContainer}>
          <Text style={styles.avatarText}>A</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Daily Check-in Card */}
        <View style={styles.checkinCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
            <Text style={styles.cardTitle}>Daily Check-in</Text>
          </View>
          
          <Text style={styles.checkinStatus}>Completed</Text>
          <Text style={styles.checkinTime}>Today at 8:30 AM</Text>
          
          <View style={styles.moodEnergySection}>
            <Text style={styles.sectionLabel}>How are you feeling today?</Text>
            
            <View style={styles.moodSection}>
              <Text style={styles.moodLabel}>Mood</Text>
              <View style={styles.moodOptions}>
                {['Poor', 'Fair', 'Good', 'Great'].map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.moodOption,
                      mood === option && styles.moodOptionSelected
                    ]}
                    onPress={() => setMood(option)}
                  >
                    <Text style={[
                      styles.moodOptionText,
                      mood === option && styles.moodOptionTextSelected
                    ]}>
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.energySection}>
              <Text style={styles.energyLabel}>Energy Level</Text>
              <View style={styles.energyOptions}>
                {['Low', 'Medium', 'High', 'Very High'].map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.energyOption,
                      energy === option && styles.energyOptionSelected
                    ]}
                    onPress={() => setEnergy(option)}
                  >
                    <Text style={[
                      styles.energyOptionText,
                      energy === option && styles.energyOptionTextSelected
                    ]}>
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Quick Health Questions */}
        <View style={styles.questionsCard}>
          <Text style={styles.questionsTitle}>Quick Health Check</Text>
          
          <View style={styles.questionItem}>
            <Text style={styles.questionText}>Did you take all your medications today?</Text>
            <View style={styles.questionButtons}>
              <TouchableOpacity style={styles.questionButton}>
                <Text style={styles.questionButtonText}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.questionButton, styles.questionButtonNo]}>
                <Text style={styles.questionButtonText}>No</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.questionItem}>
            <Text style={styles.questionText}>Any unusual symptoms today?</Text>
            <View style={styles.questionButtons}>
              <TouchableOpacity style={styles.questionButton}>
                <Text style={styles.questionButtonText}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.questionButton, styles.questionButtonYes]}>
                <Text style={styles.questionButtonText}>Yes</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.questionItem}>
            <Text style={styles.questionText}>Did you exercise today?</Text>
            <View style={styles.questionButtons}>
              <TouchableOpacity style={styles.questionButton}>
                <Text style={styles.questionButtonText}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.questionButton, styles.questionButtonNo]}>
                <Text style={styles.questionButtonText}>No</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton}>
          <Text style={styles.submitButtonText}>Submit Check-in</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  appName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  checkinCard: {
    backgroundColor: '#E8F5E8',
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginLeft: 12,
  },
  checkinStatus: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 4,
  },
  checkinTime: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  moodEnergySection: {
    marginTop: 16,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  moodSection: {
    marginBottom: 20,
  },
  moodLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  moodOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  moodOption: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  moodOptionSelected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  moodOptionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  moodOptionTextSelected: {
    color: '#fff',
  },
  energySection: {
    marginBottom: 20,
  },
  energyLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  energyOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  energyOption: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  energyOptionSelected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  energyOptionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  energyOptionTextSelected: {
    color: '#fff',
  },
  questionsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  questionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 20,
  },
  questionItem: {
    marginBottom: 20,
  },
  questionText: {
    fontSize: 16,
    color: '#1a1a1a',
    marginBottom: 12,
  },
  questionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  questionButton: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  questionButtonYes: {
    backgroundColor: '#E8F5E8',
    borderColor: '#4CAF50',
  },
  questionButtonNo: {
    backgroundColor: '#FFEBEE',
    borderColor: '#F44336',
  },
  questionButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1a1a1a',
  },
  submitButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
}); 