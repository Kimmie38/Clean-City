import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TabBar from '../Tabs/TabBar'; 

export default function PaymentSuccessScreen({ navigation }) {
  const handleDone = () => {
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.successCircle}>
          <Ionicons name="checkmark" size={48} color="white" />
        </View>

        <Text style={styles.successText}>Payment Successful</Text>
        <Text style={styles.subText}>Your payment has been confirmed.</Text>
      </View>
      <TouchableOpacity style={styles.doneButton} onPress={() => navigation.navigate('PickUp')}>
        <Text style={styles.doneButtonText}>Done</Text>
        </TouchableOpacity>
      <TabBar navigation={navigation} current="Service" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },
  content: {
    alignItems: 'center',
    marginTop: 200,
  },
  successCircle: {
    backgroundColor: '#2EE2AC',
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  successText: {
    fontSize: 18,
    fontFamily:'Kodchasan-Bold',
    color: '#000',
    marginTop: 16,
    textAlign: 'center',
  },
  subText: {
    fontSize: 14,
    color: '#666',
    marginTop: 6,
    textAlign: 'center',
    fontFamily:'Kodchasan-Regular',
  },
  doneButton: {
     backgroundColor: '#4B32C3',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    width: '60%',
    marginTop: 'auto',
    marginBottom: 20,
    width:'95%' ,
    alignSelf: 'center',
  },
  doneButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily:'Kodchasan-Bold',
  },
});
