import { View, Text } from 'react-native'
import React from 'react'
import {createBottomTabNaviagator} from '';
import RegisterScreen from './RegistrationScreen';
import DisplayUsers from './DisplayUsers';

const BottomTab = () => {
  const Tab=createBottomTabNaviagator();
  return (
    <NavigationContainer>
      <Tab.Navigation>
        <Tab.Screen name='Register' component={RegisterScreen}></Tab.Screen>
        <Tab.Screen name='DisplayUsers' component={DisplayUsers}></Tab.Screen>
      </Tab.Navigation>
    </NavigationContainer>
  )
}

export default BottomTab