import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles/styles';

type TabType = 'home' | 'input' | 'view';

interface TabBarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const TabBar: React.FC<TabBarProps> = ({ activeTab, onTabChange }) => {
  return (
    <View style={styles.tabBar}>
      <TouchableOpacity
        style={[styles.tabItem, activeTab === 'home' && styles.activeTab]}
        onPress={() => onTabChange('home')}
      >
        <Text style={[styles.tabText, activeTab === 'home' && styles.activeTabText]}>
          Home
        </Text>
      </TouchableOpacity>
      
      
      <TouchableOpacity
        style={[styles.tabItem, activeTab === 'view' && styles.activeTab]}
        onPress={() => onTabChange('view')}
      >
        <Text style={[styles.tabText, activeTab === 'view' && styles.activeTabText]}>
          View
        </Text>
      </TouchableOpacity>
    </View>
  );
};