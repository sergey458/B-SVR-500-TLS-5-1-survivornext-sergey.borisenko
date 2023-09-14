import 'react-native-gesture-handler';
import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Routes from './src/Router'

const Stack = createStackNavigator();

const App = () => {
  return (
    <Routes />
  )
}

export default App;
