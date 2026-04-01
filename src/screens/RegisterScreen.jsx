import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView 
} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

const RegisterScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.inner} showsVerticalScrollIndicator={false}>
          
          {/* Back Button */}
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={28} color="#1A237E" />
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Join the Bricks Ride community today</Text>
          </View>

          <View style={styles.form}>
            {/* Full Name */}
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="account-outline" size={22} color="#6B7280" />
              <TextInput 
                style={styles.input} 
                placeholder="Full Name" 
                value={fullName} 
                onChangeText={setFullName}
              />
            </View>

            {/* Email */}
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="email-outline" size={22} color="#6B7280" />
              <TextInput 
                style={styles.input} 
                placeholder="Email Address" 
                value={email} 
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Phone Number */}
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="phone-outline" size={22} color="#6B7280" />
              <Text style={styles.prefix}>+234</Text>
              <TextInput 
                style={styles.input} 
                placeholder="Phone Number" 
                value={phone} 
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="lock-outline" size={22} color="#6B7280" />
              <TextInput 
                style={styles.input} 
                placeholder="Password" 
                value={password} 
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <Text style={styles.termsText}>
              By signing up, you agree to our 
              <Text style={styles.linkText}> Terms of Service </Text> 
              and <Text style={styles.linkText}> Privacy Policy</Text>.
            </Text>

            <TouchableOpacity 
              style={styles.registerBtn} 
              onPress={() => navigation.replace('MainTabs')}
            >
              <Text style={styles.registerBtnText}>Sign Up</Text>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLink}>Log In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  inner: { padding: 25, paddingTop: 40 },
  backBtn: { marginBottom: 20 },
  header: { marginBottom: 30 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#1A237E' },
  subtitle: { color: '#6B7280', fontSize: 16, marginTop: 5 },
  form: { marginTop: 10 },
  inputContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F3F4F6', 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 15 
  },
  prefix: { marginLeft: 10, fontWeight: 'bold', color: '#1A237E' },
  input: { flex: 1, marginLeft: 10, fontSize: 16 },
  termsText: { 
    textAlign: 'center', 
    color: '#6B7280', 
    fontSize: 13, 
    lineHeight: 20, 
    marginVertical: 20 
  },
  linkText: { color: '#1A237E', fontWeight: 'bold' },
  registerBtn: { 
    backgroundColor: '#FF9800', // Orange for primary action on white bg
    padding: 18, 
    borderRadius: 12, 
    alignItems: 'center', 
    elevation: 3 
  },
  registerBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 25, marginBottom: 40 },
  footerText: { color: '#6B7280' },
  loginLink: { color: '#1A237E', fontWeight: 'bold' }
});

export default RegisterScreen;