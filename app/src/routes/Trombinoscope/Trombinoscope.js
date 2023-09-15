import { View, ScrollView, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import React, { useEffect, useState } from 'react';
import { heightScale, widthScale } from '../../utils/DimensionConverter/DimensionConverter';
import { LinearGradient } from 'expo-linear-gradient';
import {Image} from "expo-image"
import { API_TOKEN, API_URL } from '../../../config';

const Card = ({ name, surname, id, token, navigation }) => (
  <View style={styles.body.column.vignette}>
    <TouchableOpacity onPress={() => navigation.navigate('Profil', { token, userId: id })}>
      <Image
              source={{
                method: 'GET',
                uri: `https://masurao.fr/api/employees/${id}/image`,
                headers: {
                  'Content-Type': 'image/png',
                  'X-Group-Authorization': API_TOKEN,
                  'Authorization': 'Bearer ' + token,
                  'accept': 'image/png'
                }
              }} style={styles.body.column.vignette.picture}/>
    <Text style={styles.body.column.vignette.text}>{name}</Text>
    <Text style={styles.body.column.vignette.text}>{surname}</Text>
    </TouchableOpacity>
  </View>
);

const Trombinoscope = ({ route, navigation }) => {

  const { token } = route.params;

  const [employeesList, setEmployeesList] = useState([]);
  const [employeesFiltered, setEmployeesFiltered] = useState([]);
  const [myID, setMyID] = useState(0);
  const [filter, setFilter] = useState('');

  const renderCards = (start) => {
    return employeesFiltered.map((employeesFiltered, index) => {
      if (index % 2 === start) {
        return <Card key={index} name={employeesFiltered.name} surname={employeesFiltered.surname} id={employeesFiltered.id} token={token} navigation={navigation} />;
      }
      return null;
    });
  };

  useEffect(() => {
    setEmployeesFiltered(employeesList.filter((employee) => {
      const fullName = `${employee.name} ${employee.surname}`;
      return fullName.toLowerCase().includes(filter.toLowerCase());
    }));
  }, [filter]);

  async function get_employees() {
    try {
      let response = await fetch(`${API_URL}api/user`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token
        },
      });
      let json = await response.json();
      if (response.status === 200) {
        console.log("ok employees");
        employees = json.map((employee) => employee);
        setEmployeesList(employees);
        setEmployeesFiltered(employees);
      } else {
        console.log('employees not ok');
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function get_my_info() {
    try {
        let response = await fetch(`${API_URL}api/user/me`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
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
  const [date, setDate] = useState('');
  const [hour, setHour] = useState('');
  const [day, setDay] = useState('');

  const getTime = () => {
    var day = new Date().getDay();
    var date = new Date().getDate();
    var month = new Date().getMonth() + 1;
    var year = new Date().getFullYear();
    var hours = new Date().getHours();
    var min = new Date().getMinutes();
    var sec = new Date().getSeconds();
    setDay(day);
    setHour(hours + 'h' + min);
    setDate(date + '/' + month + '/' + year);
  };

  useEffect(() => {
    getTime();
    get_employees();
    get_my_info();
  }, []);

  return (
    <LinearGradient colors={["#5064CC", "#121B56", "#000000"]} style={{ flex: 1 }}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.navigate("Profil", { token })} style={styles.header.logo}>
            <Image source={require("../../../assets/tromby.png")} style={styles.header.logo.image} />
            <Text style={styles.header.logo.text}>Widget</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress = {() => {navigation.navigate("Profil", { token })}} style={styles.header.image}>
            <Image
              source={{
                'method': 'GET',
                'uri': `https://masurao.fr/api/employees/${myID}/image`,
                headers: {
                  'Content-Type': 'image/png',
                  'X-Group-Authorization': API_TOKEN,
                  'Authorization': 'Bearer ' + token,
                  'accept': 'image/png'
                }
              }}
              style={styles.header.image.image}
            />
          </TouchableOpacity>
          <TextInput placeholder="Rechercher" style={styles.header.search} value={filter} onChangeText={value => setFilter(value)} />
        </View>
        <ScrollView style={styles.body}>
          <View style={{ flex: 1, flexDirection: "row" }}>
            <View style={styles.body.column}>
              {renderCards(0)}
            </View>
            <View style={styles.body.column}>
              <View style={styles.body.column.square}>
                <Text style={{ fontSize: widthScale(30), fontWeight: "bold" }}>{hour}</Text>
                <Text style={{ fontSize: widthScale(20), fontWeight: "bold" }}>{day == 1 ? "Lundi" : day == 2 ? "Mardi" : day == 3 ? "Mercredi" : day == 4 ? "Jeudi" : day == 5 ? "Vendredi" : day == 6 ? "Samedi" : "Dimanche"}</Text>
                <Text style={{ fontSize: widthScale(16), fontWeight: "bold" }}>{date}</Text>
              </View>
              {renderCards(1)}
            </View>
          </View>
        </ScrollView>
      </View>
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => navigation.navigate('Trombinoscope', { token })} >
          <Image source={require("../../../assets/trombi.png")} style={{ width: widthScale(40), height: heightScale(40), tintColor: "#FFF" }} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Widgets', { token, id: myID })} >
          <Image source={require("../../../assets/widget.png")} style={{ width: widthScale(30), height: heightScale(30), tintColor: "#FFF" }} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Profil', { token, id: myID })} >
          <Image source={require("../../../assets/profil.png")} style={{ width: widthScale(25), height: heightScale(25), tintColor: "#FFF" }} />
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
        width: widthScale(80),
        height: heightScale(80),
        resizeMode: "contain",
        borderRadius: widthScale(50),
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
        fontSize: widthScale(20),
        alignSelf: "center",
        bottom: 0,
        position: "absolute",
        right: widthScale(10),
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
      borderRadius: widthScale(10),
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
        borderRadius: widthScale(10),
        margin: widthScale(20),
        alignItems: "center",
        justifyContent: "center",
      },
      vignette: {
        width: "80%",
        height: heightScale(330),
        backgroundColor: "#FFF",
        borderRadius: widthScale(10),
        margin: widthScale(20),
        padding: widthScale(3),
        picture: {
          width: "100%",
          height: "75%",
          alignSelf: "center",
          borderRadius: widthScale(10),
        },
        text: {
          fontSize: widthScale(18),
          fontWeight: "bold",
          color: "#777",
          paddingLeft: widthScale(10),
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
})

export default Trombinoscope;