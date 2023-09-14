import Routes from '../../Router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { LinearGradient } from "expo-linear-gradient";
import { Image } from "react-native";
import { useState } from "react";
import { TouchableOpacity } from "react-native";

const Profil = ({ navigation }) => {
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
        source={require('../../../assets/tromby.png')}
        />
        <Text style={styles.textLogo}> Profil </Text>
        <View style={styles.rectangle1}>
          <Text style={styles.text}> Prénom </Text>
          <Text style={styles.textEntered}> Sergelufenvonhoff Juinor fils de Patrick fierté du village </Text>
          <Text style={[styles.text, {marginTop: '5%'}]}> Nom </Text>
          <Text style={styles.textEntered}> Borison de Jollies Champs Fonsorbes sur Garonne </Text>
          <Text style={[styles.text, {marginTop: '5%'}]}> Poste de travail </Text>
          <Text style={[styles.textEntered, {height: '22%'}]}> Développeur logiciel et expert en technologies de l'information et du numérique </Text>
        </View>
        <View style={styles.rectangle2}>
          <Text style={[styles.text, {width: '100%'}]}> Email </Text>
          <Text style={[styles.textEntered, {width: '100%', marginBottom: '3%'}]}> serge.borison.equipe_developpement@gmail.com </Text>
          <Text style={[styles.text, {marginLeft: '9%'}]}> Date de naissance </Text>
          <Text style={[styles.text, {marginLeft: '28%'}]}> Sexe </Text>
          <View style={styles.textContainer}>
            <Text style={styles.textEntered}> Première lune après la baby boom </Text>
          </View>
          <View style={styles.textContainer}>
          <Text style={styles.textEntered}> Développeur app de Visualisation </Text>
          </View>
        </View>
        <View style={styles.rectangle3}>
          <Text style={styles.text}> Description </Text>
          <Text style={[styles.textEntered, {height: '77%'}]}> Passioné par la programmation, je suis prêt à relever les plus difficiles défis. Je suis sérieux, j'apprends rapidement. Je peux vous assurer que je vais tout faire pour rendre un projet de qualité. Je suis autonome. Je communique facilement avec des clients. Je me tiens au cours des dernière avances en informatique. </Text>
        </View>
        <View style={styles.cercleP}>
          <Image
            style={styles.profilPhoto}
            source={require('../../../assets/Serge.jpg')}
          />
        </View>
        <TouchableOpacity onPress = {() => {navigation.navigate("trombinoscope")}}>
          <View style={styles.button}>
            <Text style={styles.buttonText}>Retour</Text>
          </View>
        </TouchableOpacity>
      </LinearGradient>
    </View>
    // <Routes />
  );
}

const styles = StyleSheet.create({
  background: {
    height: '100%',
    width: '100%',
    alignSelf: 'center',
  },
  logo: {
    height: '10%',
    width: '40%',
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: '6%',
    marginRight: '50%',
  },
  profilPhoto: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
    borderRadius: 100,
  },
  textLogo: {
    color: 'white',
    fontSize: 18,
    marginTop: '22%',
    marginLeft: '19%',
    position: 'absolute',
  },
  text: {
    color: 'grey',
    fontSize: 14,
    marginTop: '2%',
    marginLeft: '2%',
    textAlign: 'left',
  },
  textEntered: {
    color: 'black',
    fontSize: 18,
    marginTop: '1%',
    marginLeft: '2%',
    textAlign: 'left',
    height: 23,
  },
  textContainer: {
    width: '50%',
    alignItems: 'center',
  },
  button: {
    height: '19%',
    width: '45%',
    alignSelf: 'center',
    backgroundColor: '#5064CC',
    marginTop: '12%',
    borderRadius: 20,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: 'normal',
    color: 'white',
    alignSelf: 'center',
    marginTop: 5,
  },
  rectangle1: {
    height: '25%',
    width: '90%',
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    marginTop: '7%',
  },
  rectangle2: {
    height: '17%',
    width: '90%',
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    marginTop: '4%',

    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  rectangle3: {
    height: '20%',
    width: '90%',
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    marginTop: '4%',
  },
  cercleP: {
    height: '22%',
    width: '44%',
    borderRadius: 300,
    backgroundColor: 'silver',
    position: 'absolute',
    marginTop: '10%',
    alignSelf: 'flex-start',
    marginLeft: '47%',
  }
});

export default Profil;