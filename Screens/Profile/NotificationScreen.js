import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  BackHandler,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TabBar from '../Tabs/TabBar';

const notifications = [
  {
    id: '1',
    title: 'Bin Status',
    message: 'Your bin has reached 80% and its about to be full.',
    time: '11:25am',
    date: '02/03/2025',
  },
  {
    id: '2',
    title: 'Subscription',
    message: 'Your yearly subscription was successful.',
    time: '10:48am',
    date: '02/03/2025',
  },
  {
    id: '3',
    title: 'Waste Pickup Request',
    message: 'Your request for waste pickup was confirmed.',
    time: '05:30pm',
    date: '01/03/2025',
  },
];

export default function NotificationScreen({ navigation }) {
  const [selectedIds, setSelectedIds] = useState([]);


  useEffect(() => {
    const backAction = () => {
      navigation.navigate('Profile');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [navigation]);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const renderItem = ({ item }) => {
    const isSelected = selectedIds.includes(item.id);

    return (
      <TouchableOpacity style={styles.card} onPress={() => toggleSelect(item.id)}>
        <View style={styles.iconWrapper}>
          <Ionicons
            name="checkmark-circle"
            size={20}
            color={isSelected ? '#4B32C3' : '#ccc'}
          />
        </View>
        <View style={styles.textContent}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.message} numberOfLines={1}>
            {item.message}
          </Text>
          <Text style={styles.dateTime}>{item.time}  {item.date}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.8}
        >
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      <View style={styles.headerLine} />
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
      <TabBar navigation={navigation} current="Profile" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, paddingHorizontal: 20, marginTop: 10 },
  header: {
    height: 80,
    paddingTop: 50,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 50,
    width: 34,
    height: 34,
    borderRadius: 18,
    backgroundColor: '#EDE6E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Kodchasan-Bold',
    color: '#000',
    textAlign: 'center',
  },
  headerLine: {
    height: 1,
    backgroundColor: '#ddd',
    width: '100%',
    marginTop: 20,
  },
  listContent: { padding: 20 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  iconWrapper: { 
    marginRight: 12, 
    marginTop: 4
 },
  textContent: {
     flex: 1 
    },
  title: { 
    fontSize: 14, 
    fontFamily: 'Kodchasan-Bold',
     color: '#000' 
    },
  message: {
    fontSize: 13,
    fontFamily: 'Kodchasan-Regular',
    color: '#666',
    marginTop: 2,
  },
  dateTime: {
    fontSize: 12,
    fontFamily: 'Kodchasan-Regular',
    color: '#999',
    marginTop: 6,
  },
});
