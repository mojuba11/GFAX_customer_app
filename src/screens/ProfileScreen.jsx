import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  TouchableOpacity, 
  ScrollView, 
  Alert 
} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

const ProfileScreen = ({ navigation }) => {

  // Function to handle Logout with a confirmation alert
  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out of Bricks Ride?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Log Out", 
          style: "destructive",
          onPress: () => {
            // This resets the navigation stack so the user can't go "back" into the app
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          } 
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.imageContainer}>
            <View style={styles.profileImage}>
              <MaterialCommunityIcons name="account" size={60} color="#1A237E" />
            </View>
            <TouchableOpacity style={styles.editIcon}>
              <MaterialCommunityIcons name="camera" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.userName}>Alex Johnson</Text>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={16} color="#FF9800" />
            <Text style={styles.ratingText}>4.8 Rating</Text>
          </View>
        </View>

        {/* Wallet & Stats Section */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>124</Text>
            <Text style={styles.statLabel}>Rides</Text>
          </View>
          <View style={[styles.statItem, styles.statBorder]}>
            <Text style={styles.statValue}>₦5,200</Text>
            <Text style={styles.statLabel}>Wallet</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Years</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          <ProfileMenuItem 
            icon="wallet-outline" 
            title="Payment Methods" 
            subtitle="Visa •••• 4242" 
          />
          <ProfileMenuItem 
            icon="shield-check-outline" 
            title="Safety Settings" 
            subtitle="Trusted contacts, Emergency SOS" 
          />
          <ProfileMenuItem 
            icon="map-marker-outline" 
            title="Saved Places" 
            subtitle="Home, Office, Gym" 
          />
          <ProfileMenuItem 
            icon="bell-outline" 
            title="Notifications" 
            subtitle="Offers, Trip updates" 
          />
          <ProfileMenuItem 
            icon="help-circle-outline" 
            title="Support" 
            subtitle="Get help with your trips" 
          />
        </View>

        {/* Logout Button - UPDATED */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <MaterialCommunityIcons name="logout" size={24} color="#EF4444" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
        
        <Text style={styles.versionText}>Bricks Ride v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

// Internal Helper Component for Menu Items
const ProfileMenuItem = ({ icon, title, subtitle }) => (
  <TouchableOpacity style={styles.menuItem}>
    <View style={styles.menuIconContainer}>
      <MaterialCommunityIcons name={icon} size={24} color="#1A237E" />
    </View>
    <View style={styles.menuTextContainer}>
      <Text style={styles.menuTitle}>{title}</Text>
      <Text style={styles.menuSubtitle}>{subtitle}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { alignItems: 'center', paddingVertical: 30, backgroundColor: '#FFF' },
  imageContainer: { position: 'relative', marginBottom: 15 },
  profileImage: { 
    width: 100, height: 100, borderRadius: 50, 
    backgroundColor: '#F3F4F6', justifyContent: 'center', 
    alignItems: 'center', borderWidth: 3, borderColor: '#1A237E' 
  },
  editIcon: { 
    position: 'absolute', bottom: 0, right: 0, 
    backgroundColor: '#FF9800', padding: 8, borderRadius: 20, 
    borderWidth: 2, borderColor: '#FFF' 
  },
  userName: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
  ratingBadge: { 
    flexDirection: 'row', alignItems: 'center', 
    backgroundColor: '#FFF7ED', paddingHorizontal: 12, 
    paddingVertical: 4, borderRadius: 20, marginTop: 8 
  },
  ratingText: { marginLeft: 5, fontWeight: '600', color: '#EA580C' },
  statsRow: { 
    flexDirection: 'row', backgroundColor: '#FFF', 
    paddingVertical: 20, borderTopWidth: 1, 
    borderBottomWidth: 1, borderColor: '#F3F4F6' 
  },
  statItem: { flex: 1, alignItems: 'center' },
  statBorder: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#F3F4F6' },
  statValue: { fontSize: 18, fontWeight: 'bold', color: '#1A237E' },
  statLabel: { fontSize: 12, color: '#6B7280', marginTop: 4 },
  menuContainer: { marginTop: 20, backgroundColor: '#FFF', paddingHorizontal: 20 },
  menuItem: { 
    flexDirection: 'row', alignItems: 'center', 
    paddingVertical: 18, borderBottomWidth: 1, 
    borderBottomColor: '#F3F4F6' 
  },
  menuIconContainer: { 
    width: 42, height: 42, backgroundColor: '#F0F2FF', 
    borderRadius: 12, justifyContent: 'center', alignItems: 'center' 
  },
  menuTextContainer: { flex: 1, marginLeft: 15 },
  menuTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  menuSubtitle: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  logoutButton: { 
    flexDirection: 'row', alignItems: 'center', 
    justifyContent: 'center', marginTop: 40, 
    padding: 15, marginHorizontal: 20,
    backgroundColor: '#FEE2E2', borderRadius: 15
  },
  logoutText: { color: '#EF4444', fontWeight: 'bold', marginLeft: 10, fontSize: 16 },
  versionText: { textAlign: 'center', color: '#9CA3AF', fontSize: 12, marginVertical: 30 }
});

export default ProfileScreen;