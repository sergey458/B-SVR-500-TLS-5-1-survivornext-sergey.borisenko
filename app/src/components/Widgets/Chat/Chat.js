import { View, Text, Image, TextInput, ImageBackground } from 'react-native';
import { heightScale, widthScale } from '../../../utils/DimensionConverter/DimensionConverter';
import { useState, useEffect } from 'react';
import CountDown from 'react-native-countdown-component';
import LeftChat from './LeftChat';
import RightChat from './RightChat';

const Chat = ({ id }) => {
    return (
        <View style={{ backgroundColor: 'white', borderColor: 'lightgrey', borderWidth: widthScale(1), flexDirection: 'row', borderRadius: widthScale(7) }}>
            <LeftChat />
            <View style={{ paddingRight: widthScale(10) }} />
            <RightChat id={id}/>
        </View>
    )
}

export default Chat;