import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useState, useEffect } from "react";
import { TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { API_TOKEN, API_URL } from "../../../config";

const Profil = ({ route, navigation }) => {

  const { token, userId } = route.params;

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const [count, setCount] = useState(0);
  const onPress = () => setCount((prevCount) => prevCount + 1);

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [work, setWork] = useState("");
  const [email, setEmail] = useState("");
  const [sexe, setSexe] = useState("");
  const [bdate, setBdate] = useState("");
  const [id, setId] = useState(0);

  const [localImage, setLocalImage] = useState(null);

  const localImages = [
    {
      method: 'GET',
      uri: `https://masurao.fr/api/employees/${id}/image`,
      headers: {
        'Content-Type': 'image/png',
        'X-Group-Authorization': API_TOKEN,
        'Authorization': 'Bearer ' + token,
        'accept': 'image/png'
      }
    },
    require("../../../assets/profil.png"),
    require("../../../assets/chat.png"),
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  async function get_info() {
    try {
      let response = await fetch(`${API_URL}api/user/${userId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-Group-Authorization": "e-gTbp--nkdl_26AtxnHLGdonflCTbBOZ",
          Authorization: token,
        },
      });
      let json = await response.json();
      console.log(json);
      if (response.status === 200) {
        console.log("ok");
        setName(json.name);
        setSurname(json.surname);
        setWork(json.work);
        setEmail(json.email);
        setSexe(json.gender);
        setBdate(json.birth_date);
        setId(json.id);
        console.log(name);
      } else {
        console.log("pas ok");
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    get_info();
  }, []);

  return (
    <View>
      <LinearGradient
        colors={["#5064CC", "#121B56", "#000000"]}
        style={styles.background}
      >
        <Image
          style={styles.logo}
          source={require("../../../assets/tromby.png")}
        />
        <Text style={styles.textLogo}> Profil </Text>
        <View style={styles.rectangle1}>
          <Text style={styles.text}> Prénom </Text>
          <Text style={styles.textEntered}> {name} </Text>
          <Text style={[styles.text, { marginTop: "5%" }]}> Nom </Text>
          <Text style={styles.textEntered}> {surname} </Text>
          <Text style={[styles.text, { marginTop: "5%" }]}>
            {" "}
            Poste de travail{" "}
          </Text>
          <Text style={[styles.textEntered, { height: "22%" }]}> {work} </Text>
        </View>
        <View style={styles.rectangle2}>
          <Text style={[styles.text, { width: "100%" }]}> Email </Text>
          <Text
            style={[styles.textEntered, { width: "100%", marginBottom: "3%" }]}
          >
            {" "}
            {email}{" "}
          </Text>
          <Text style={[styles.text, { marginLeft: "9%" }]}>
            {" "}
            Date de naissance{" "}
          </Text>
          <Text style={[styles.text, { marginLeft: "28%" }]}> Sexe </Text>
          <View style={styles.textContainer}>
            <Text style={styles.textEntered}> {bdate} </Text>
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.textEntered}> {sexe} </Text>
          </View>
        </View>
        <View style={styles.rectangle3}>
          <Text style={styles.text}> Description </Text>
          <Text style={[styles.textEntered, { height: "77%" }]}>
            Passioné par la programmation, je suis prêt à relever les plus
            difficiles défis. Je suis sérieux, j'apprends rapidement. Je peux
            vous assurer que je vais tout faire pour rendre un projet de
            qualité. Je suis autonome. Je communique facilement avec des
            clients.
          </Text>
        </View>
        <TouchableOpacity
          style={styles.cercleP}
          onPress={() => {
            setCurrentImageIndex(
              (prevIndex) => (prevIndex + 1) % localImages.length
            );
          }}
        >
          <Image
            source={localImage ? localImage : localImages[currentImageIndex]}
            style={styles.profilPhoto}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Trombinoscope", { token });
          }}
        >
          <View style={styles.button}>
            <Text style={styles.buttonText}>Retour</Text>
          </View>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    height: "100%",
    width: "100%",
    alignSelf: "center",
  },
  logo: {
    height: "10%",
    width: "40%",
    resizeMode: "contain",
    alignSelf: "center",
    marginTop: "6%",
    marginRight: "50%",
  },
  profilPhoto: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
    borderRadius: 100,
  },
  textLogo: {
    color: "white",
    fontSize: 18,
    marginTop: "22%",
    marginLeft: "19%",
    position: "absolute",
  },
  text: {
    color: "grey",
    fontSize: 14,
    marginTop: "2%",
    marginLeft: "2%",
    textAlign: "left",
  },
  textEntered: {
    color: "black",
    fontSize: 16,
    marginTop: "1%",
    marginLeft: "2%",
    textAlign: "left",
    height: 23,
  },
  textContainer: {
    width: "50%",
    alignItems: "center",
  },
  button: {
    height: "19%",
    width: "45%",
    alignSelf: "center",
    backgroundColor: "#5064CC",
    marginTop: "12%",
    borderRadius: 20,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: "normal",
    color: "white",
    alignSelf: "center",
    marginTop: 5,
  },
  rectangle1: {
    height: "25%",
    width: "90%",
    alignSelf: "center",
    backgroundColor: "white",
    borderRadius: 10,
    marginTop: "7%",
  },
  rectangle2: {
    height: "17%",
    width: "90%",
    alignSelf: "center",
    backgroundColor: "white",
    borderRadius: 10,
    marginTop: "4%",

    flexDirection: "row",
    flexWrap: "wrap",
  },
  rectangle3: {
    height: "20%",
    width: "90%",
    alignSelf: "center",
    backgroundColor: "white",
    borderRadius: 10,
    marginTop: "4%",
  },
  cercleP: {
    height: "22%",
    width: "44%",
    borderRadius: 300,
    backgroundColor: "silver",
    position: "absolute",
    marginTop: "10%",
    alignSelf: "flex-start",
    marginLeft: "47%",
  },
});

export default Profil;
