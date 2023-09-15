import React from 'react'
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Widgets from "./routes/Widgets/Widgets";
import NewsPage from './routes/Widgets/NewsPage';
import ChatPage from './routes/Widgets/ChatPage';
import Trombinoscope from './routes/Trombinoscope/Trombinoscope';
import WeatherReport from "./routes/WeatherReport/WeatherReport";
// import Trombinoscope from "./routes/Trombinoscope/Trombinoscope";
// import Login from "./routes/Login/Login";
// import Profile from './routes/Profile/Profile';
// import UserPage from './routes/UserPage/UserPage';

const Routes = () => {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Widgets" screenOptions={{ animation: 'none' }}>
        <Stack.Screen
          name="Trobinoscope"
          component={Trombinoscope}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="NewsPage"
          component={NewsPage}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Widgets"
          component={Widgets}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="WeatherReport"
          component={WeatherReport}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="ChatPage"
          component={ChatPage}
          options={{
            headerShown: false,
          }}
        />
        {/* <Stack.Screen
          name="Login"
          component={Login}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Profile"
          component={Profile}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="UserPage"
          component={UserPage}
          options={{
            headerShown: false,
          }}
        /> */}
      </Stack.Navigator>

    </NavigationContainer>
  );
};

export default Routes;
