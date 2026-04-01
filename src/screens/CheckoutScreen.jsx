import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const CheckoutScreen = ({ route, navigation }) => {
  const { type = 'Ride', price = 1200 } = route.params || {};
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1A237E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Trip Summary</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Ride Card */}
        <View style={styles.summaryCard}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons 
              name={type === 'Keke' ? 'rickshaw' : 'car-limousine'} 
              size={40} 
              color="#1A237E" 
            />
          </View>
          <Text style={styles.vehicleName}>{type}</Text>
          <Text style={styles.fareText}>Total Fare: ₦{price}</Text>
        </View>

        {/* Payment Methods */}
        <Text style={styles.sectionTitle}>Payment Method</Text>
        
        <TouchableOpacity 
          style={[styles.paymentOption, paymentMethod === 'Cash' && styles.selectedOption]}
          onPress={() => setPaymentMethod('Cash')}
        >
          <MaterialCommunityIcons name="cash" size={24} color="#4CAF50" />
          <Text style={styles.paymentText}>Cash on Arrival</Text>
          {paymentMethod === 'Cash' && <Ionicons name="checkmark-circle" size={20} color="#1A237E" />}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.paymentOption, paymentMethod === 'Wallet' && styles.selectedOption]}
          onPress={() => setPaymentMethod('Wallet')}
        >
          <MaterialCommunityIcons name="wallet" size={24} color="#FF9800" />
          <Text style={styles.paymentText}>Bricks Wallet (₦5,200.00)</Text>
          {paymentMethod === 'Wallet' && <Ionicons name="checkmark-circle" size={20} color="#1A237E" />}
        </TouchableOpacity>

        {/* Trip Details */}
        <View style={styles.detailsBox}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Pickup</Text>
            <Text style={styles.detailValue}>Lekki Phase 1, Lagos</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Destination</Text>
            <Text style={styles.detailValue}>Victoria Island, Lagos</Text>
          </View>
        </View>
      </ScrollView>

      {/* Final Button */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.payButton}
          onPress={() => alert(`Booking ${type}... Looking for drivers!`)}
        >
          <Text style={styles.payButtonText}>Confirm & Book Ride</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { 
    flexDirection: 'row', justifyContent: 'space-between', 
    padding: 20, paddingTop: 50, backgroundColor: '#FFF' 
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A237E' },
  content: { padding: 20 },
  summaryCard: { 
    backgroundColor: '#FFF', padding: 30, borderRadius: 20, 
    alignItems: 'center', elevation: 3, marginBottom: 30 
  },
  iconCircle: { backgroundColor: '#F3F4F6', padding: 20, borderRadius: 50, marginBottom: 15 },
  vehicleName: { fontSize: 22, fontWeight: 'bold', color: '#111827' },
  fareText: { fontSize: 18, color: '#6B7280', marginTop: 5 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#111827', marginBottom: 15 },
  paymentOption: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', 
    padding: 15, borderRadius: 15, marginBottom: 10, borderWidth: 1, borderColor: '#E5E7EB'
  },
  selectedOption: { borderColor: '#1A237E', backgroundColor: '#F0F2FF' },
  paymentText: { flex: 1, marginLeft: 15, fontSize: 16, fontWeight: '500' },
  detailsBox: { backgroundColor: '#FFF', padding: 20, borderRadius: 15, marginTop: 20 },
  detailRow: { marginVertical: 10 },
  detailLabel: { color: '#6B7280', fontSize: 12, marginBottom: 4 },
  detailValue: { fontSize: 15, fontWeight: '600', color: '#111827' },
  divider: { height: 1, backgroundColor: '#F3F4F6' },
  footer: { padding: 20, backgroundColor: '#FFF', borderTopWidth: 1, borderColor: '#F3F4F6' },
  payButton: { backgroundColor: '#FF9800', padding: 18, borderRadius: 15, alignItems: 'center' },
  payButtonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});

export default CheckoutScreen;