import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function SignUP() {
  const navigation = useNavigation();
  const [binId, setBinId] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hidePassword, setHidePassword] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.formWrapper}>
          <Text style={styles.title}>Sign Up</Text>

          <TextInput
            style={styles.input}
            placeholder="Bin ID"
            placeholderTextColor="#666"
            value={binId}
            onChangeText={setBinId}
          />
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#666"
            value={username}
            onChangeText={setUsername}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

                <View style={styles.passwordContainer}>
        <TextInput
            style={styles.passwordInput}
            placeholder="Password"
            placeholderTextColor="#666"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={hidePassword}
        />
        <TouchableOpacity onPress={() => setHidePassword(!hidePassword)}>
            <Ionicons
            name={hidePassword ? 'eye-off' : 'eye'}
            size={22}
            color="#555"
            style={styles.eyeIcon}
            />
        </TouchableOpacity>
        </View>

          <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Verification')}
      >
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginText}>
            Already have an account? <Text style={styles.loginLink}>Log In</Text>
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  formWrapper: {
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Kodchasan-Bold',
    marginBottom: 30,
    color: '#000',
  },
  input: {
    backgroundColor: '#eeeaf5',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 16,
    fontFamily: 'Kodchasan-Regular',
    fontSize: 15,
    color: '#000',
  },
  passwordContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#eeeaf5',
  borderRadius: 10,
  paddingHorizontal: 16,
  marginBottom: 16,
  height: 52, 
},
passwordInput: {
  flex: 1,
  fontFamily: 'Kodchasan-Regular',
  fontSize: 15,
  color: '#000',
},
  eyeIcon: {
    marginLeft: 8,
  },
  button: {
    backgroundColor: '#4b32c3',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontFamily: 'Kodchasan-Bold',
    fontSize: 16,
  },
  loginText: {
    textAlign: 'center',
    fontFamily: 'Kodchasan-Regular',
    fontSize: 14,
    color: '#000',
    marginBottom: 20,
  },
  loginLink: {
    color: '#4b32c3',
    fontFamily: 'Kodchasan-Bold',
  },
});

