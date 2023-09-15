import { View, Text, Image, TextInput, ImageBackground, ScrollView } from 'react-native';
import { API_URL } from '../../../config';
import { useEffect, useState } from 'react';
import { fontScale, heightScale, widthScale } from '../../utils/DimensionConverter/DimensionConverter';
import Header from '../../components/Header/Header';

const NewsPage = ({ route, navigation }) => {
  const { token, id } = route.params;
  const [allNews, setAllNews] = useState([]);
  const { setNbrNotif } = route.params;

  const InfoCard = ({ title, name, description, id, image }) => {
    return (
      <View style={{ flex: 1, flexDirection: 'row'}} key={id}>
        <View>
          <Image source={{ uri: image }} style={{ width: widthScale(125), height: heightScale(75) }} />
        </View>
        <View style={{flexDirection: 'column', paddingLeft: widthScale(10)}}>
          <Text style={{ fontSize: fontScale(12), width: '90%', textDecorationLine: 'underline', }}>
            {title}
          </Text>
          <View style={{paddingTop: heightScale(2), flexDirection: 'row'}}>
            <Text style={{ fontSize: fontScale(10), paddingRight: widthScale(5), color: '#fcba03' }}>
              Par
            </Text>
            <Text style={{ fontSize: fontScale(10), paddingBottom: heightScale(10) }}>
              {name}
            </Text>
          </View>
          <Text style={{ fontSize: fontScale(9), width: '80%', color: 'grey'}}>
            {description}
          </Text>
        </View>
      </View>
    );
  }

  useEffect(() => {
    async function fetchGetNews() {
      try {
        const result = await fetch(`${API_URL}api/news`, {
          method: 'GET',
          headers: {
            "Content-Type": "application/json",
            Accept: 'application/json',
            Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk2MjU1NTY5fQ.06TIKBPagY23f5fExd_mYjoKpPtw4ZkpyhhLhzYLneA"
          }
        });
        if (result.status == 200) {
          const data = await result.json();
          setAllNews(data);
        }
      } catch (error) {
        console.error(error);
      }
    }
    fetchGetNews();
  }, []);

  return (
    <View>
      <Header routeName="Widgets" setValue={setNbrNotif} pageName='Informations' token={token} id={id} />
      <ScrollView style={{ paddingTop: heightScale(15), paddingLeft: widthScale(10), paddingRight: widthScale(10)}}>
        {allNews.map((info, index) => (
          <View key={index}>
            <InfoCard title={info.title} description={info.text} name={info.userName} image={info.image} id={info._id} />
            <View style={{ paddingBottom: (index == allNews.length - 1) ? widthScale(120) : widthScale(40) }} />
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

export default NewsPage;
