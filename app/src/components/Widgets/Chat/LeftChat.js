import { View, Text, Image, StyleSheet, TextInput, ImageBackground, ScrollView } from 'react-native';
import { fontScale, heightScale, widthScale } from '../../../utils/DimensionConverter/DimensionConverter';
import { useState, useEffect } from 'react';
import CountDown from 'react-native-countdown-component';
import { API_TOKEN } from '../../../../config';


const CircleStatus = ({ isConnected }) => {
  return <View style={isConnected ? styles.circleGreen : styles.circleRed} />;
};

const PeopleIcon = ({ userId, isConnected, status }) => {
  return (
    <View>
      <Image source={{
        uri: `https://masurao.fr/api/employees/${userId}/image`,
        method: 'GET',
        headers: {
          Accept: 'image/png',
          'X-Group-Authorization': API_TOKEN,
          Authorization: 'Bearer ' + "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk2MjQwOTMxfQ.vxtxJJTR55QDPPmn3RVClyfzN35XQinlUrvGfJXf2ME"
        } // temporaire remplacer le token en brut par la variable token
      }}
        style={{ width: widthScale(25), height: heightScale(25), borderRadius: widthScale(90) }} />
      {status && (
        <CircleStatus isConnected={isConnected} />
      )}
    </View>
  )
}

const PeopleDisplay = ({ id, name }) => {
  return (
    <View style={{ flexDirection: 'row', paddingBottom: heightScale(7), paddingTop: heightScale(7), paddingLeft: heightScale(7) }}>
      <PeopleIcon userId={id} isConnected={true} status={true} />
      <Text style={{
        paddingLeft: widthScale(7),
        paddingTop: heightScale(2),
        fontWeight: '300',
        fontSize: fontScale(10)
      }}>
        {name}
      </Text>
    </View>
  )
}

const LeftChat = () => {
  const peopleData = [
    { id: 71, name: 'Sophia Mitchell' },
    { id: 3, name: 'Jane Smith' },
    { id: 26, name: 'Jacob Bell' },
    { id: 39, name: 'Émily Cooper' },
    { id: 47, name: 'Olivia Collins' },
  ];

  return (
    <View style={{borderRightWidth: widthScale(1), borderColor: 'lightgrey'}}>
      <ScrollView nestedScrollEnabled={true} style={{ height: heightScale(150), paddingRight: widthScale(10) }}>
        {peopleData.map(person => (
          <PeopleDisplay key={person.id} id={person.id} name={person.name} />
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  circleGreen: {
    width: widthScale(13),
    height: heightScale(13),
    borderRadius: widthScale(50),
    backgroundColor: "green",
    position: 'absolute',
    marginLeft: widthScale(15),
    marginTop: widthScale(13),
    borderColor: 'white',
    borderWidth: widthScale(1),
  },
  circleRed: {
    width: widthScale(13),
    height: heightScale(13),
    borderRadius: widthScale(50),
    backgroundColor: "red",
    position: 'absolute',
    marginLeft: widthScale(15),
    marginTop: widthScale(13),
    borderColor: 'white',
    borderWidth: widthScale(1),
  }
});

export default LeftChat;
