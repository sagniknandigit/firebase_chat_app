import { View, Text } from 'react-native'
import React from 'react'
import {createMainStackNavigator} from '';
import RegisterScreen from './RegistrationScreen';
import LoginScreen from './LoginScreen';

const MainStackNaviagator = () => {
  const Stack=createMainStackNavigator();
  return (
    <NaviagationContainer>
      <Stack.Naviagte>
        <Stack.Screen name="RegisterScreen" component={RegisterScreen}></Stack.Screen>
        <Stack.Screen name='LoginScreen' component={LoginScreen}></Stack.Screen>
      </Stack.Naviagte>
    </NaviagationContainer>
  )
}

export default MainStackNaviagator