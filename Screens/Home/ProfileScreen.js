import React, {useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  BackHandler,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TabBar from '../Tabs/TabBar';

export default function ProfileScreen({ navigation }) {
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
      <Text style={styles.header}>Profile</Text>
      <View style={styles.avatarSection}>
        <View style={styles.avatarWrapper}>
          <Ionicons name="person-circle" size={80} color="#4B32C3" />
          <TouchableOpacity style={styles.editIcon}>
            <Ionicons name="pencil" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={styles.binId}>Bin ID: 23451</Text>
      </View>
      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuItem}
          onPress={() => navigation.navigate('Notification')}  >
          <Text style={styles.menuText}>Notifications</Text>
          <Ionicons name="chevron-forward" size={18} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} 
          onPress={() => navigation.navigate('History')}>
          <Text style={styles.menuText}>Subscription History</Text>
          <Ionicons name="chevron-forward" size={18} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} 
           onPress={() => navigation.navigate('WasteHistory')}   >
          <Text style={styles.menuText}>Waste Management History</Text>
          <Ionicons name="chevron-forward" size={18} color="#000" />
        </TouchableOpacity>
          </View>
      </View>
      <TabBar navigation={navigation} current="Profile" />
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
    paddingHorizontal: 10,
    paddingTop: 30,
  },
  header: {
    textAlign: 'center',
    fontSize: 16,
    fontFamily: 'Kodchasan-Bold',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  avatarSection: {
    alignItems: 'center',
    marginTop: 30,
  },
  avatarWrapper: {
    position: 'relative',
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#4B32C3',
    borderRadius: 10,
    padding: 4,
  },
  binId: {
    marginTop: 10,
    fontSize: 14,
    fontFamily: 'Kodchasan-Bold',
    color: '#000',
  },
  menu: {
    marginTop: 40,
    marginHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuText: {
    fontSize: 14,
    fontFamily: 'Kodchasan-Bold',
    color: '#000',
  },
});
