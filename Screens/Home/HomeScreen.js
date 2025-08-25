import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Image, Animated, Easing } from 'react-native';
import TabBar from '../Tabs/TabBar';

export default function HomeScreen({ navigation }) {
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -10,
          duration: 1500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Home</Text>
      <View style={styles.topLine} />
      <Text style={styles.label}>Bin Fill Level</Text>
      <Text style={styles.percentage}>85%</Text>
      <View style={styles.binWrapper}>
        <View style={styles.shadowCircle} />
        <Animated.Image
          source={require('../../assets/images/BinImage.jpg')}
          style={[styles.binImage, { transform: [{ translateY: floatAnim }] }]}
          resizeMode="contain"
        />
      </View>
      <View style={styles.batteryContainer}>
        <Image
          source={require('../../assets/icons/battery.png')}
          style={styles.batteryIcon}
        />
        <Text style={styles.batteryLabel}>Bin Battery %</Text>
        <Text style={styles.batteryValue}>85%</Text>
      </View>

      <TabBar navigation={navigation} current="Home" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingTop: 50,
    justifyContent: 'space-between',
  },
  header: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'Kodchasan-Bold',
    marginBottom: 10,
  },
  topLine: {
    width: '100%',
    height: 1,
    backgroundColor: '#ccc',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    color: '#333',
    fontFamily: 'Kodchasan-Bold',
  },
  percentage: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 4,
    marginBottom: 20,
    fontFamily: 'Kodchasan-Bold',
  },
  binWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    position: 'relative',
  },
  shadowCircle: {
    position: 'absolute',
    bottom: 0,
    width: 140,
    height: 30,
    borderRadius: 70,
    backgroundColor: '#000',
    opacity: 0.15,
    zIndex: 1,
  },
  binImage: {
    width: 400,
    height: 400,
    zIndex: 2,
  },
  batteryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  batteryIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  batteryLabel: {
    fontSize: 18,
    fontFamily: 'Kodchasan-Bold',
    
  },
  batteryValue: {
    fontSize: 22,
    color: 'black',
    marginLeft: 100,
    fontWeight: 'bold',
    fontFamily: 'Kodchasan-Bold',
  },
});
