import Routes from '../../Router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { LinearGradient } from "expo-linear-gradient";
import { Image } from "react-native";
import { useState } from "react";
import { TextInput } from "react-native";
import { TouchableOpacity } from "react-native";
import { Alert } from "react-native";
import { API_URL } from '../../../config';

const Connexion = ({navigation}) => {
    const [loginIn, setLoginIn] = useState("");
    const [passwordIn, setPasswordIn] = useState("");
  
    async function Login() {
      console.log(loginIn, passwordIn);
  
      try {
        let response = await fetch(`${API_URL}api/user/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            email: loginIn,
            password: passwordIn,
          }),
        });
        const json = await response.json();
        console.log("ici");
        console.log(json);
        console.log("ici");
        if (response.status === 200) {
          console.log("bob");
          navigation.navigate('profil', {
            json: json.access_token
          });
        } else {
          console.log('Identifiant ou Mot de pass incorrects');
        }
      } catch (error) {
          console.error(error);
      }
    }
  
    return (
      <View>
        <LinearGradient
          colors={["#5064CC", "#121B56", "#000000"]}
          style={styles.background}>
          <Image
          style={styles.logo}
          source={require('../../../assets/tromby.png')}
          />
          <Text style={styles.slogan}>Restons connectés !</Text>
          <Text style={[styles.text, {marginRight: 252, marginTop: 255}]}>Identifiant</Text>
          <TextInput
            // placeholder="Login"
            value={loginIn}
            onChangeText={val => setLoginIn(val)}
            style={styles.loginPass}
            autoCapitalize="none"
            spellCheck={false}
          />
          <Text style={[styles.text, {marginRight: 228, marginTop: 30}]}>Mot de passe</Text>
          <TextInput
            // placeholder="Password"
            value={passwordIn}
            onChangeText={val => setPasswordIn(val)}
            style={styles.loginPass}
            autoCapitalize="none"
            spellCheck={false}
            secureTextEntry={true}
          />
          <TouchableOpacity onPress={Login}>
            <View style={styles.button}>
              <Text style={styles.buttonText}>Se connecter</Text>
            </View>
          </TouchableOpacity>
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
    loginPass: {
      height: 40,
      width: 324,
      alignSelf: 'center',
      borderBottomWidth: 1,
      borderBottomColor: 'silver',
      color: 'white',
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
    slogan: {
      width: 300,
      textAlign: 'center',
      fontSize: 22,
      fontFamily: 'notoserif',
      color: 'white',
      alignSelf: 'center',
      top: 225,
      position: 'absolute',
    },
  });
  
  export default Connexion;