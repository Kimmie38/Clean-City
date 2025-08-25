
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts } from 'expo-font';
import { ActivityIndicator, View } from 'react-native';
import { watchHeadingAsync } from 'expo-location';

import SplashScreen from './Screens/Start/SplashScreen';
import Onboarding1 from './Screens/Start/Onboarding1';
import Onboarding2 from './Screens/Start/Onboarding2';
import Onboarding3 from './Screens/Start/Onboarding3';
import SignUp from './Screens/SignIN/SignUp';
import Login from './Screens/SignIN/Login';
import Verification from './Screens/SignIN/Verification';
import SignUP from './Screens/SignIN/SignUp';
import HomeScreen from './Screens/Home/HomeScreen';
import ProfileScreen from './Screens/Home/ProfileScreen';
import ServiceScreen from './Screens/Home/ServiceScreen';
import SubscriptionScreen from './Screens/Service/SubscriptionScreen';
import PaymentScreen from './Screens/Service/PaymentScreen';
import PaymentScreenSucess from './Screens/Service/PaymentScreenSucess';
import PaymentSplashScreen from './Screens/Service/PaymentSplashScreen';
import PickupScreen from './Screens/Service/PickupScreen';
import ConfirmPickupScreen from './Screens/Service/ConfirmPickupScreen';
import PickupPendingScreen from './Screens/Service/PickupPendingScreen';
import PickupDoneScreen from './Screens/Service/PickupDoneScreen';
import TrackingScreen from './Screens/Tracking/TrackingScreen';
import NotificationScreen from './Screens/Profile/NotificationScreen';
import History from './Screens/Profile/History';
import WasteHistory from './Screens/Profile/WasteHistory';

const Stack = createNativeStackNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    'Kodchasan-Regular': require('./assets/fonts/Kodchasan-Regular.ttf'),
    'Kodchasan-Bold': require('./assets/fonts/Kodchasan-Bold.ttf'), 
  });

  useEffect(() => {
    let subscription;

    (async () => {
      try {
        subscription = await watchHeadingAsync((heading) => {
          console.log('Device heading (degrees):', heading.trueHeading);
        });
      } catch (err) {
        console.warn('Heading tracking failed:', err);
      }
    })();

    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, []);

  if (!fontsLoaded) {
    return (
      <View style={{}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding1" component={Onboarding1} />
        <Stack.Screen name="Onboarding2" component={Onboarding2} />
        <Stack.Screen name="Onboarding3" component={Onboarding3} />
        <Stack.Screen name="SignUp" component={SignUP} /> 
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Verification" component={Verification} />
         <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Service" component={ServiceScreen} />
         <Stack.Screen name="Subscription" component={SubscriptionScreen} />
        <Stack.Screen name="Payment" component={PaymentScreen} />
        <Stack.Screen name="PaymentSucess" component={PaymentScreenSucess} />
        <Stack.Screen name="PaymentSplash" component={PaymentSplashScreen} />
        <Stack.Screen name="PickUp" component={PickupScreen} />
        <Stack.Screen name="ConfirmPickup" component={ConfirmPickupScreen} />
        <Stack.Screen name="PickupPending" component={PickupPendingScreen} />
        <Stack.Screen name="PickupDone" component={PickupDoneScreen} />
        <Stack.Screen name="Tracking" component={TrackingScreen} /> 
        <Stack.Screen name="Notification" component={NotificationScreen} />
        <Stack.Screen name="History" component={History} />
        <Stack.Screen name="WasteHistory" component={WasteHistory} />  
      </Stack.Navigator>
    </NavigationContainer>
  );
}
