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

const history = [
  { id: '1', title: '1st July, 2025', message: 'Monthly Subscription' },
  { id: '2', title: '5th June, 2025', message: 'Monthly Subscription.' },
  { id: '3', title: '3rd May, 2025', message: 'Monthly Subscription' },
  { id: '4', title: '22nd April, 2024', message: 'Yearly Subscription' },
];

export default function History({ navigation }) {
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
            name="ellipse"
            size={20}
            color={isSelected ? '#4B32C3' : '#ccc'} // highlight selected
          />
        </View>
        <View style={styles.textContent}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.message} numberOfLines={1}>
            {item.message}
          </Text>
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

        <Text style={styles.headerTitle}>Subscription History</Text>
      </View>

      <View style={styles.headerLine} />

      <FlatList
        data={history}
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
  content: { flex: 1, paddingHorizontal: 20, marginTop: 20 },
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
  listContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 20 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 6,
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
    fontSize: 15, 
    fontFamily: 'Kodchasan-Bold',
     color: '#000' 
    },
  message: { 
    fontSize: 13,
     fontFamily: 'Kodchasan-Bold', 
     color: '#666',
      marginTop: 2 
    },
});
