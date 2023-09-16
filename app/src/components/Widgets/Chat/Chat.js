import { View, Text, Image, TextInput, ImageBackground, TouchableOpacity } from 'react-native';
import { heightScale, widthScale } from '../../../utils/DimensionConverter/DimensionConverter';
import { useState, useEffect } from 'react';
import CountDown from 'react-native-countdown-component';
import LeftChat from './LeftChat';
import RightChat from './RightChat';
import { useNavigation } from '@react-navigation/native';

const Chat = ({ id, token }) => {
  const navigation = useNavigation();

    return (
          <View style={{ backgroundColor: 'white', borderColor: 'lightgrey', borderWidth: widthScale(0), flexDirection: 'row', borderRadius: widthScale(7) }}>
                <LeftChat />
              <TouchableOpacity onPress={() => {
                navigation.navigate('ChatPage', {
                  id,
                  token
                });
              }}>
              <View style={{ height: heightScale(150), paddingRight: widthScale(10), paddingLeft: widthScale(30), paddingTop: widthScale(7)}}>
              <Image source={{
                uri: `https://png.pngtree.com/png-vector/20190927/ourlarge/pngtree-email-icon-png-image_1757854.jpg`
              }}
                style={{ width: widthScale(150), height: heightScale(140)}} />
              </View>
            </TouchableOpacity>
          </View>
    )
}

export default Chat;
