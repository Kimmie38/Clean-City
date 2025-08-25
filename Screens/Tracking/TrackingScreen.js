import React, { useEffect } from "react";
import { View, Text, StyleSheet, BackHandler } from "react-native";
import MapView, { Marker, UrlTile, PROVIDER_DEFAULT } from "react-native-maps";
import TabBar from "../Tabs/TabBar";

export default function TrackingScreen({ navigation }) {
  const latitude = 9.878993629781846;
  const longitude = 8.874525720780367;

  useEffect(() => {
    const backAction = () => {
      navigation.navigate("Home");
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );
    return () => backHandler.remove();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <Text style={styles.header}>Live Bin Tracking</Text>
      </View>

      <View style={styles.mapWrapper}>
        <MapView
          provider={PROVIDER_DEFAULT}   // 👈 ensures Expo Go won’t use Google
          style={styles.map}
          initialRegion={{
            latitude,
            longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
         <UrlTile
          urlTemplate="https://api.maptiler.com/maps/hybrid/{z}/{x}/{y}.jpg?key=YOUR_API_KEY"
          maximumZ={20}
          flipY={false}
/>

          {/* Marker */}
          <Marker
            coordinate={{ latitude, longitude }}
            title="Your Bin Location"
            pinColor="#4B32C3"
          />
        </MapView>
      </View>

      <TabBar navigation={navigation} current="Tracking" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  headerWrapper: {
    paddingTop: 50,
    paddingBottom: 10,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  header: {
    fontSize: 16,
    fontFamily: "Kodchasan-Bold",
    color: "#000",
  },
  mapWrapper: {
    flex: 1,
    marginHorizontal: 7,
    marginVertical: 7,
    borderRadius: 8,
    overflow: "hidden",
  },
  map: {
    flex: 1,
  },
});
