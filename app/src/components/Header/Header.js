import { View, Text, Image, TextInput, ImageBackground, TouchableOpacity } from 'react-native';
import { heightScale, widthScale, fontScale } from '../../utils/DimensionConverter/DimensionConverter';
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import AntIcon from "react-native-vector-icons/AntDesign";

const Header = ({routeName, setValue}) => {
  const navigation = useNavigation();

  return (
    <View style={{paddingTop: heightScale(60), paddingBottom: heightScale(10), paddingLeft: widthScale(10)}}>
      <TouchableOpacity onPress={() => {
        setValue(0);
        navigation.navigate('Widgets');
      }}>
        <AntIcon name="left" color={"black"} size={widthScale(20)} />
      </TouchableOpacity>
    </View>
  )
}

export default Header;
