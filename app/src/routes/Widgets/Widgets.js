import { View, ScrollView, Text, Image } from 'react-native';
import WeatherReport from '../../components/Widgets/WeatherReport/WeatherReport';
import FaceGame from '../../components/Widgets/FaceGame/FaceGame';
import { heightScale, widthScale } from '../../utils/DimensionConverter/DimensionConverter';
import Chat from '../../components/Widgets/Chat/Chat';
import Birthday from '../../components/Widgets/Birthday/Birthday';
import News from '../../components/Widgets/News/News';
import ToDoList from '../../components/Widgets/ToDoList/ToDoList';

const Widgets = ({ route, navigation }) => {

  // const { token } = route.params;

  return (
    <View>
      <ScrollView style={{ paddingTop: heightScale(20) }}>
        <View style={{ marginHorizontal: widthScale(50), paddingBottom: heightScale(180) }}>
          <View style={{ paddingTop: heightScale(10) }} />
          <WeatherReport />
          <View>
            <FaceGame id='74' />
          </View>
          <View style={{paddingBottom: heightScale(50)}}/>
          <View style={{paddingBottom: heightScale(50)}}>
            <Chat id='74' />
          </View>
          <View>
            <News id='74'/>
          </View>
          <View>
            <Birthday />
          </View>
          <View>
            <ToDoList />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

export default Widgets;
