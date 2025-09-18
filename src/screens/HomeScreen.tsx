import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native'; // Remove ScrollView
import { baseStyles, homeScreenStyles } from '../styles/styles';
import { PersonalInfo } from '../types/PersonalInfo';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';

interface HomeScreenProps {
  personalInfo: PersonalInfo[];
  onNavigateToInput: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ personalInfo, onNavigateToInput }) => {
  return (
    <View style={baseStyles.container}>
      {/* Hero Section */}
      <View style={homeScreenStyles.hero}>
        <Ionicons name="shield-checkmark" size={48} color="#2d6a4f" style={homeScreenStyles.heroIcon} />
        <Text style={homeScreenStyles.heroTitle}>Welcome to Personal Info Manager</Text>
        <Text style={homeScreenStyles.heroSubtitle}>
          Securely store and manage your personal information with ease.
        </Text>
      </View>

      {/* Feature Grid */}
      <View style={homeScreenStyles.featureGrid}>
        <View style={homeScreenStyles.featureItem}>
          <MaterialIcons name="person-add-alt-1" size={32} color="#40916c" />
          <Text style={homeScreenStyles.featureText}>Add & Edit Profiles</Text>
        </View>
        <View style={homeScreenStyles.featureItem}>
          <FontAwesome5 name="eye" size={28} color="#40916c" />
          <Text style={homeScreenStyles.featureText}>Quick View</Text>
        </View>
        <View style={homeScreenStyles.featureItem}>
          <Ionicons name="lock-closed" size={32} color="#40916c" />
          <Text style={homeScreenStyles.featureText}>Private & Secure</Text>
        </View>
        <View style={homeScreenStyles.featureItem}>
          <MaterialIcons name="devices" size={32} color="#40916c" />
          <Text style={homeScreenStyles.featureText}>Modern UI</Text>
        </View>
      </View>

      {/* Stats Card */}
      <View style={homeScreenStyles.statsCard}>
        <Text style={homeScreenStyles.statsText}>
          <FontAwesome5 name="users" size={18} color="#2d6a4f" />
          {' '}{personalInfo.length} {personalInfo.length === 1 ? 'Profile' : 'Profiles'}
        </Text>
        <TouchableOpacity
          style={homeScreenStyles.actionButton}
          onPress={onNavigateToInput}
        >
          <Text style={homeScreenStyles.actionButtonText}>
            {personalInfo.length > 0 ? 'Add New Profile' : 'Create Your First Profile'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};