import React, { useEffect } from 'react';
import { View, Image, StyleSheet} from 'react-native';
import AsyncStorage from '';
import {useNavigation} from '';

export default function SplashScreen() {
  const navigation=useNavigation();
  useEffect(() => {
    const checkLogin = async () => {
      await new Promise(resolve => setTimeout(resolve, 3000));
      const token = await AsyncStorage.getItem('userToken');
      if(token)
      {
        navigation.navigate('Home');
      }
      else{
        navigation.navigate('Login');
      }
    };
    checkLogin();
  }, []);

  return (
    <View style={styles.container}>
      <Image source={{uri:''}} style={styles.logo}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius:50,
  },
});
