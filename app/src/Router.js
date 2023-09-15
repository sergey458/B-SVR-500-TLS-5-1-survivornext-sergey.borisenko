import React from 'react'
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Widgets from "./routes/Widgets/Widgets";
import Trombinoscope from './routes/Trombinoscope/Trombinoscope';
import Login from "./routes/Login/Login";
import Profil from './routes/Profile/Profile';

const Routes = () => {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ animation: 'none' }}>
        <Stack.Screen
          name="Login"
          options={{ headerShown: false }}
          component={Login}
        />
        <Stack.Screen
          name="Trombinoscope"
          component={Trombinoscope}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Profil"
          options={{ headerShown: false }}
          component={Profil}
        />
        <Stack.Screen
          name="Widgets"
          component={Widgets}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Routes;
