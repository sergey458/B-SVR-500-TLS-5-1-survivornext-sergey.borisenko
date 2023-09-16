import { View, ScrollView, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import WeatherReport from '../../components/Widgets/WeatherReport/WeatherReport';
import FaceGame from '../../components/Widgets/FaceGame/FaceGame';
import { heightScale, widthScale } from '../../utils/DimensionConverter/DimensionConverter';
import { LinearGradient } from 'expo-linear-gradient';
import Chat from '../../components/Widgets/Chat/Chat';
import Birthday from '../../components/Widgets/Birthday/Birthday';
import News from '../../components/Widgets/News/News';

const Widgets = ({ route, navigation }) => {

  const { token, id } = route.params;

  return (
    <LinearGradient colors={["#5064CC", "#121B56", "#000000"]} style={{ flex: 1 }}>
    <View>
      <ScrollView style={{ paddingTop: heightScale(20) }}>
        <View style={{ marginHorizontal: widthScale(20), paddingBottom: heightScale(180) }}>
          <View style={{ paddingTop: heightScale(50), flex: 1, flexDirection: 'row', justifyContent: 'space-between' }} >
            <View>
              <WeatherReport token={token} id={id} />
            </View>
            <View>
              <Birthday token={token} />
            </View>
          </View>
          <View style={{paddingTop: heightScale(50), paddingLeft: widthScale(40), paddingBottom: widthScale(60)}}>
            <FaceGame id={id} />
          </View>
          <View style={{paddingBottom: heightScale(50)}}>
            <Chat id={id} token={token} />
          </View>
          <View>
            <News id={id} token={token} />
          </View>
        </View>
      </ScrollView>
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => navigation.navigate('Trombinoscope', { token })} >
          <Image source={require("../../../assets/trombi.png")} style={{ width: widthScale(40), height: heightScale(40), tintColor: "#FFF" }} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Image source={require("../../../assets/widget.png")} style={{ width: widthScale(30), height: heightScale(30), tintColor: "#FFF" }} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Profil', { token, userId: id })} >
          <Image source={require("../../../assets/profil.png")} style={{ width: widthScale(25), height: heightScale(25), tintColor: "#FFF" }} />
        </TouchableOpacity>
      </View>
    </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: "#121B56",
    width: "100%",
    height: heightScale(70),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    position: "absolute",
    bottom: 0,
    borderTopLeftRadius: widthScale(20),
    borderTopRightRadius: widthScale(20),
    shadowColor: "#000",
    shadowOffset: {
      width: widthScale(10),
      height: widthScale(10),
    },
    shadowOpacity: 0.9,
    shadowRadius: widthScale(9),
  }
});

export default Widgets;
