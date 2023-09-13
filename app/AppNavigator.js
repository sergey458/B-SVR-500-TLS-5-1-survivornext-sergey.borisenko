import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import Profil from './profil.js';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="profil">
        <Stack.Screen name="profil" component={Profil} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;