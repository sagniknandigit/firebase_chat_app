import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import AsyncStorage from '';
import {useNavigation} from '';

export default function HomeScreen() {
  const navigation={useNavigation};
  const handleLogout = async () => {
    await AsyncStorage.removeItem('userToken');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home Screen</Text>
      <Button title="Logout" onPress={handleLogout} />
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
