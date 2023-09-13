import { View, ScrollView, Text, StyleSheet, TouchableOpacity, TextInput, Image } from 'react-native';
import WeatherReport from '../../components/Widgets/WeatherReport/WeatherReport';
import { heightScale, widthScale } from '../../utils/DimensionConverter/DimensionConverter';
import { LinearGradient, linearGradient } from 'expo-linear-gradient';

const Card = ({ name, surname }) => (
  <View style={styles.body.column.vignette}>
    <View style={styles.body.column.vignette.picture} />
    <Text>{name}</Text>
    <Text>{surname}</Text>
  </View>
);

const Trombinoscope = ({ route, navigation }) => {

  // const { token } = route.params;

  const names = ["Bob", "Michel", "Hakim"];
  const surnames = ["Dylan", "Lefrevre", "Durant"];

  return (
    <LinearGradient colors={["#5064CC", "#121B56", "#000000"]} style={{flex: 1}} >
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate("Profile")} style={styles.header.logo}>
          <Image source={require("../../../assets/tromby.png")} style={styles.header.logo.image} />
          <Text style={styles.header.logo.text}>Widget</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Profile")} style={styles.header.image}>
          <Image source={require("../../../assets/Serge.jpg")} style={styles.header.image.image} />
        </TouchableOpacity>
        <TextInput placeholder="Rechercher" style={styles.header.search} />
      </View>
      <ScrollView style={styles.body}>
        <View style={{flex: 1, flexDirection: "row"}}>

        <View style={styles.body.column}>
          {names.map((name, index) => (
            <Card key={index} name={name} surname={surnames[index]} />
          ))}
        </View>
          <View style={styles.body.column}>
            <View style={styles.body.column.square} />
            {names.map((name, index) => (
              <Card key={index} name={name} surname={surnames[index]} />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
    </LinearGradient>
  );
}

styles = StyleSheet.create({
    container: {
        width: "100%",
        alignItems: "center",
    },
    header: {
      height: heightScale(180),
      width: "100%",
      image: {
        position: "absolute",
        right: widthScale(20),
        top: heightScale(20),
        image: {
          width: 80,
          height: 80,
          resizeMode: "contain",
          borderRadius: 50,
        },
      },
      logo: {
        position: "absolute",
        left: widthScale(20),
        top: heightScale(0),
        image: {
          width: widthScale(150),
          height: heightScale(100),
          resizeMode: "contain",
        },
        text: {
          color: "white",
          fontSize: 20,
          alignSelf: "center",
          bottom: 0,
          position: "absolute",
          right: 10,
          width: widthScale(80),
        },
      },
      search: {
        position: "absolute",
        left: widthScale(20),
        bottom: heightScale(20),
        backgroundColor: "#FFF",
        width: widthScale(335),
        alignSelf: "center",
        height: heightScale(40),
        borderRadius: 10,
        paddingLeft: widthScale(10),
        color: "#000",
      }
    },
    body: {
      column: {
        width: "50%",
        alignItems: "center",
        square: {
          width: "80%",
          height: heightScale(150),
          backgroundColor: "#FFF",
          borderRadius: 10,
          margin: 20,

        },
        vignette: {
          width: "80%",
          height: heightScale(330),
          backgroundColor: "#FFF",
          borderRadius: 10,
          margin: 20,
          padding: "3%",
          picture: {
            backgroundColor: "lightgray",
            width: "100%",
            height: "75%",
            alignSelf: "center",
            borderRadius: 10,
          }
        },
      },
    },
    
})

export default Trombinoscope;