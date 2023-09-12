import Routes from './src/Router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { LinearGradient } from "expo-linear-gradient";
import { Image } from "react-native";
import { useState } from "react";
import { TextInput } from "react-native";
import { TouchableOpacity } from "react-native";
import { Alert } from "react-native";

export default function App() {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const [count, setCount] = useState(0);
  const onPress = () => setCount(prevCount => prevCount + 1);
  return (
    <View>
      <LinearGradient
        colors={["#5064CC", "#121B56", "#000000"]}
        style={styles.background}>
        <Image
        style={styles.logo}
        source={require('./assets/tromby.png')}
        />
        <View style={styles.rectangle1}>
        </View>
      </LinearGradient>
    </View>
    // <Routes />
  );
}

const styles = StyleSheet.create({
  background: {
    height: 1200,
    width: 1200,
    alignSelf: 'center',
  },
  logo: {
    height: 75,
    width: 200,
    alignSelf: 'center',
    marginTop: 40,
    marginRight: 190,
  },
  text: {
    color: 'silver',
    fontSize: 16,
    alignSelf: 'center',
    marginRight: 284,
  },
  button: {
    height: 40,
    width: 225,
    alignSelf: 'center',
    backgroundColor: '#5064CC',
    marginTop: 175,
    borderRadius: 20,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: 'normal',
    color: 'white',
    alignSelf: 'center',
    marginTop: 6,
  },
  rectangle1: {
    height: 200,
    width: 200,
    alignSelf: 'center',
    backgroundColor: 'white',
    //marginTop: 30,
  },
});
