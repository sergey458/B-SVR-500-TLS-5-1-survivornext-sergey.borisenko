import { View, Text, Image, TextInput, ImageBackground } from 'react-native';
import { API_URL } from '../../../config';

const NewsPage = ({ route, navigation }) => {
  // const { token } = route.params;
  const [allNews, setAllNews] = useState([]);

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
          console.log(data);
          // setAllNews();
        }
      } catch (error) {
        console.error(error);
      }
    }
    fetchGetNews();
  }, []);

  <View>
    <ScrollView>
      {allNews.map(person => (
        <PeopleDisplay key={person.id} id={person.id} name={person.name} />
      ))}
    </ScrollView>
  </View>
}

export default NewsPage;