import { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { widthScale, heightScale } from '../../../utils/DimensionConverter/DimensionConverter';
import { API_URL } from '../../../../config';

const ToDoList = () => {

  const [tasks, setTasks] = useState();

  useEffect(() => {
    async function fetchTasks() {
      try {
        const result = await fetch(`${API_URL}api/task`, {
          method: 'GET',
          headers: {
            "Content-Type": "application/json",
            Accept: 'application/json',
            Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk2MjU1NTY5fQ.06TIKBPagY23f5fExd_mYjoKpPtw4ZkpyhhLhzYLneA"
          }
        });
        if (result.status == 200) {
          const data = await result.json();
          setTasks(data);
        }
      } catch (error) {
        console.error(error);
      }
    }
    fetchTasks();
  }, []);

  return (
    <View>
      {tasks && tasks[0] ? (
      <View style={{ backgroundColor: 'white', borderColor: 'white', borderWidth: widthScale(1), flexDirection: 'row', borderRadius: widthScale(20) }}>
        
      </View>
    ) : (
      <View style={{ backgroundColor: 'white', borderColor: 'white', borderWidth: widthScale(1), flexDirection: 'row', borderRadius: widthScale(20) }}>
        <Text>
          Aucune tâche désolé
        </Text>
      </View>
    )}
    </View>
  )
}

export default ToDoList;
