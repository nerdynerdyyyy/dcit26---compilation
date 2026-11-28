import 'react-native-gesture-handler';
import React from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  createDrawerNavigator,
  DrawerToggleButton,
} from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const HomeStack = createStackNavigator();
const AboutStack = createStackNavigator();
const Drawer = createDrawerNavigator();

// HOME SCREEN
function HomeScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Button
        title="PROFILE"
        color="#2196F3"
        onPress={() => navigation.navigate('Profile')}
      />
    </View>
  );
}

// PROFILE SCREEN
function ProfileScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Button
        title="GO BACK HOME"
        color="#2196F3"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

// ABOUT SCREEN
function AboutScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Button
        title="GO BACK"
        color="#2196F3"
        onPress={() => {
          navigation.getParent().navigate('HomeMenu');
        }}
      />
    </View>
  );
}

// FIRST STACK: HOME AND PROFILE
function HomeStackScreen() {
  return (
    <HomeStack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerTitleAlign: 'left',
        headerTintColor: '#222222',
      }}
    >
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerLeft: () => (
            <DrawerToggleButton tintColor="#222222" />
          ),
        }}
      />

      <HomeStack.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </HomeStack.Navigator>
  );
}

// SECOND STACK: ABOUT
function AboutStackScreen() {
  return (
    <AboutStack.Navigator
      screenOptions={{
        headerTitleAlign: 'left',
        headerTintColor: '#222222',
      }}
    >
      <AboutStack.Screen
        name="About"
        component={AboutScreen}
        options={{
          headerLeft: () => (
            <DrawerToggleButton tintColor="#222222" />
          ),
        }}
      />
    </AboutStack.Navigator>
  );
}

// DRAWER CONNECTING THE TWO STACKS
export default function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Drawer.Navigator
            initialRouteName="HomeMenu"
            backBehavior="history"
            screenOptions={{
              headerShown: false,
              drawerType: 'front',
              drawerActiveTintColor: '#2196F3',
              drawerActiveBackgroundColor: '#E3F2FD',
            }}
          >
            <Drawer.Screen
              name="HomeMenu"
              component={HomeStackScreen}
              options={{
                title: 'Home',
                drawerLabel: 'Home',
                popToTopOnBlur: true,
              }}
            />

            <Drawer.Screen
              name="AboutMenu"
              component={AboutStackScreen}
              options={{
                title: 'About',
                drawerLabel: 'About',
              }}
            />
          </Drawer.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
});