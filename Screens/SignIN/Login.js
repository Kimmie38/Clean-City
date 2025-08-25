import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  BackHandler,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function Login() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hidePassword, setHidePassword] = useState(true);

   useEffect(() => {
          const backAction = () => {
            navigation.navigate('SignUp'); 
            return true; 
          };
      
          const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction
          );
      
          return () => backHandler.remove();
        }, [navigation]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.formWrapper}>
          <Text style={styles.title}>Log In</Text>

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
            <TouchableOpacity onPress={() => console.log('Forgot Password pressed')}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

          <TouchableOpacity style={styles.button}
           onPress={() => navigation.navigate('Home')}     >
            <Text style={styles.buttonText}>Log In</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={styles.signupText}>
            Don’t have an account? <Text style={styles.signupLink}>Sign Up</Text>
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
    paddingTop: 80,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Kodchasan-Bold',
    marginBottom: 30,
    color: '#000',
  },
  input: {
    backgroundColor: '#eeeaf5',
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 16,
    fontFamily: 'Kodchasan-Regular',
    fontSize: 15,
    color: '#000',
    height: 52,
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
  forgotText: {
  alignSelf: 'flex-end',
  color: '#4b32c3',
  fontFamily: 'Kodchasan-Bold',
  fontSize: 14,
  marginBottom: 16,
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
  signupText: {
    textAlign: 'center',
    fontFamily: 'Kodchasan-Regular',
    fontSize: 14,
    color: '#000',
    marginBottom: 20,
  },
  signupLink: {
    color: '#4b32c3',
    fontFamily: 'Kodchasan-Bold',
  },
});
