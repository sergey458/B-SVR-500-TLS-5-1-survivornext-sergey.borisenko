import { View, Text, Image, TextInput, ImageBackground, TouchableOpacity } from 'react-native';
import { heightScale, widthScale, fontScale } from '../../utils/DimensionConverter/DimensionConverter';
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import AntIcon from "react-native-vector-icons/AntDesign";

const Header = ({routeName, setValue, pageName, token, id}) => {
  const navigation = useNavigation();

  return (
    <View style={{paddingTop: heightScale(60), paddingBottom: heightScale(10), paddingLeft: widthScale(10), flexDirection: 'row', alignItems: 'center'}}>
      <TouchableOpacity onPress={() => {
        if (setValue)
          setValue(0);
        navigation.navigate('Widgets', { token, id });
      }}>
        <AntIcon name="left" color={"black"} size={widthScale(20)} />
      </TouchableOpacity>
      <View style={{paddingLeft: widthScale(125)}}>
        <Text style={{fontSize: fontScale(20)}}>
        {pageName}
        </Text>
      </View>
    </View>
  )
}

export default Header;
