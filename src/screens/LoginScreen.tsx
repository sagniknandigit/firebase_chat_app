import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import AsyncStorage from '';
import {useNavigation} from '';

export default function LoginScreen() {
  const navigation=useNaviagtion();
  const handleLogin = async () => {
    await AsyncStorage.setItem('userToken', 'Sagnik');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Login Screen</Text>
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center',
    alignItems: 'center' 
  },
  text: { 
    fontSize: 22, 
    marginBottom: 20 
  },
});
