import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import ServiceCard from '../components/ServiceCard';

const HomeScreen = ({ navigation }) => {
  
  // Helper function to handle vehicle selection
  const handleVehicleSelect = (type, price, icon) => {
    navigation.navigate('Map', { 
      type: type, 
      basePrice: price, 
      icon: icon 
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.brand}>BRICKS RIDE</Text>
          <Text style={styles.greeting}>Hello, <Text style={styles.name}>Alex!</Text></Text>
          
          <TouchableOpacity 
            style={styles.searchBox} 
            onPress={() => navigation.navigate('Map', { type: 'Standard Ride', basePrice: 1200, icon: 'car' })}
          >
            <MaterialCommunityIcons name="magnify" size={24} color="#FFF" />
            <Text style={{color: '#FFF', marginLeft: 10, fontWeight: '600'}}>Where can we take you?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.body}>
          <Text style={styles.sectionTitle}>Our Services</Text>
          <View style={styles.grid}>
            {/* Pass Specific Data for Keke */}
            <ServiceCard 
              title="Keke" 
              iconName="rickshaw" 
              onPress={() => handleVehicleSelect('Keke', 400, 'rickshaw')} 
            />
            
            {/* Pass Specific Data for Luxury */}
            <ServiceCard 
              title="Luxury Car" 
              iconName="car-limousine" 
              isPremium={true} 
              onPress={() => handleVehicleSelect('Luxury Car', 2500, 'car-limousine')} 
            />
            
            <ServiceCard 
              title="Food" 
              iconName="hamburger" 
              onPress={() => navigation.navigate('FoodMenu')} 
            />
            
            <ServiceCard 
              title="Delivery" 
              iconName="package-variant" 
              onPress={() => alert('Delivery service coming soon!')} 
            />
          </View>

          <Text style={[styles.sectionTitle, { marginTop: 25 }]}>Frequent Destinations</Text>
          
          <TouchableOpacity 
            style={styles.destItem}
            onPress={() => handleVehicleSelect('Standard Ride', 1200, 'car')}
          >
            <MaterialCommunityIcons name="home" size={24} color="#1A237E" style={styles.destIcon} />
            <View>
              <Text style={styles.destName}>Home</Text>
              <Text style={styles.destAddr}>Lekki Phase 1, Lagos</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.destItem}
            onPress={() => handleVehicleSelect('Standard Ride', 1500, 'car')}
          >
            <MaterialCommunityIcons name="briefcase" size={24} color="#FF9800" style={styles.destIcon} />
            <View>
              <Text style={styles.destName}>Office</Text>
              <Text style={styles.destAddr}>Victoria Island, Lagos</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* SOS Button remains accessible but styled clearly */}
      <TouchableOpacity style={styles.sosButton} onPress={() => alert('Emergency Services Contacted')}>
        <MaterialCommunityIcons name="shield-alert" size={30} color="#FFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A237E' },
  header: { padding: 25, paddingTop: 50 },
  brand: { color: '#FFF', fontSize: 18, fontWeight: '900', letterSpacing: 1 },
  greeting: { color: '#FFF', fontSize: 28, marginTop: 10 },
  name: { color: '#FF9800', fontWeight: 'bold' },
  searchBox: { 
    backgroundColor: '#FF9800', 
    padding: 15, 
    borderRadius: 12, 
    flexDirection: 'row', 
    marginTop: 20, 
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  body: { 
    backgroundColor: '#F9FAFB', 
    borderTopLeftRadius: 35, 
    borderTopRightRadius: 35, 
    padding: 25, 
    minHeight: 600, 
    paddingBottom: 100 
  },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  grid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between', 
    marginTop: 15 
  },
  destItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    padding: 15, 
    borderRadius: 15, 
    marginTop: 10, 
    elevation: 2 
  },
  destIcon: { 
    backgroundColor: '#F3F4F6', 
    padding: 10, 
    borderRadius: 10, 
    marginRight: 15 
  },
  destName: { fontWeight: 'bold', fontSize: 16 },
  destAddr: { color: '#6B7280', fontSize: 12 },
  sosButton: { 
    position: 'absolute', 
    bottom: 30, // Adjusted so it doesn't float too high over the Tab Bar
    right: 20, 
    backgroundColor: '#FF9800', 
    width: 60, 
    height: 60, 
    borderRadius: 30, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
  }
});

export default HomeScreen;