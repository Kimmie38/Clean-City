import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import TabBar from '../Tabs/TabBar';

export default function PickupPendingScreen({ navigation }) {
  const spinAnim = useRef(new Animated.Value(0)).current;
  const [showDoneButton, setShowDoneButton] = useState(false);

  useEffect(() => {
    Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
    const timer = setTimeout(() => {
      setShowDoneButton(true);
    }, 100000);

    return () => clearTimeout(timer);
  }, []);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.progressContainer}>
          <View style={styles.progressRow}>
            <View style={styles.step}>
              <View style={styles.stepCircleActive} />
              <Text style={styles.stepLabelActive}>pickup{'\n'}ordered</Text>
            </View>
            <View style={styles.lineActive} />
            <View style={styles.step}>
              <View style={styles.stepCircleActive} />
              <Text style={styles.stepLabelActive}>pickup{'\n'}pending</Text>
            </View>
            <View style={styles.line} />
            <View style={styles.step}>
              <View style={styles.stepCircle} />
              <Text style={styles.stepLabel}>pickup{'\n'}Done</Text>
            </View>
          </View>
        </View>
        <View style={styles.spinnerContainer}>
          <Animated.View style={{ transform: [{ rotate: spin }] }}>
            <ActivityIndicator size={100} color="#4B32C3" />
          </Animated.View>
          <Text style={styles.spinnerText}>We are on the way to get your trash</Text>
        </View>
        {showDoneButton && (
          <TouchableOpacity
            style={styles.doneButton}
            onPress={() => navigation.navigate('PickupDone')}
          >
            <Text style={styles.doneButtonText}>Pickup</Text>
          </TouchableOpacity>
        )}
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
  progressContainer: {
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  step: {
    alignItems: 'center',
  },
  stepCircleActive: {
    width: 18,
    height: 18,
    borderRadius: 10,
    backgroundColor: '#4B32C3',
    marginBottom: 4,
  },
  stepCircle: {
    width: 18,
    height: 18,
    borderRadius: 10,
    backgroundColor: '#ccc',
    marginBottom: 4,
  },
  line: {
    height: 2,
    flex: 1,
    backgroundColor: '#ccc',
  },
  lineActive: {
    height: 2,
    flex: 1,
    backgroundColor: '#4B32C3',
  },
  stepLabel: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
    fontFamily: 'Kodchasan-Regular',
  },
  stepLabelActive: {
    fontSize: 13,
    color: '#4B32C3',
    textAlign: 'center',
    fontFamily: 'Kodchasan-Bold',
  },
  spinnerContainer: {
    alignItems: 'center',
    marginTop: 80,
  },
  spinnerText: {
    marginTop: 20,
    fontSize: 16,
    fontFamily: 'Kodchasan-Regular',
    color: '#333',
    textAlign: 'center',
  },
  doneButton: {
    backgroundColor: '#4B32C3',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
    marginHorizontal: 15,
  },
  doneButtonText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Kodchasan-Bold',
  },
});
