import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import axios from "axios"
import * as Location from "expo-location";
import { useEffect, useState } from 'react';
import { isSameDay, format } from "date-fns";
import { fr } from "date-fns/locale"
import { fontScale, heightScale, widthScale } from '../../utils/DimensionConverter/DimensionConverter';
import Header from '../../components/Header/Header';

const COLOR = "#54565B"
const API_URL = (lat, lon) => `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=377459704e1f43967a4f80a3996b91b7&lang=fr&units=metric`;
const getIcon = (icon) => `http://openweathermap.org/img/wn/${icon}@4x.png`;

const Weather = ({ forecast }) => {
  return (
    <View style={styles.containerWeather} >
      <Text>{forecast.hour}h</Text>
      <Image
        source={{ uri: getIcon(forecast?.icon) }}
        style={styles.imageWeather}
      />
      <Text style={styles.tempWeather}>{forecast.temp}°C</Text>
    </View>
  )
};

const Forecasts = ({ data }) => {
  const [forecasts, setForecasts] = useState([])

  useEffect(() => {
    if (data == null)
      return;
    const forecastsData = data.list.map((forecast, index) => {
      const dt = new Date(forecast.dt * 1000);
      return ({
        date: dt,
        hour: dt.getHours(),
        temp: Math.round(forecast.main.temp),
        icon: forecast.weather[0].icon,
        name: format(dt, "EEEE", { locale: fr }),
        key: index,
      });
    })
    setForecasts(forecastsData);
  }, [data])

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{paddingTop: heightScale(15)}}
    >
      {forecasts.map((forecastValue, index) => {
        return (
          <View key={forecastValue.key} style={{ marginHorizontal: widthScale(2)}}>
            <Text style={{ fontSize: fontScale(10), textAlign: "center", paddingBottom: widthScale(6)}}>
              {forecastValue.name}
            </Text>
            <Weather forecast={forecastValue} />
          </View>
        )
      })}
    </ScrollView>
  )
};

const CurrentWeather = ({ data }) => {
  const [currentWeather, setCurrentWeather] = useState(null)

  useEffect(() => {
    if (data == null)
      return;
    const currentW = data.list.filter(forecast => {
      const today = new Date().getTime() + Math.abs(data.city.timezone * 1000);
      const forecastDate = new Date(forecast.dt * 1000);
      return isSameDay(today, forecastDate);
    })
    setCurrentWeather(currentW[0]);
  }, [data])

  return (
    <View style={styles.containerCurrentWeather}>
      <Text style={styles.cityCurrentWeather} >{data?.city?.name}</Text>
      <Text style={styles.todayCurrentWeather} >Aujourd'hui</Text>

      <Image
        source={{ uri: getIcon(currentWeather?.weather[0].icon) }}
        style={styles.imageCurrentWeather}
      />

      <Text style={styles.tempCurrentWeather} >{Math.round(currentWeather?.main.temp)}°C</Text>
      <Text style={styles.descriptionCurrentWeather} >{currentWeather?.weather[0].description}</Text>
    </View>
  )
}

const WeatherReport = ({ route, navigation }) => {
  const [data, setData] = useState(null);
  const { token, id } = route.params;

  useEffect(() => {
    const getCoordinates = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted")
        return;

      const userLocation = await Location.getCurrentPositionAsync();
      getWeather(userLocation);
    }

    getCoordinates();
  }, [])

  const getWeather = async (location) => {
    try {
      const response = await axios.get(API_URL(location.coords.latitude, location.coords.longitude));
      setData(response.data);
    } catch (e) {
      console.log("Erreur");
    }
  };

  return (
    <View>
      <Header routeName="Widgets" pageName='Meteo' token={token} id={id} />
      <View style={{backgroundColor: "lightblue", borderColor: "black", paddingTop: heightScale(100), paddingBottom: "100%", paddingRight: widthScale(8), paddingLeft: widthScale(8)}}>
        <CurrentWeather data={data} />
        <View style={{paddingBottom: heightScale(50)}}/>
        <Forecasts data={data} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  containerCurrentWeather: {
    alignItems: "center",
  },
  cityCurrentWeather: {
    fontSize: fontScale(30),
    fontWeight: "500",
    color: COLOR
  },
  todayCurrentWeather: {
    fontSize: fontScale(17),
    fontWeight: "300",
    color: COLOR
  },
  imageCurrentWeather: {
    width: widthScale(90),
    height: heightScale(60),
    marginTop: heightScale(15),
    marginBottom: heightScale(15),
  },
  tempCurrentWeather: {
    fontSize: fontScale(38),
    fontWeight: "bold",
    color: COLOR,
  },
  descriptionCurrentWeather: {
    fontSize: fontScale(20),
    fontWeight: "bold",
    color: COLOR
  },
  containerWeather: {
    height: heightScale(100),
    width: widthScale(60),
    justifyContent: "center",
    alignItems: "center",
    borderRadius: widthScale(50),
  },
  imageWeather: {
    width: widthScale(45),
    height: heightScale(45),
  },
  tempWeather: {
    fontSize: fontScale(15),
    fontWeight: "bold"
  }
})

export default WeatherReport;
