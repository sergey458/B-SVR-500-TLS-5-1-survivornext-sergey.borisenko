import { View, ScrollView, Text } from 'react-native';
import WeatherReport from '../../components/Widgets/WeatherReport/WeatherReport';
import FaceGame from '../../components/Widgets/FaceGame/FaceGame';
import { heightScale, widthScale } from '../../utils/DimensionConverter/DimensionConverter';

const Widgets = ({ route, navigation }) => {

  // const { token } = route.params;

  return (
    <View>
      <ScrollView style={{ paddingTop: heightScale(20) }}>
        <View style={{ marginHorizontal: widthScale(50), paddingBottom: heightScale(180) }}>
          <View style={{ paddingTop: heightScale(10) }} />
          <WeatherReport />
          <View style={{width: 300}}>
            <FaceGame id='74'/>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

export default Widgets;