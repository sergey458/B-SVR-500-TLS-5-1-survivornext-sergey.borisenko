import { View, Text, Image, TextInput, ImageBackground } from 'react-native';
import { heightScale, widthScale } from '../../../utils/DimensionConverter/DimensionConverter';
import { useState, useEffect } from 'react';
import CountDown from 'react-native-countdown-component';

const image = { uri: "https://images3.alphacoders.com/677/677583.png" }

const FaceGame = ({ id }) => {

  const [data, setData] = useState(1);
  const [value, setValue] = useState('');
  const [time, setTime] = useState();
  const [isPlayed, setIsPlayed] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await fetch(`http://10.15.192.96:3000/api/facegame`, {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk2MjU1NTY5fQ.06TIKBPagY23f5fExd_mYjoKpPtw4ZkpyhhLhzYLneA"
          }
        });
        if (result.status == 200) {
          const data = await result.json();
          setData(data);
        }
      } catch (error) {
        console.error(error);
      }
    }

    async function isPlayedGameFetch() {
      try {
        const result = await fetch(`http://10.15.192.96:3000/api/user/${id}`, {
          method: 'GET',
          headers: {
            "Content-Type": "application/json",
            Accept: 'application/json',
            Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk2MjU1NTY5fQ.06TIKBPagY23f5fExd_mYjoKpPtw4ZkpyhhLhzYLneA"
          }
        });
        if (result.status == 200) {
          const data = await result.json();
          if (data.playedFG == true) {
            setIsPlayed(true);
            setTime(timeBeforeTomorrow());
          } else
            setIsPlayed(false);
        }
      } catch (error) {
        console.error(error);
      }
    }

    isPlayedGameFetch();
    fetchData();
  }, []);

  const timeBeforeTomorrow = () => {
    const now = new Date();

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    const differenceEnMillisecondes = tomorrow - now;
    const result = Math.floor(differenceEnMillisecondes / 1000);

    return result;
  }

  async function finishedGame() {
    setValue("");
    try {
      const result = await fetch(`http://10.15.192.96:3000/api/facegame`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          Accept: 'application/json',
          Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk2MjU1NTY5fQ.06TIKBPagY23f5fExd_mYjoKpPtw4ZkpyhhLhzYLneA"
        },
        body: JSON.stringify({
          name: value,
          id,
        })
      });
      if (result.status == 200) {
        const data = await result.json();
        if (data.done == true) {
          console.log("DONE");
          setIsPlayed(true);
          setTime(timeBeforeTomorrow());
        } else
          console.log("NOT DONE");
      }
    } catch (error) {
      console.error(error);
    }
  }

  const checkResult = () => {
    finishedGame();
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
              uri: `https://masurao.fr/api/employees/${data.userId}/image`,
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
      <View style={{
        maxWidth: widthScale(260),
        height: heightScale(180),
      }}>
        <View>

          <View style={{ width: widthScale(120) }}>
            <View style={{ borderTopRightRadius: widthScale(10), borderTopLeftRadius: widthScale(10), paddingLeft: widthScale(7), backgroundColor: "white" }}>

              <Text style={{
                fontStyle: 'italic',
              }}>
                Personne du jour
              </Text>
            </View>

            <View style={{ alignItems: 'center', width: widthScale(250), backgroundColor: "white" }}>
              <View style={{ paddingBottom: heightScale(10), paddingTop: heightScale(10) }}>
                <Text>
                  Vous avez réussi le défi quotidien !
                </Text>
              </View>
              {time && (
                <View style={{ paddingBottom: heightScale(10) }}>
                  <CountDown
                    size={20}
                    until={time}
                    onFinish={() => alert('Vous pouvez de nouveau jouer !')}
                    digitStyle={{ backgroundColor: '#FFF', borderWidth: 2, borderColor: 'lightblue' }}
                    digitTxtStyle={{ color: 'lightblue' }}
                    timeLabelStyle={{ color: 'red', fontWeight: 'bold' }}
                    separatorStyle={{ color: 'lightblue' }}
                    timeToShow={['H', 'M', 'S']}
                    timeLabels={{ m: null, s: null }}
                    showSeparator
                  />
                </View>
              )
              }
            </View>
          </View>
        </View>
      </View>
    )
  }
}

export default FaceGame;