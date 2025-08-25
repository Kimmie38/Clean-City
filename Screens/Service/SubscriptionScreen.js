import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import TabBar from '../Tabs/TabBar';
import { Ionicons } from '@expo/vector-icons';


export default function SubscriptionScreen({ navigation }) {
  const [selectedPlan, setSelectedPlan] = useState('Yearly');

  return (
    <View style={styles.container}>
      <View style={styles.content}>
    <View style={styles.headerRow}>
        <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.8}
        >
            <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.title}>Waste Management Subscription</Text>
        </View>
        <View style={styles.topLine} />
        <TouchableOpacity
          style={[
            styles.optionBox,
            selectedPlan === 'Yearly' && styles.optionBoxSelected,
          ]}
          onPress={() => setSelectedPlan('Yearly')}
        >
                <View style={styles.optionHeader}>
        <View style={styles.optionTitleWrap}>
            <View
            style={[
                styles.radioCircle,
                selectedPlan === 'Yearly' && styles.radioSelected,
            ]}
            />
            <Text style={styles.optionTitle}>Yearly</Text>
        </View>

        <Text style={styles.optionPrice}>₦ 500,000.00</Text>
        </View>
          <Text style={styles.optionSub}>every year - 66% discount</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.optionBox,
            selectedPlan === 'Monthly' && styles.optionBoxSelected,
          ]}
          onPress={() => setSelectedPlan('Monthly')}
        >
                       <View style={styles.optionHeader}>
        <View style={styles.optionTitleWrap}>
            <View
            style={[
                styles.radioCircle,
                selectedPlan === 'Monthly' && styles.radioSelected,
            ]}
            />
            <Text style={styles.optionTitle}>Monthly</Text>
        </View>
        <Text style={styles.optionPrice}>₦ 30,000.00</Text>
        </View>
        <Text style={styles.optionSub}>monthly - 25% discount</Text>
        
        </TouchableOpacity>
        <View style={styles.benefitsBox}>
          <Text style={styles.benefitsTitle}>You'll get:</Text>
          <Text style={styles.benefit}>⭐ Waste Pickup on request</Text>
          <Text style={styles.benefit}>⭐ Sync all your devices</Text>
        </View>
        <TouchableOpacity style={styles.subscribeButton}
        onPress={() => navigation.navigate('Payment')}>
          <Text style={styles.subscribeButtonText}>Subscribe</Text>
        </TouchableOpacity>
      </View>

      <TabBar navigation={navigation} current="Service" />
    </View>
  );
}const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
headerRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 50,
  paddingHorizontal: 7,
  marginBottom: 20,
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
title: {
  fontSize: 16,
  fontFamily: 'Kodchasan-Bold',
},
  topLine: {
    width: '140%',
    height: 1,
    backgroundColor: '#ccc',
    marginBottom: 10,
  },
  optionBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  optionBoxSelected: {
    backgroundColor: '#f1efff',
    borderColor: '#6A5AE0',
  },
    optionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    },
    optionTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    },

  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#6A5AE0',
    marginRight: 10,
  },
  radioSelected: {
    backgroundColor: '#6A5AE0',
  },
  optionTitle: {
    fontSize: 16,
    fontFamily: 'Kodchasan-Bold',
  },
  optionPrice: {
    fontSize: 16,
    fontFamily: 'Kodchasan-Bold',
    color: '#000',
  },
  optionSub: {
    fontSize: 12,
    fontFamily: 'Kodchasan-Regular',
    color: '#666',
  },
  benefitsBox: {
    backgroundColor: '#f7f4f4',
    borderRadius: 10,
    padding: 16,
    marginTop: 20,
    marginBottom: 30,
  },
  benefitsTitle: {
    fontSize: 14,
    fontFamily: 'Kodchasan-Bold',
    marginBottom: 10,
  },
  benefit: {
    fontSize: 13,
    fontFamily: 'Kodchasan-Regular',
    marginBottom: 5,
  },
  subscribeButton: {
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
  subscribeButtonText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Kodchasan-Bold',
  },
});

