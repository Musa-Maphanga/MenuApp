import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import AddMenuScreen from './screens/AddMenuScreen';
import FilterScreen from './screens/FilterScreen';
import { loadMenu } from './menuData';

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    loadMenu();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Christoffel's Menu" }} />
        <Stack.Screen name="AddMenu" component={AddMenuScreen} options={{ title: "Manage Menu" }} />
        <Stack.Screen name="Filter" component={FilterScreen} options={{ title: "Guest View" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}