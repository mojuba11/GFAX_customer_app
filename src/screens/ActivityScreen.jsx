import React from 'react';
import { View, Text, StyleSheet, FlatPath, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const ActivityScreen = () => {
  // Mock Data for Ride History
  const rideHistory = [
    { id: '1', type: 'Luxury Car', date: 'Today, 10:30 AM', price: '₦2,500', status: 'Completed', icon: 'car-limousine' },
    { id: '2', type: 'Keke', date: 'Yesterday, 4:15 PM', price: '₦400', status: 'Completed', icon: 'rickshaw' },
    { id: '3', type: 'Keke', date: '12 Mar, 8:00 AM', price: '₦500', status: 'Canceled', icon: 'rickshaw' },
    { id: '4', type: 'Luxury Car', date: '10 Mar, 7:20 PM', price: '₦3,200', status: 'Completed', icon: 'car-limousine' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Activity</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Recent Rides</Text>

        {rideHistory.map((ride) => (
          <TouchableOpacity key={ride.id} style={styles.rideCard}>
            <View style={[styles.iconBox, { backgroundColor: ride.status === 'Canceled' ? '#FEE2E2' : '#F3F4F6' }]}>
              <MaterialCommunityIcons 
                name={ride.icon} 
                size={28} 
                color={ride.status === 'Canceled' ? '#EF4444' : '#1A237E'} 
              />
            </View>

            <View style={styles.rideInfo}>
              <Text style={styles.rideType}>{ride.type}</Text>
              <Text style={styles.rideDate}>{ride.date}</Text>
            </View>

            <View style={styles.priceContainer}>
              <Text style={[styles.price, ride.status === 'Canceled' && styles.canceledPrice]}>
                {ride.price}
              </Text>
              <Text style={[styles.status, { color: ride.status === 'Canceled' ? '#EF4444' : '#10B981' }]}>
                {ride.status}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Empty State for "Scheduled" */}
        <View style={styles.promoCard}>
          <MaterialCommunityIcons name="calendar-clock" size={40} color="#FF9800" />
          <View style={styles.promoTextContainer}>
            <Text style={styles.promoTitle}>Plan your next trip</Text>
            <Text style={styles.promoSubtitle}>Schedule a Keke or Luxury car in advance.</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { padding: 25, paddingTop: 50, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1A237E' },
  content: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 15 },
  rideCard: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', 
    padding: 15, borderRadius: 16, marginBottom: 12, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2
  },
  iconBox: { padding: 12, borderRadius: 12, marginRight: 15 },
  rideInfo: { flex: 1 },
  rideType: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  rideDate: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  priceContainer: { alignItems: 'flex-end' },
  price: { fontSize: 16, fontWeight: 'bold', color: '#1A237E' },
  canceledPrice: { textDecorationLine: 'line-through', color: '#9CA3AF' },
  status: { fontSize: 12, fontWeight: '600', marginTop: 4 },
  promoCard: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF3E0', 
    padding: 20, borderRadius: 16, marginTop: 20, borderStyle: 'dashed', borderWidth: 1, borderColor: '#FF9800' 
  },
  promoTextContainer: { flex: 1, marginLeft: 15 },
  promoTitle: { fontSize: 16, fontWeight: 'bold', color: '#E65100' },
  promoSubtitle: { fontSize: 13, color: '#EF6C00', marginTop: 2 }
});

export default ActivityScreen;