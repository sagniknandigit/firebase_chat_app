import { StyleSheet, Text, View, FlatList,TextInput} from 'react-native'
import React,{useState} from 'react'


const DisplayUsers = () => {
  const sampleData=[
  {
    userId:'1',
    id:'1',
    title:'delectus aut autem',
    completed:'false'
  },
  {
    userId:'2',
    id:'2',
    title:'quis ut nam facilis et officia qui',
    completed:'false'
  },
  {
    userId:'3',
    id:'3',
    title:'fugiat veniam minus',
    completed:'false'
  },
  {
    userId:'1',
    id:'4',
    title:'et porro tempora',
    completed:'true'
  },
  {
    userId:'1',
    id:'5',
    title:'laboriosam mollitia et enim quasi adipisci quia provident illum',
    completed:'false'
  },
  {
    userId:'1',
    id:'6',
    title:'qui ullam ratione faebfqbfuqehfuewf',
    completed:'false'
  }
];
const [searchTitle,setSearchTitle]=useState('');
const [theme,setTheme]=useState();
  return (
    <View style={styles.container}>
      <TextInput placeholder='Enter title' value={searchTitle} onChangeText={val=>setSearchTitle(val)}></TextInput>
      <Button title='Theme' onPress={()=>}></Button>
      <FlatList 
      data={sampleData}
      keyExtractor={(item)=>item.id}
      renderItem={({item})=>(
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.status}>{item.completed}</Text>
      )}/>
    </View>
  )
}

export default DisplayUsers

const styles = StyleSheet.create({
  container:{
    flex:1
  },
  title:{
    width:100%
  },
  status:{
    width:100%
  }
})