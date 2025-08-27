import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SafeView from '../components/SafeView';

export default function HomeScreen() {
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
        {/* User Information Card */}
        <View style={styles.userCard}>
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400' }}
            style={styles.userCardBackground}
            imageStyle={styles.userCardBackgroundImage}
          >
            <View style={styles.userCardContent}>
              <View style={styles.userInfo}>
                <View style={styles.userAvatar}>
                  <Ionicons name="person" size={40} color="#fff" />
                </View>
                <View style={styles.userDetails}>
                  <Text style={styles.userName}>Ramesh Sharma</Text>
                  <Text style={styles.userConditions}>Age 72 - Diabetes - Hypertension</Text>
                </View>
              </View>
              
              <View style={styles.userCardActions}>
                <TouchableOpacity style={styles.premiumButton}>
                  <Text style={styles.premiumButtonText}>Premium Plan</Text>
                </TouchableOpacity>
                
                <View style={styles.scheduleSection}>
                  <TouchableOpacity style={styles.scheduleButton}>
                    <Ionicons name="calendar" size={16} color="#fff" />
                    <Text style={styles.scheduleButtonText}>Schedule Visit</Text>
                  </TouchableOpacity>
                  <View style={styles.statusIndicator}>
                    <View style={styles.statusDot} />
                    <Text style={styles.statusText}>All systems normal</Text>
                  </View>
                </View>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* Daily Check-in Section */}
        <View style={styles.checkinCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
            <Text style={styles.cardTitle}>Daily Check-in</Text>
          </View>
          <Text style={styles.checkinStatus}>Completed</Text>
          <Text style={styles.checkinTime}>Today at 8:30 AM</Text>
          <Text style={styles.checkinSummary}>Mood: Good • Energy: High</Text>
        </View>

        {/* Vital Signs Section */}
        <View style={styles.vitalSignsCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="pulse" size={24} color="#2196F3" />
            <Text style={styles.cardTitle}>Vital Signs</Text>
          </View>
          
          <View style={styles.vitalSignsList}>
            <View style={styles.vitalSignItem}>
              <Text style={styles.vitalSignLabel}>Heart Rate</Text>
              <Text style={styles.vitalSignValue}>78 bpm</Text>
            </View>
            <View style={styles.vitalSignItem}>
              <Text style={styles.vitalSignLabel}>Blood Pressure</Text>
              <Text style={styles.vitalSignValue}>125/82</Text>
            </View>
            <View style={styles.vitalSignItem}>
              <Text style={styles.vitalSignLabel}>Oxygen</Text>
              <Text style={styles.vitalSignValue}>97%</Text>
            </View>
          </View>
          
          <View style={styles.trendSection}>
            <Ionicons name="trending-up" size={16} color="#4CAF50" />
            <Text style={styles.trendText}>Trending normal</Text>
          </View>
        </View>

        {/* Medications Section */}
        <View style={styles.medicationsCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="medical" size={24} color="#FF9800" />
            <Text style={styles.cardTitle}>Medications</Text>
          </View>
          
          <Text style={styles.medicationProgressTitle}>Today's Progress</Text>
          
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
              <View style={styles.progressRemaining} />
            </View>
          </View>
          
          <Text style={styles.medicationCount}>3 of 4 medications taken</Text>
          <Text style={styles.pendingDose}>Evening dose pending</Text>
        </View>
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
  userCard: {
    marginTop: 20,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  userCardBackground: {
    width: '100%',
    height: 160,
  },
  userCardBackgroundImage: {
    borderRadius: 16,
    opacity: 0.1,
  },
  userCardContent: {
    flex: 1,
    backgroundColor: 'rgba(33, 150, 243, 0.95)',
    padding: 20,
    justifyContent: 'space-between',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  userConditions: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  userCardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  premiumButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  premiumButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  scheduleSection: {
    alignItems: 'flex-end',
  },
  scheduleButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    marginBottom: 8,
  },
  scheduleButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginRight: 6,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
  },
  checkinCard: {
    backgroundColor: '#E8F5E8',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  vitalSignsCard: {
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
  medicationsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    marginBottom: 20,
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
    marginBottom: 8,
  },
  checkinSummary: {
    fontSize: 14,
    color: '#666',
  },
  vitalSignsList: {
    marginBottom: 16,
  },
  vitalSignItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  vitalSignLabel: {
    fontSize: 16,
    color: '#666',
  },
  vitalSignValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  trendSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    fontSize: 14,
    color: '#4CAF50',
    marginLeft: 6,
    fontWeight: '500',
  },
  medicationProgressTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
  progressBarContainer: {
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  progressFill: {
    flex: 3,
    backgroundColor: '#2196F3',
    borderRadius: 4,
  },
  progressRemaining: {
    flex: 1,
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  medicationCount: {
    fontSize: 16,
    color: '#1a1a1a',
    marginBottom: 4,
  },
  pendingDose: {
    fontSize: 14,
    color: '#FF9800',
    fontWeight: '500',
  },
}); 