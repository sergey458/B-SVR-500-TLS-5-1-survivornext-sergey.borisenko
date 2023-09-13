import { View, Text, Image, TextInput, ImageBackground, TouchableOpacity, ScrollView } from 'react-native';
import { fontScale, heightScale, widthScale } from '../../../utils/DimensionConverter/DimensionConverter';
import { useState, useEffect, useRef } from 'react';
import CountDown from 'react-native-countdown-component';
import AntIcon from "react-native-vector-icons/AntDesign";
import { API_TOKEN, API_URL } from '../../../../config';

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
    <View style={{ flexDirection: 'row', borderTopWidth: 1, borderColor: 'lightgrey', justifyContent: 'space-between', alignItems: 'center' }}>
      <View style={{ paddingLeft: widthScale(5) }}>
        <TouchableOpacity>
          <AntIcon name="link" color={"lightblue"} size={widthScale(15)} />
        </TouchableOpacity>
      </View>
      <View style={{ paddingTop: heightScale(2), paddingBottom: heightScale(2), width: '75%' }}>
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
          style={{ backgroundColor: "lightblue", borderRadius: widthScale(7), fontSize: fontScale(10), paddingLeft: widthScale(10), paddingRight: widthScale(10) }}
        />
      </View>
      <View style={{ paddingRight: widthScale(5) }}>
        <TouchableOpacity onPress={() => {
          if (message == '')
            return;
          sendMessage(id, message, setMessage, allMessages, setAllMessages, index);
          setIndex(index + 1);
        }}>
          <AntIcon name="caretright" color={"lightblue"} size={widthScale(15)} />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const RightChat = ({ id }) => {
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

  const IconsPart = () => {

    return (
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', flex: 1, paddingRight: widthScale(10), paddingTop: heightScale(2), paddingBottom: heightScale(2), borderBottomWidth: 1, borderColor: 'lightgrey', backgroundColor: '#f2f5f5' }}>
        <TouchableOpacity>
          <AntIcon name="phone" color={"lightblue"} size={widthScale(18)} />
        </TouchableOpacity>
        <View style={{ paddingRight: widthScale(15) }} />
        <TouchableOpacity>
          <AntIcon name="camera" color={"lightblue"} size={widthScale(18)} />
        </TouchableOpacity>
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
      <ScrollView nestedScrollEnabled={true} ref={scrollViewRef} onLayout={scrollToBottom} style={{ height: heightScale(250) }}>
        {allMessages.map(message => (
          <Message key={message.key} id={message.id} message={message.text} />
        ))}
      </ScrollView>
    )
  }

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
          style={{ width: widthScale(20), height: heightScale(20), borderRadius: widthScale(90) }} />
      </View>
    )
  }

  const Message = ({ id, message }) => {
    return (
      <View style={{ flexDirection: 'row', paddingBottom: heightScale(7), paddingTop: heightScale(7), paddingLeft: heightScale(7), flex: 1, width: '95%' }}>
        <View style={{ paddingRight: widthScale(3) }}>
          <PeopleIcon userId={id} status={false} />
        </View>
        <View style={{ backgroundColor: 'lightblue', borderTopRightRadius: widthScale(5), borderBottomRightRadius: widthScale(5), flex: 1 }}>
          <Text style={{
            fontWeight: '400',
            fontSize: fontScale(10),
            margin: widthScale(3),
          }}>
            {message}
          </Text>
        </View>
      </View>
    )
  }

  return (
    <View style={{ flexDirection: 'column', borderLeftWidth: 1, borderColor: 'lightgrey', flex: 1 }}>
      {allMessages != [] &&
        <View>
          <IconsPart />
          <ChatBox />
          <ChatTextPart id={id} message={message} setMessage={setMessage} allMessages={allMessages} setAllMessages={setAllMessages} index={index} setIndex={setIndex} />
        </View>
      }
    </View>
  )
}

export default RightChat;