import { NavigationContainer, DarkTheme } from '@react-navigation/native'
import React from 'react'
import { useContext } from 'react';
import { ThemeContext } from '../context/themeContext';
import StartScreen from './index';
import CreateAccountScreen from './createAcount';
import TabLayout from './(tabs)/_layout';
import { createStackNavigator } from '@react-navigation/stack';
import { Colors } from '../constants/colors';
import { StatusBar } from 'react-native';
import ProfileScreen from './profile';
import ChatRoomScreen from './chatRoom';

const Stack = createStackNavigator()

export default function AppLayout() {
    const {isDark, theme} = useContext(ThemeContext)
  return (
    <NavigationContainer
    
    theme={{
        dark: theme === Colors.dark,
        ...DarkTheme,
        colors: {
          primary: theme.primary,
          background: theme.background,
          text: theme.white,
        //   border: theme,
        },
      }}
    >
        <StatusBar backgroundColor={theme.background} barStyle={isDark?"light-content":"dark-content"}/>
        <Stack.Navigator screenOptions={{headerShown: false}}
        initialRouteName='(tabs)'
        >
            <Stack.Screen name='index' component={StartScreen}/>
            <Stack.Screen name='CreateAccount' component={CreateAccountScreen}/>
            <Stack.Screen name='chatRoom' component={ChatRoomScreen}/>

            <Stack.Screen name='profile' 
              component={ProfileScreen}
              
              options={{
                title:"Profile",
                headerShown:true
              }}
            />
            <Stack.Screen name='(tabs)' component={TabLayout}/>
            
          </Stack.Navigator>
      </NavigationContainer>
  )
}
