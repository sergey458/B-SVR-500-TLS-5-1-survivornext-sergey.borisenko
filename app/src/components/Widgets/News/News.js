import { View, Text, Image, TextInput, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import { heightScale, widthScale, fontScale } from '../../../utils/DimensionConverter/DimensionConverter';
import { useState, useEffect } from 'react';
import { API_TOKEN, API_URL } from '../../../../config';
import { useNavigation } from '@react-navigation/native';

const CircleStatus = ({ nbrNotif }) => {
  return (
    <View style={styles.circleRed}>
      <Text style={{color: 'white', fontSize: fontScale(17)}}>
        {nbrNotif}
      </Text>
    </View>
  )
};

const News = ({id, token}) => {
  const [firstNew, setFirstNew] = useState([]);
  const [nbrNotif, setNbrNotif] = useState(0);
  const navigation = useNavigation();

  useEffect(() => {
    async function fetchGetNews() {
      try {
        const result = await fetch(`${API_URL}api/news`, {
          method: 'GET',
          headers: {
            "Content-Type": "application/json",
            Accept: 'application/json',
            Authorization: token
          }
        });
        if (result.status == 200) {
          const data = await result.json();
          setFirstNew(data[0]);
        }
      } catch (error) {
        console.error(error);
      }
    }

    async function fetchGetNbrNotif() {
      try {
        const result = await fetch(`${API_URL}api/user/notifications/${id}`, {
          method: 'GET',
          headers: {
            "Content-Type": "application/json",
            Accept: 'application/json',
            Authorization: token
          }
        });
        if (result.status == 200) {
          const data = await result.json();
          setNbrNotif(data.notifications);
        }
      } catch (error) {
        console.error(error);
      }
    }

    fetchGetNews();
    fetchGetNbrNotif();
  }, []);

  async function fetchSetNotifChecked() {
    try {
      const result = await fetch(`${API_URL}api/user/reset/${id}`, {
        method: 'GET',
        headers: {
          "Content-Type": "application/json",
          Accept: 'application/json',
          Authorization: token
        }
      });
      console.log(result.status);
      if (result.status == 200) {
        console.log("ok");
      }
    } catch (error) {
      console.error(error);
    }
  }

  const functionX = (newValue) => {
    setNbrNotif(newValue);
  };

  return (
    <TouchableOpacity onPress={() => {
      fetchSetNotifChecked();
      navigation.navigate('NewsPage', {
        setNbrNotif: (value) => functionX(value),
        token,
        id
      });
    }}>
    {nbrNotif > 0 &&
      <CircleStatus nbrNotif={nbrNotif}/>
    }
      <View style={{backgroundColor: 'white', borderRadius: widthScale(10)}}>
        <Image source={{ uri: firstNew.image }} style={{ width: '100%', height: heightScale(100), borderTopLeftRadius: widthScale(10), borderTopRightRadius: widthScale(10) }} />
        <View style={{marginHorizontal: widthScale(15), marginVertical: widthScale(10)}}>
          <Text style={{color: 'lightgrey', fontSize: fontScale(10), paddingBottom: heightScale(5)}}>
            News - 6 hours
          </Text>
          <Text style={{color: 'black', fontSize: fontScale(10), fontWeight: '500', paddingBottom: heightScale(3)}}>
            {firstNew.title}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  circleRed: {
    alignItems: 'center',
    width: widthScale(30),
    height: heightScale(30),
    borderRadius: widthScale(50),
    backgroundColor: "red",
    position: 'absolute',
    marginLeft: widthScale(-7),
    marginTop: widthScale(-10),
    borderColor: 'white',
    borderWidth: widthScale(1),
    zIndex: 1,
  }
});

export default News;
