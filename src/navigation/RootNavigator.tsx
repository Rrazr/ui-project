import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FloatingTabBar } from '../components/FloatingTabBar';
import { TutorialOverlay } from '../components/TutorialOverlay';
import { LoginScreen } from '../screens/LoginScreen';
import { Onboarding1Screen } from '../screens/Onboarding1Screen';
import { Onboarding2Screen } from '../screens/Onboarding2Screen';
import { Onboarding3Screen } from '../screens/Onboarding3Screen';
import { Onboarding4Screen } from '../screens/Onboarding4Screen';
import { HomePageScreen } from '../screens/HomePageScreen';
import { JobMatchScreen } from '../screens/JobMatchScreen';
import { MessagesScreen } from '../screens/MessagesScreen';
import { PersonalProfileScreen } from '../screens/PersonalProfileScreen';
import { CreateChoiceScreen } from '../screens/CreateChoiceScreen';
import { CreatePostScreen } from '../screens/CreatePostScreen';
import { CreateJobListingScreen } from '../screens/CreateJobListingScreen';
import { MessageChatScreen } from '../screens/MessageChatScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { ProfileViewScreen } from '../screens/ProfileViewScreen';
import { MainTabParamList, RootStackParamList } from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabsNavigator() {
  return (
    <>
      <Tab.Navigator
        detachInactiveScreens={false}
        tabBar={(props) => <FloatingTabBar {...props} />}
        screenOptions={{ headerShown: false }}
      >
        <Tab.Screen name="HomePage" component={HomePageScreen} />
        <Tab.Screen name="JobMatch" component={JobMatchScreen} />
        <Tab.Screen name="Messages" component={MessagesScreen} />
        <Tab.Screen name="PersonalProfile" component={PersonalProfileScreen} />
      </Tab.Navigator>
      <TutorialOverlay />
    </>
  );
}

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Onboarding1" component={Onboarding1Screen} />
      <Stack.Screen name="Onboarding2" component={Onboarding2Screen} />
      <Stack.Screen name="Onboarding3" component={Onboarding3Screen} />
      <Stack.Screen name="Onboarding4" component={Onboarding4Screen} />
      <Stack.Screen name="MainTabs" component={MainTabsNavigator} />
      <Stack.Screen name="CreateChoice" component={CreateChoiceScreen} />
      <Stack.Screen name="CreatePost" component={CreatePostScreen} />
      <Stack.Screen
        name="CreateJobListing"
        component={CreateJobListingScreen}
      />
      <Stack.Screen name="MessageChat" component={MessageChatScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="ProfileView" component={ProfileViewScreen} />
    </Stack.Navigator>
  );
}
