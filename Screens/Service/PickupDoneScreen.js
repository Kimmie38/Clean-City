import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TabBar from '../Tabs/TabBar';

export default function PickupDoneScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <View style={styles.progressRow}>
          <View style={styles.step}>
            <View style={styles.stepCircleActive} />
            <Text style={styles.stepLabelActive}>pickup{'\n'}ordered</Text>
          </View>
          <View style={styles.line} />
          <View style={styles.step}>
            <View style={styles.stepCircleActive} />
            <Text style={styles.stepLabelActive}>pickup{'\n'}pending</Text>
          </View>
          <View style={styles.line} />
          <View style={styles.step}>
            <View style={styles.stepCircleActive} />
            <Text style={styles.stepLabelActive}>pickup{'\n'}Done</Text>
          </View>
        </View>
      </View>
      <View style={styles.card}>
        <View style={styles.iconWrapper}>
          <Ionicons name="checkmark-circle" size={60} color="#2ECC71" />
        </View>
        <Text style={styles.cardTitle}>PickUp Successful</Text>
        <Text style={styles.cardText}>
          Your request has been confirmed.{'\n'}We are on our way!!!
        </Text>
      </View>
      <TouchableOpacity
        style={styles.doneButton}
        onPress={() => navigation.navigate('Home')} 
      >
        <Text style={styles.doneButtonText}>Done</Text>
      </TouchableOpacity>

      <TabBar navigation={navigation} current="Service" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#4B32C3',
    marginBottom: 4,
  },
  stepCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ccc',
    marginBottom: 4,
  },
  line: {
    height: 2,
    flex: 1,
    backgroundColor: '#ccc',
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    marginTop: 60,
    marginHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  iconWrapper: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'Kodchasan-Bold',
    marginBottom: 10,
    color: '#000',
  },
  cardText: {
    fontSize: 14,
    fontFamily: 'Kodchasan-Regular',
    textAlign: 'center',
    color: '#333',
  },
  doneButton: {
    backgroundColor: '#4B32C3',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 'auto',
    marginBottom: 20,
  },
  doneButtonText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Kodchasan-Bold',
  },
});
