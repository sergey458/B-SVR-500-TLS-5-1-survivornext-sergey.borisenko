import { View, Text, Image } from "react-native";
import { fontScale, heightScale, widthScale } from "../../../utils/DimensionConverter/DimensionConverter";
import { useEffect, useState } from "react";
import { API_TOKEN, API_URL } from "../../../../config";
import moment from "moment/moment";
import AntIcon from "react-native-vector-icons/AntDesign";

const Birthday = ({ token }) => {

  const [user, setUser] = useState();

  useEffect(() => {
    async function fetchBirthday() {
      try {
        const result = await fetch(`${API_URL}api/birthday`, {
          method: 'GET',
          headers: {
            "Content-Type": "application/json",
            Accept: 'application/json',
            Authorization: token
          }
        });
        if (result.status == 200) {
          const data = await result.json();
          const birth_date = moment(new Date(data.birth_date)).format("MMM DD");
          setUser({ ...data, birth_date });
        }
      } catch (error) {
        console.error(error);
      }
    }
    fetchBirthday();
  }, []);

  return (
    <View style={{ backgroundColor: '#474ffe', borderColor: '#474ffe', borderWidth: widthScale(1), flexDirection: 'row', borderRadius: widthScale(20), width: widthScale(150), height: heightScale(150) }}>
      {user && (
        <View>
          <View style={{ paddingLeft: widthScale(10), paddingTop: heightScale(10) }} >
            <Image source={{
              uri: `https://masurao.fr/api/employees/${user.id}/image`,
              method: 'GET',
              headers: {
                Accept: 'image/png',
                'X-Group-Authorization': API_TOKEN,
                Authorization: 'Bearer ' + token
              } // temporaire remplacer le token en brut par la variable token
            }}
            style={{ width: widthScale(50), height: heightScale(50), borderRadius: widthScale(90) }} />
          </View>
          <Text style={{ paddingLeft: widthScale(10), paddingTop: widthScale(10), width: "100%", color: "white", fontWeight: "bold", fontSize: fontScale(13) }}>
            {user.name}'s birthday
          </Text>
          <Text style={{ paddingLeft: widthScale(10), color: "white", opacity:.50, fontSize: fontScale(12) }} >
            {user.birth_date}, 2023
          </Text>
          <View style={{ alignSelf: "flex-end" }} >
            <AntIcon name="gift" color={"#b3acff"} size={widthScale(30)} />
          </View>
        </View>
      )}
    </View>
  )
}

export default Birthday;
