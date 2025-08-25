import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  BackHandler,
} from 'react-native';
import TabBar from '../Tabs/TabBar';

const services = [
  {
    id: 1,
    name: 'Integrated Waste Solution',
    logo: require('../../assets/icons/ISLOGO.png'),
  },
  {
    id: 2,
    name: 'Waste End LTD',
    logo: require('../../assets/icons/LSLOGO.png'),
  },
  {
    id: 3,
    name: 'Street Waste LTD',
    logo: require('../../assets/icons/WELOGO.png'),
  },
];

export default function ServiceScreen({ navigation }) {
  const [selectedId, setSelectedId] = useState(1);
   useEffect(() => {
          const backAction = () => {
            navigation.navigate('Home'); 
            return true; 
          };
      
          const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction
          );
      
          return () => backHandler.remove();
        }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.heading}>Waste Managements in your Region</Text>
            <View style={styles.topLine} />
        <Text style={styles.subheading}>
          Select any waste management service
        </Text>

        {services.map((service) => (
          <TouchableOpacity
            key={service.id}
            style={[
              styles.serviceCard,
              selectedId === service.id && styles.selectedCard,
            ]}
            onPress={() => setSelectedId(service.id)}
            activeOpacity={0.9}
          >
            <Image source={service.logo} style={styles.logo} />
            <Text style={styles.serviceText}>{service.name}</Text>
            <View style={styles.radioCircle}>
              {selectedId === service.id && <View style={styles.selectedDot} />}
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.nextButton} 
        onPress={() => navigation.navigate('Subscription')}>
          <Text style={styles.nextButtonText}>Next</Text>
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
    paddingTop: 60,
  },
  content: {
    flex: 1, 
     justifyContent: 'flex-start',
  },
   topLine: {
    width: '100%',
    height: 1,
    backgroundColor: '#ccc',
    marginBottom: 10,
  },
  heading: {
    fontSize: 18,
    fontFamily: 'Kodchasan-Bold',
    marginBottom: 10,
    textAlign:'center',
  },
  subheading: {
    fontSize: 14,
    fontFamily: 'Kodchasan-Regular',
    marginBottom: 20,
    textAlign:'center',
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
    borderColor: '#eee',
    borderWidth: 1,
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
  },

  selectedCard: {
    borderColor: '#6A5AE0',
    backgroundColor: '#f1efff',
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginRight: 12,
  },
  serviceText: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Kodchasan-Regular',
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#6A5AE0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#6A5AE0',
  },
  nextButton: {
    backgroundColor: '#4B32C3',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 20,
     width: '90%',
  alignSelf: 'center', 
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Kodchasan-Bold',
  },
});
