import React, { useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Verification = ({ navigation }) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputs = useRef([]);

  const handleChange = (text, index) => {
    if (text.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputs.current[index + 1].focus();
    }
  };

  const handleBackspace = (index) => {
    if (otp[index] === '' && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length === 4) {
      
    } else {
      Alert.alert('Error', 'Please enter the full 4-digit code.');
    }
  };

  const handleResend = () => {

    Alert.alert('Resent', 'OTP has been resent to your email.');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </TouchableOpacity>

      <Text style={styles.title}>Verify Code</Text>
      <Text style={styles.subtitle}>
        please enter the code we sent to the email
        {'\n'}<Text style={styles.email}>example@gmail.com</Text>
      </Text>

      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => (inputs.current[index] = ref)}
            style={styles.otpInput}
            keyboardType="numeric"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={({ nativeEvent }) =>
              nativeEvent.key === 'Backspace' ? handleBackspace(index) : null
            }
          />
        ))}
      </View>

      <Text style={styles.resendText}>
        Didn’t receive any OTP{' '}
        <Text style={styles.resendLink} onPress={handleResend}>
          Resend code
        </Text>
      </Text>

      <TouchableOpacity style={styles.verifyButton}onPress={() => navigation.navigate('Home')}>
        <Text style={styles.verifyButtonText}>Verify</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Verification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 24,
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    padding: 8,
    borderRadius: 100,
    backgroundColor: '#f1f1f1',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginTop: 12,
    lineHeight: 20,
  },
  email: {
    color: '#000',
    fontWeight: '500',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    paddingHorizontal: 20,
  },
  otpInput: {
    width: 50,
    height: 50,
    backgroundColor: '#f6f6f6',
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 18,
  },
  resendText: {
    textAlign: 'center',
    fontSize: 13,
    color: '#555',
    marginTop: 20,
  },
  resendLink: {
    color: '#3B28CC',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  verifyButton: {
    marginTop: 30,
    backgroundColor: '#3B28CC',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  verifyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
