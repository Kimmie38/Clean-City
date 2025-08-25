import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TabBar from '../Tabs/TabBar';

export default function PickupScreen({ navigation }) {
  const [binLevel, setBinLevel] = useState(20);
  const intervalRef = useRef(null);
  const isFull = binLevel >= 80;

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setBinLevel((prev) => {
        const next = Math.min(prev + 1, 100);
        return next;
      });
    }, 2000);

    return () => clearInterval(intervalRef.current);
  }, []);
  useEffect(() => {
    if (binLevel >= 100 && intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  }, [binLevel]);

  return (
    <View style={styles.container}>
     <View style={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.8}
        >
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Waste Pickup</Text>
      </View>
      <View style={styles.logoSection}>
        <View style={styles.logoWrapper}>
          <Image
            source={require('../../assets/icons/ISLOGO.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.companyName}>Integrated Waste Solution</Text>
      </View>
      <View style={styles.statusBox}>
        <Text style={styles.statusLabel}>Bin Status</Text>
        <Text style={[styles.statusValue, { color: isFull ? '#D11A2A' : '#4B32C3' }]}>
          {isFull ? 'Full' : 'Not Full'} ({binLevel}%)
        </Text>
      </View>
      <TouchableOpacity
        style={[
          styles.orderButton,
          isFull ? styles.buttonActive : styles.buttonDisabled,
        ]}
        disabled={!isFull}
        onPress={() => {
          if (isFull) {
            navigation.navigate('ConfirmPickup'); 
          }
        }}
      >
        <Text style={styles.orderButtonText}>Order Pickup</Text>
      </TouchableOpacity>
      </View>

      <TabBar navigation={navigation} current="Service" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
    content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EDE6E6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 30,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: 'Kodchasan-Bold',
    color: '#000',
    textAlign:'center',
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 40,
  },
  logoWrapper: {
    width: 100,
    height: 100,
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  logo: {
    width: 60,
    height: 60,
  },
  companyName: {
    fontSize: 16,
    fontFamily: 'Kodchasan-Regular',
    color: '#000',
  },
  statusBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    marginHorizontal: 20,
    marginTop: 40,
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    borderColor: '#eee',
    borderWidth: 1,
  },
  statusLabel: {
    fontSize: 14,
    fontFamily: 'Kodchasan-Regular',
    color: '#000',
  },
  statusValue: {
    fontSize: 14,
    fontFamily: 'Kodchasan-Bold',
    color: '#4B32C3',
  },
  orderButton: {
    backgroundColor: '#4B32C3',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    width: '60%',
    marginTop: 'auto',
    marginBottom: 20,
    width:'97%' ,
    alignSelf: 'center',
  },
  buttonActive: {
    backgroundColor: '#4B32C3',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  orderButtonText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Kodchasan-Bold',
  },
});
