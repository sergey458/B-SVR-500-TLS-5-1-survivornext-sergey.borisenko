import { View, ScrollView, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import WeatherReport from '../../components/Widgets/WeatherReport/WeatherReport';
import React, { useEffect, useState } from 'react';
import { heightScale, widthScale } from '../../utils/DimensionConverter/DimensionConverter';
import { LinearGradient, linearGradient } from 'expo-linear-gradient';
import {Image} from "expo-image"
import { set } from 'date-fns';

const Card = ({ name, surname, id }) => (
  <View style={styles.body.column.vignette}>
      <Image
              source={{
                method: 'GET',
                uri: `https://masurao.fr/api/employees/${id}/image`,
                headers: {
                  'Content-Type': 'image/png',
                  'X-Group-Authorization': 'e-gTbp--nkdl_26AtxnHLGdonflCTbBOZ',
                  'Authorization': 'Bearer ' + acces_token,
                  'accept': 'image/png'
                }
              }} style={styles.body.column.vignette.picture}/>
    <Text style={styles.body.column.vignette.text}>{name}</Text>
    <Text style={styles.body.column.vignette.text}>{surname}</Text>
  </View>
);

const acces_token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk1NzM5MTI3fQ.axMoMzY7EyjAnOP0ZZJU0afOJcGld8VRsQ0QxsFepAM"

const Trombinoscope = ({ route, navigation }) => {

  // const { token } = route.params;

  const [employeesList, setEmployeesList] = useState([]);
  const [myID, setMyID] = useState(0);

  const renderCards = (start) => {
    return employeesList.map((employeesList, index) => {
      if (index % 2 === start) {
        return <Card key={index} name={employeesList.name} surname={employeesList.surname} id={employeesList.id} />;
      }
      return null;
    });
  };


  async function get_employees() {
    try {
      let response = await fetch('https://masurao.fr/api/employees', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Group-Authorization': 'e-gTbp--nkdl_26AtxnHLGdonflCTbBOZ',
          'Authorization': 'Bearer ' + acces_token
        },
      });
      let json = await response.json();
      console.log(json);
      if (response.status === 200) {
        console.log("ok employees");
        employees = json.map((employee) => employee);
        setEmployeesList(employees);
      } else {
        console.log('employees not ok');
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function get_my_info() {
    try {
        let response = await fetch('https://masurao.fr/api/employees/me', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'X-Group-Authorization': 'e-gTbp--nkdl_26AtxnHLGdonflCTbBOZ',
                'Authorization': 'Bearer ' + acces_token
            },
        });
        let json = await response.json();
        console.log(json);
        if (response.status === 200) {
           setMyID(json.id);
        } else {
            console.log("pas ok");
        }
    } catch (error) {
        console.error(error);
    }
}

  useEffect(() => {
    get_employees();
    get_my_info();
  }, []);

  return (
    <LinearGradient colors={["#5064CC", "#121B56", "#000000"]} style={{flex: 1}} >
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate("Profile")} style={styles.header.logo}>
          <Image source={require("../../../assets/tromby.png")} style={styles.header.logo.image} />
          <Text style={styles.header.logo.text}>Widget</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("Profile")} style={styles.header.image}>
        <Image source={{
                'method': 'GET',
                'uri': `https://masurao.fr/api/employees/${myID}/image`,
                headers: {'Content-Type': 'image/png',
                'X-Group-Authorization': 'e-gTbp--nkdl_26AtxnHLGdonflCTbBOZ',
                'Authorization': 'Bearer ' + acces_token,
                'accept': 'image/png'}
            }} style={styles.header.image.image} />
        </TouchableOpacity>
        <TextInput placeholder="Rechercher" style={styles.header.search} />
      </View>
      <ScrollView style={styles.body}>
        <View style={{flex: 1, flexDirection: "row"}}>

        <View style={styles.body.column}>
          {renderCards(0)}
        </View>
        <View style={styles.body.column}>
          <View style={styles.body.column.square}>
            <Text style={{fontSize: 30, fontWeight: "bold"}}>15h42</Text><Text/>
            <Text style={{fontSize: 20, fontWeight: "bold"}}>Mardi</Text>
            <Text style={{fontSize: 16, fontWeight: "bold"}}>15 Décembre 2023</Text>
          </View>
            {renderCards(1)}
          </View>
        </View>
      </ScrollView>
    </View>
    <View style={styles.navbar}>
      <TouchableOpacity>
        <Image source={require("../../../assets/trombi.png")} style={{width: 40, height: 40, tintColor: "#FFF"}} />
      </TouchableOpacity>
      <TouchableOpacity>
        <Image source={require("../../../assets/widget.png")} style={{width: 30, height: 30, tintColor: "#FFF"}} />
      </TouchableOpacity>
      <TouchableOpacity>
        <Image source={require("../../../assets/profil.png")} style={{width: 25, height: 25, tintColor: "#FFF"}} />
      </TouchableOpacity>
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
        paddingBottom: heightScale(250),
        width: "50%",
        alignItems: "center",
        square: {
          width: "80%",
          height: heightScale(150),
          backgroundColor: "#FFF",
          borderRadius: 10,
          margin: 20,
          alignItems: "center",
          justifyContent: "center",

        },
        vignette: {
          width: "80%",
          height: heightScale(330),
          backgroundColor: "#FFF",
          borderRadius: 10,
          margin: 20,
          padding: "3%",
          picture: {
            width: "100%",
            height: "75%",
            alignSelf: "center",
            borderRadius: 10,
          },
          text: {
            fontSize: 18,
            fontWeight: "bold",
            color: "#777",
          },
        },
      },
    },
    navbar: {
      backgroundColor: "#121B56",
      width: "100%",
      height: heightScale(70),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-around",
      position: "absolute",
      bottom: 0,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      shadowColor: "#000",
      shadowOffset: {
        width: 10,
        height: 10,
      },
      shadowOpacity: 0.9,
      shadowRadius: 9,
    }
})

export default Trombinoscope;