import { View, Text, Image, TextInput, ImageBackground, ScrollView, TouchableOpacity } from 'react-native';
import { API_URL, API_TOKEN } from '../../../config';
import { useEffect, useState, useRef } from 'react';
import { fontScale, heightScale, widthScale } from '../../utils/DimensionConverter/DimensionConverter';
import Header from '../../components/Header/Header';
import AntIcon from "react-native-vector-icons/AntDesign";

const sendMessage = (id, message, setMessage, allMessages, setAllMessages, index) => {

  async function fetchGetMessage() {
    try {
      const result = await fetch(`${API_URL}api/message`, {
        method: 'GET',
        headers: {
          "Content-Type": "application/json",
          Accept: 'application/json',
          Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk2MjU1NTY5fQ.06TIKBPagY23f5fExd_mYjoKpPtw4ZkpyhhLhzYLneA"
        }
      });
      if (result.status == 200) {
        const data = await result.json();
        let messagesTmp = [];
        for (let i = 0; i < data.length; i++)
          messagesTmp.push({ text: data[i].text, id: data[i].userId, key: data[i]._id });
        setAllMessages(messagesTmp);
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function fetchSaveMessage() {
    try {
      const result = await fetch(`${API_URL}api/message`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          Accept: 'application/json',
          Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk2MjU1NTY5fQ.06TIKBPagY23f5fExd_mYjoKpPtw4ZkpyhhLhzYLneA"
        },
        body: JSON.stringify({
          text: message,
          userId: id,
        })
      });
      if (result.status == 200) {
        setMessage('');
        fetchGetMessage();
      }
    } catch (error) {
      console.error(error);
    }
  }
  fetchSaveMessage();
}

const ChatTextPart = ({ id, message, setMessage, allMessages, setAllMessages, index, setIndex }) => {
  return (
    <View style={{flexDirection: 'row', borderTopWidth: 1,borderColor: 'lightgrey', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', bottom: 0, left: 0, right: 0 }}>
      <View style={{ paddingLeft: widthScale(10) }}>
        <TouchableOpacity>
          <AntIcon name="link" color={"lightblue"} size={widthScale(20)} />
        </TouchableOpacity>
      </View>
      <View style={{ paddingTop: heightScale(2), paddingBottom: heightScale(2), width: '80%', height: 50}}>
        <TextInput
          editable
          numberOfLines={1}
          maxLength={50}
          placeholder='Écrivez votre message ici'
          onChangeText={text => {
            setMessage(text);
          }}
          onSubmitEditing={() => {
            if (message == '')
              return;
            sendMessage(id, message, setMessage, allMessages, setAllMessages, index);
            setIndex(index + 1);
          }}
          value={message}
          style={{ backgroundColor: "lightblue", borderRadius: widthScale(7), fontSize: fontScale(13), paddingLeft: widthScale(5), paddingRight: widthScale(10), height: heightScale(50) }}
        />
      </View>
      <View style={{ paddingRight: widthScale(10) }}>
        <TouchableOpacity onPress={() => {
          if (message == '')
            return;
          sendMessage(id, message, setMessage, allMessages, setAllMessages, index);
          setIndex(index + 1);
        }}>
          <AntIcon name="caretright" color={"lightblue"} size={widthScale(20)} />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const ChatPage = ({ route, navigation }) => {

  const { id } = route.params;
  const [message, setMessage] = useState('');
  const [allMessages, setAllMessages] = useState([]);
  const [index, setIndex] = useState(100);
  const [isEdited, setIsEdited] = useState(false);
  const scrollViewRef = useRef(null);

  useEffect(() => {
    async function fetchGetMessage() {
      try {
        const result = await fetch(`${API_URL}api/message`, {
          method: 'GET',
          headers: {
            "Content-Type": "application/json",
            Accept: 'application/json',
            Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk2MjU1NTY5fQ.06TIKBPagY23f5fExd_mYjoKpPtw4ZkpyhhLhzYLneA"
          }
        });
        if (result.status == 200) {
          const data = await result.json();
          let messagesTmp = [];
          for (let i = 0; i < data.length; i++)
            messagesTmp.push({ text: data[i].text, id: data[i].userId, key: data[i]._id });
          setAllMessages(messagesTmp);
        }
      } catch (error) {
        console.error(error);
      }
    }
    fetchGetMessage();
  }, []);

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
          style={{ width: widthScale(70), height: heightScale(70), borderRadius: widthScale(100) }} />
      </View>
    )
  }

  const Message = ({ id, message, isLast }) => {
    return (
      <View style={{ flexDirection: 'row', paddingBottom: heightScale(7), paddingTop: heightScale(7), paddingLeft: heightScale(7), flex: 1, width: '95%' }}>
        <View style={{ paddingRight: widthScale(10) }}>
          <PeopleIcon userId={id} status={false} />
        </View>
        <View style={{ backgroundColor: 'lightblue', paddingLeft: widthScale(5), borderTopRightRadius: widthScale(10), borderBottomRightRadius: widthScale(10), flex: 1 }}>
          <Text style={{
            fontWeight: '400',
            color: 'black',
            fontSize: fontScale(15),
            margin: widthScale(3),
          }}>
            {message}
          </Text>
        </View>
      </View>
    )
  }

  const scrollToBottom = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: false });
    }
  };

  const ChatBox = () => {
    return (
      <View style={{paddingBottom: heightScale(158)}}>
        <ScrollView nestedScrollEnabled={true} ref={scrollViewRef} onLayout={scrollToBottom}>
          {allMessages.map((message, index) => (
            <Message key={message.key} id={message.id} message={message.text} isLast={index == allMessages.length - 1 ? true : false}/>
          ))}
        </ScrollView>
      </View>
    )
  }

  return (
    <View style={{flex: 1}}>
      <Header routeName="Widgets" pageName='Discussion'/>
      <ChatBox/>
      <ChatTextPart id={id} message={message} setMessage={setMessage} allMessages={allMessages} setAllMessages={setAllMessages} index={index} setIndex={setIndex} />
    </View>
  )
}

export default ChatPage;
