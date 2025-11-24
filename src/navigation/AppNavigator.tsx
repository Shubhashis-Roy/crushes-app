import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import FlashMessage from 'react-native-flash-message';

// Screens
import WelcomeStep from '../screens/onboard/WelcomeStep';
import LoginScreen from '../screens/main/LoginScreen';
import BottomTabNavigator from './BottomTabNavigator';
import SplashScreen from '../components/SplashScreen';
import OnboardingContainer from '../components/OnboardingContainer';
import EditProfileScreen from '../screens/main/profile/EditProfileScreen';
import ManageImagesScreen from '../screens/main/profile/ManageImagesScreen';
import MyMatchesScreen from '../screens/main/profile/MyMatchesScreen';
import DeleteAccountScreen from '../screens/main/profile/DeleteAccountScreen';
import RequestsAccepted from '../screens/main/network/RequestsAccepted';
import RequestsReceived from '../screens/main/network/RequestsReceived';
import RequestsSent from '../screens/main/network/RequestsSent';
import OnChatScreen from '../screens/main/chat/OnChatScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      {/* GLOBAL FLASH MESSAGE INSTANCE */}
      <FlashMessage position="top" />

      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#fff' },
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="WelcomeStep" component={WelcomeStep} />
        <Stack.Screen name="Onboarding" component={OnboardingContainer} />
        <Stack.Screen name="Login" component={LoginScreen} />

        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="ManageImages" component={ManageImagesScreen} />
        <Stack.Screen name="MyMatches" component={MyMatchesScreen} />
        <Stack.Screen name="DeleteAccount" component={DeleteAccountScreen} />
        <Stack.Screen name="RequestsAccepted" component={RequestsAccepted} />
        <Stack.Screen name="RequestsRecieved" component={RequestsReceived} />
        <Stack.Screen name="RequestsSent" component={RequestsSent} />
        <Stack.Screen name="OnChatScreen" component={OnChatScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
