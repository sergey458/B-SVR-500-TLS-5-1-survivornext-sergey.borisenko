import 'react-native-gesture-handler';
import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Connexion from './connexion';
import Profil from './profil';

const Stack = createStackNavigator();

class App extends React.Component {
  render() {
    return (
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="connexion"
            options={{ headerShown: false }}
            component={Connexion}
          />
          <Stack.Screen
            name="profil"
            options={{ headerShown: false }}
            component={Profil}
          />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }
};

export default App;
