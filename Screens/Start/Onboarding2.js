import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Onboarding2() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require('../../assets/images/Onboarding4.jpg')} 
      style={styles.background}
      imageStyle={{ resizeMode: 'cover' }}
    >
      <View style={styles.overlay}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Easily Request Waste Pickup</Text>
          <Text style={styles.subtitle}>
            Connect with trusted waste collection services near you and schedule pickups effortlessly.
          </Text>
        </View>

        
        <View style={styles.footerRow}>
         <View style={styles.dots}>
        <View style={styles.dot} />                      
        <View style={[styles.dot, styles.activeDot]} />  
        <View style={styles.dot} />                      
        </View>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Onboarding3')}
          >
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 60,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  textContainer: {
    marginBottom: 30,
  },
  title: {
    fontSize: 22,
    fontFamily:'Kodchasan-Bold',
    color: '#fff',
    marginBottom: 10,
    textAlign:'center',
  },
  subtitle: {
  fontSize: 14,
  color: '#fff',
  lineHeight: 20,
  textAlign: 'center', 
  fontFamily: 'Kodchasan-Regular',
  paddingHorizontal: 10, 
},
    footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dots: {
    flexDirection: 'row',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'white',
    marginHorizontal: 4,
    opacity: 0.4,
  },
  activeDot: {
    opacity: 1,
    backgroundColor: '#5B3EFF',
  },
  button: {
    backgroundColor: '#5B3EFF',
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontFamily: 'SF-Pro',
  },
});