import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function TabBar({ navigation, current }) {
  const tabs = [
    { name: 'Home', icon: require('../../assets/icons/home.png') },
    { name: 'Service', icon: require('../../assets/icons/truck.png') },
    { name: 'Tracking', icon: require('../../assets/icons/location.png') },
    { name: 'Profile', icon: require('../../assets/icons/profile.png') },
  ];

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab, index) => {
        const isFocused = current === tab.name;

        return (
          <TouchableOpacity
            key={index}
            onPress={() => navigation.replace(tab.name)}
            style={styles.tab}
            activeOpacity={0.8}
          >
            <Image
              source={tab.icon}
              style={[
                styles.icon,
                { tintColor: isFocused ? '#4b32c3' : '#b3b3b3' },
              ]}
              resizeMode="contain"
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
tabBar: {
  flexDirection: 'row',
  backgroundColor: '#fff',
  justifyContent: 'space-around',
  paddingVertical: 14,
  borderTopLeftRadius: 20,
  borderTopRightRadius: 20,
  width: '100%', 

  elevation: 10,
  shadowColor: '#000',
  shadowOpacity: 0.05,
  shadowOffset: { width: 0, height: -2 },
  shadowRadius: 8,

  borderTopWidth: 1,
  borderTopColor: '#e0e0e0',
},

  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  icon: {
    width: 24,
    height: 24,
  },
});
