import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import UserList from '../screens/UserListScreen';
import Detail from '../screens/DetailScreen';
import Favorites from '../screens/FavoritesScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const Tabs = () => (
  <Tab.Navigator screenOptions={{ tabBarIcon: () => null, tabBarLabelStyle: { fontSize: 12 }
 }}>
    <Tab.Screen name="Home" component={UserList}   options={{ title: '🏠 Home' }}
 />
    <Tab.Screen name="Favorites" component={Favorites}   options={{ title: '❤️ Favorites' }}
 />
  </Tab.Navigator>
);

export default () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Main" component={Tabs} options={{ headerShown: false }} />
      <Stack.Screen name="Detail" component={Detail} />
    </Stack.Navigator>
  </NavigationContainer>
);