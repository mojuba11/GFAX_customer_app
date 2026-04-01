import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const MapScreen = ({ route, navigation }) => {
  // 1. Receive data from HomeScreen (with fallback defaults)
  const { 
    type = 'Ride', 
    basePrice = 1200, 
    iconName = 'car' 
  } = route.params || {};

  return (
    <View style={styles.container}>
      {/* 2. Real Interactive Map */}
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: 6.4654, // Lagos (Lekki area)
          longitude: 3.4064,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
      >
        {/* Mock Marker for Driver */}
        <Marker
          coordinate={{ latitude: 6.4680, longitude: 3.4090 }}
          title="Nearby Driver"
        >
          <View style={styles.markerCircle}>
             <MaterialCommunityIcons name={iconName} size={20} color="white" />
          </View>
        </Marker>
      </MapView>

      {/* 3. Floating Back Button */}
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#1A237E" />
      </TouchableOpacity>

      {/* 4. Bottom Detail Sheet */}
      <View style={styles.bottomSheet}>
        <View style={styles.handle} />
        
        <View style={styles.infoRow}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons name={iconName} size={32} color="#1A237E" />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.vehicleType}>{type}</Text>
            <Text style={styles.eta}>Arriving in 4 mins</Text>
          </View>
          <Text style={styles.priceTag}>₦{basePrice}</Text>
        </View>

        <TouchableOpacity 
          style={styles.confirmButton}
          onPress={() => navigation.navigate('Checkout', { type, price: basePrice })}
        >
          <Text style={styles.confirmText}>Confirm {type}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: '100%', height: '100%' },
  backButton: {
    position: 'absolute', top: 50, left: 20,
    backgroundColor: 'white', padding: 12, borderRadius: 30,
    elevation: 5, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 5,
  },
  markerCircle: {
    backgroundColor: '#1A237E', padding: 8, borderRadius: 20,
    borderWidth: 2, borderColor: 'white'
  },
  bottomSheet: {
    position: 'absolute', bottom: 0, width: '100%',
    backgroundColor: 'white', borderTopLeftRadius: 30, borderTopRightRadius: 30,
    padding: 20, paddingBottom: 40,
    elevation: 20, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 10,
  },
  handle: {
    width: 40, height: 5, backgroundColor: '#E0E0E0',
    alignSelf: 'center', borderRadius: 5, marginBottom: 20
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  iconContainer: { 
    backgroundColor: '#F3F4F6', padding: 12, borderRadius: 15 
  },
  textContainer: { flex: 1, marginLeft: 15 },
  vehicleType: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  eta: { color: '#6B7280', fontSize: 14, marginTop: 2 },
  priceTag: { fontSize: 22, fontWeight: 'bold', color: '#1A237E' },
  confirmButton: {
    backgroundColor: '#FF9800', padding: 18,
    borderRadius: 15, alignItems: 'center',
  },
  confirmText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});

export default MapScreen;