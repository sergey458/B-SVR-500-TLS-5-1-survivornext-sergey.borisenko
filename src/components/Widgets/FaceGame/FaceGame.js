import { View, Text, Image, TextInput, ImageBackground } from 'react-native';
import { heightScale, widthScale } from '../../../utils/DimensionConverter/DimensionConverter';
import { useState } from 'react';
import ConfettiCannon from 'react-native-confetti-cannon';

const image = { uri: "https://images3.alphacoders.com/677/677583.png" }

const FaceGame = () => {

  const [value, setValue] = useState('');
  const [isPlayed, setIsPlayed] = useState(false);

  const checkResult = () => {
    if (value == "Ok") { // valeur de la db
      setIsPlayed(true);
    } else {
      setValue("");
    }
  }

  if (!isPlayed) {
    return (
      <View style={{
        maxWidth: widthScale(260),
        height: heightScale(180),
      }}>
        <View style={{ borderTopRightRadius: widthScale(10), borderTopLeftRadius: widthScale(10), backgroundColor: "white", width: widthScale(120) }}>
          <View style={{ paddingLeft: widthScale(7) }}>
            <Text style={{
              fontStyle: 'italic',
            }}>
              Personne du jour
            </Text>
          </View>
        </View>
        <ImageBackground
          resize Mode="cover" source={image}>
          <View style={{ paddingTop: heightScale(50), paddingLeft: widthScale(10), paddingBottom: heightScale(30), borderColor: "white", borderWidth: 3, height: heightScale(150) }}>
            <Image source={{
              uri: `https://masurao.fr/api/employees/71/image`,
              method: 'GET',
              headers: {
                Accept: 'image/png',
                'X-Group-Authorization': '8rWfr_UZvzXrP1PhtkEWDqgYJXdm1fzN',
                Authorization: 'Bearer ' + "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk2MjQwOTMxfQ.vxtxJJTR55QDPPmn3RVClyfzN35XQinlUrvGfJXf2ME"
              } // temporaire remplacer le token en brut par la variable token
            }}
              style={{ width: "50%", height: heightScale(40), borderRadius: widthScale(10), borderColor: "white", borderWidth: 1 }} />
          </View>
        </ImageBackground>
        <TextInput
          editable
          numberOfLines={1}
          maxLength={20}
          placeholder='Nom prénom'
          onChangeText={text => {
            setValue(text);
          }}
          onSubmitEditing={checkResult}
          value={value}
          style={{ padding: 10, backgroundColor: "white", height: heightScale(50), borderRadius: widthScale(2) }}
        />
      </View>
    );
  } else {
    return (
      // <View style={{
      //   maxWidth: widthScale(260),
      //   height: heightScale(180),
      //   backgroundColor: "white"
      // }}>
      //   <View>
      //     <ConfettiCannon
      //       count={500}
      //       origin={{ x: 0, y: 0 }}
      //       fallSpeed={5000}
      //       autoStart={true}
      //       fadeOut={true}
      //     />
      //   </View>
      // </View>

      <View style={{
        maxWidth: widthScale(260),
        height: heightScale(180),
      }}>
        <View style={{ borderTopRightRadius: widthScale(10), borderTopLeftRadius: widthScale(10), backgroundColor: "white", width: widthScale(120) }}>
          <View style={{ paddingLeft: widthScale(7) }}>
            <Text style={{
              fontStyle: 'italic',
            }}>
              Personne du jour
            </Text>
            <View style={{alignItems: 'center'}}>
              <Text>
                Bravo !
              </Text>
              <Text>
                Vous avez trouver la personne du jour.
              </Text>
              <Text>
                Revenez demain pour un nouveau challenge :p
              </Text>
            </View>
          </View>
        </View>
      </View>
    )
  }
}

export default FaceGame;