import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const FoodMenu = ({ navigation }) => {
  const restaurants = [
    { id: 1, name: "Mama Cass Kitchen", rating: "4.5", time: "20-30 min", img: "https://via.placeholder.com/150/1A237E/FFFFFF?text=Mama+Cass" },
    { id: 2, name: "The Bricks Burger", rating: "4.8", time: "15-25 min", img: "https://via.placeholder.com/150/FF9800/FFFFFF?text=Bricks+Burger" }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="chevron-left" size={30} color="#1A237E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Food Delivery</Text>
        <MaterialCommunityIcons name="cart-outline" size={28} color="#1A237E" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {['Pizza', 'Local', 'Burgers', 'Drinks'].map((cat, i) => (
            <TouchableOpacity key={i} style={styles.catItem}>
              <View style={styles.catIcon}><MaterialCommunityIcons name="food" size={24} color="#FF9800" /></View>
              <Text style={styles.catText}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Popular Nearby</Text>
        {restaurants.map(res => (
          <TouchableOpacity key={res.id} style={styles.resCard} onPress={() => navigation.navigate('Checkout')}>
            <Image source={{ uri: res.img }} style={styles.resImage} />
            <View style={styles.resInfo}>
              <Text style={styles.resName}>{res.name}</Text>
              <Text style={styles.resSub}>{res.rating} ⭐ • {res.time}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A237E' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  catScroll: { marginBottom: 25 },
  catItem: { alignItems: 'center', marginRight: 20 },
  catIcon: { backgroundColor: '#F3F4F6', padding: 15, borderRadius: 15 },
  catText: { marginTop: 5, fontSize: 12, fontWeight: '600' },
  resCard: { backgroundColor: '#FFF', borderRadius: 15, marginBottom: 20, elevation: 4, overflow: 'hidden' },
  resImage: { width: '100%', height: 150 },
  resInfo: { padding: 15 },
  resName: { fontSize: 16, fontWeight: 'bold' },
  resSub: { color: '#6B7280', marginTop: 4 }
});

export default FoodMenu;