import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Checkbox from 'expo-checkbox'; 
import TabBar from '../Tabs/TabBar';

export default function PaymentScreen({ navigation }) {
  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [saveCard, setSaveCard] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>

        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}
            style={styles.backButton}>
            <Ionicons name="chevron-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Payment information</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.topLine} />

        <View style={styles.cardContainer}>
          <View style={styles.tab}>
            <Ionicons name="card-outline" size={16} color="#000" />
            <Text style={styles.tabText}>  Credit/Debit Card</Text>
          </View>

          <Text style={styles.label}>Cardholders Name</Text>
          <TextInput
            style={styles.input}
            value={cardholderName}
            onChangeText={setCardholderName}
            placeholder="John Doe"
            placeholderTextColor="#888"
          />

          <Text style={styles.label}>Card Number</Text>
          <TextInput
            style={styles.input}
            value={cardNumber}
            onChangeText={setCardNumber}
            placeholder="3232 4450 1234 6050"
            keyboardType="numeric"
            placeholderTextColor="#888"
          />

          <Text style={styles.label}>Expiration Date</Text>
          <TextInput
            style={styles.input}
            value={expirationDate}
            onChangeText={setExpirationDate}
            placeholder="12/28/2027"
            placeholderTextColor="#888"
          />

          <Text style={styles.label}>CVV</Text>
          <TextInput
            style={styles.input}
            value={cvv}
            onChangeText={setCvv}
            placeholder="276"
            keyboardType="numeric"
            placeholderTextColor="#888"
          />

          <View style={styles.checkboxContainer}>
            <Checkbox
              value={saveCard}
              onValueChange={setSaveCard}
              color={saveCard ? '#2D00F7' : undefined}
            />
            <Text style={styles.checkboxLabel}>Save card information</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.payButton}
        onPress={() => navigation.navigate('PaymentSplash')}>
          <Text style={styles.payButtonText}>Pay now</Text>
        </TouchableOpacity>

        <View style={{ height: 80 }} />
      </ScrollView>
      <TabBar navigation={navigation} current="Service" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    padding: 16, 
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  headerTitle: { fontSize: 16, fontWeight: '600' },
  cardContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 16,
  },
    topLine: {
    width: '100%',
    height: 1,
    backgroundColor: '#ccc',
    marginBottom: 15,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    textAlign:'center',
  },
  tabText: { fontSize: 14, fontWeight: '500' },
  label: { 
    fontSize: 14,
     color: '#333',
      marginTop: 10, 
      marginBottom: 4,
      fontFamily:'Kodchasan-Bold',
    },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    fontFamily:'Kodchasan-Regular',
  },
  backButton: {
  width: 30,
  height: 30,
  borderRadius: 18,
  backgroundColor: '#EDE6E6',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 10,

  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 4,
  elevation: 5,
},
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  checkboxLabel: { marginLeft: 8, fontSize: 14, color: '#333' },
  payButton: {
    backgroundColor: '#3624B8',
    borderRadius: 10,
    paddingVertical: 14,
    marginTop: 24,
    alignItems: 'center',
  },
  payButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
