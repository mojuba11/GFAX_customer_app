import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

/**
 * ServiceCard Component
 * @param {string} title - The name of the service (e.g., "Keke")
 * @param {string} iconName - MaterialCommunityIcon name
 * @param {function} onPress - Navigation trigger
 * @param {boolean} isPremium - If true, changes card to Navy/Gold theme
 */
const ServiceCard = ({ title, iconName, onPress, isPremium }) => {
  return (
    <TouchableOpacity 
      style={[styles.card, isPremium && styles.premiumCard]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Small Badge for Premium Services */}
      {isPremium && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>PREMIUM</Text>
        </View>
      )}

      <View style={styles.iconContainer}>
        <MaterialCommunityIcons 
          name={iconName} 
          size={38} 
          color={isPremium ? "#FFD700" : "#FF9800"} 
        />
      </View>

      <Text style={[styles.label, isPremium && styles.premiumLabel]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '47%', // Fits two cards per row with spacing
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    alignItems: 'flex-start',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    // Elevation for Android
    elevation: 2,
  },
  premiumCard: {
    backgroundColor: '#1A237E', // Bricks Navy
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FFD700',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  badgeText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#1A237E',
  },
  iconContainer: {
    backgroundColor: 'rgba(243, 244, 246, 0.5)',
    padding: 10,
    borderRadius: 12,
    marginBottom: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
  },
  premiumLabel: {
    color: '#FFFFFF',
  },
});

export default ServiceCard;