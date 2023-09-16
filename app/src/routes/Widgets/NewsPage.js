import { View, Text, Image, TextInput, ImageBackground, ScrollView, TouchableOpacity, Button } from 'react-native';
import { API_URL } from '../../../config';
import { useEffect, useState } from 'react';
import { fontScale, heightScale, widthScale } from '../../utils/DimensionConverter/DimensionConverter';
import Header from '../../components/Header/Header';
import AntIcon from "react-native-vector-icons/AntDesign";

const NewsPage = ({ route, navigation }) => {
  const { token, id } = route.params;
  const [allNews, setAllNews] = useState([]);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [image, setImage] = useState("");
  const [isCreateInfo, setIsCreateInfo] = useState(false);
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

  async function fetchCreateNews() {
    if (title == '' || text == '')
      return;
    try {
      const result = await fetch(`${API_URL}api/news`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          Accept: 'application/json',
          Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk2MjU1NTY5fQ.06TIKBPagY23f5fExd_mYjoKpPtw4ZkpyhhLhzYLneA"
        },
        body: JSON.stringify({
          userId: '74',
          userName: 'Oliver Lewis',
          text: text,
          image: (image == "" ? "https://icon-library.com/images/none-icon/none-icon-1.jpg" : image),
          title: title,
        })
      });
      if (result.status == 200) {
        const data = await result.json();
        fetchGetNews();
        setTitle('');
        setText('');
        setImage('');
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <View>
      <Header routeName="Widgets" setValue={setNbrNotif} pageName='Informations' token={token} id={id} />
        <View style={{flexDirection: 'row', paddingTop: heightScale(10), paddingBottom: heightScale(10)}}>
        <TouchableOpacity style={{paddingLeft: widthScale(10)}} onPress={() => {
          setIsCreateInfo(!isCreateInfo);
        }}>
          <AntIcon name="plus" color={"black"} size={widthScale(20)} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {
          setIsCreateInfo(!isCreateInfo);
        }}>
        <Text style={{paddingLeft: widthScale(10)}}>
          {!isCreateInfo ? "Ouvrir la création d'information" : "Fermer la création d'information"}
        </Text>
        </TouchableOpacity>
        </View>
        { isCreateInfo && (
          <View style={{paddingLeft: widthScale(10)}}>
          <TextInput
            editable
            numberOfLines={1}
            maxLength={50}
            placeholder='Titre'
            onChangeText={text => {
              setTitle(text);
            }}
            value={title}
            style={{ backgroundColor: "lightblue", borderRadius: widthScale(7), fontSize: fontScale(13), paddingLeft: widthScale(10), paddingRight: widthScale(10), height: heightScale(30), width: widthScale(200) }}
          />
          <View style={{paddingBottom: heightScale(10)}}/>
          <TextInput
            editable
            numberOfLines={1}
            maxLength={500}
            placeholder='Contenu'
            onChangeText={text => {
              setText(text);
            }}
            value={text}
            style={{ backgroundColor: "lightblue", borderRadius: widthScale(7), fontSize: fontScale(13), paddingLeft: widthScale(10), paddingRight: widthScale(10), height: heightScale(50), width: widthScale(200) }}
          />
          <View style={{paddingBottom: heightScale(10)}}/>
          <TextInput
            editable
            numberOfLines={1}
            maxLength={100}
            placeholder='Lien image'
            onChangeText={text => {
              setImage(text);
            }}
            value={image}
            style={{ backgroundColor: "lightblue", borderRadius: widthScale(7), fontSize: fontScale(13), paddingLeft: widthScale(10), height: heightScale(30), width: widthScale(200) }}
          />
          <View style={{paddingBottom: heightScale(10)}}/>
          <View style={{width: widthScale(200)}}>
            <Button
              onPress={fetchCreateNews}
              title="Créer"
              color="blue"
            />
          </View>
          <View style={{paddingBottom: heightScale(10)}}/>
          </View>
        )}
      <ScrollView style={{ paddingTop: heightScale(15), paddingLeft: widthScale(10), paddingRight: widthScale(10)}}>
        {allNews.map((info, index) => (
          <View key={index}>
            <InfoCard title={info.title} description={info.text} name={info.userName} image={info.image} id={info._id} />
            <View style={{ paddingBottom: (index == allNews.length - 1) ? widthScale((!isCreateInfo ? 160 : 330)) : widthScale(40) }} />
          </View>
        ))}
      </ScrollView>
    </View>
  )
}

export default NewsPage;
