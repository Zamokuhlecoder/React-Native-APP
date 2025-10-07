import React  from "react";
import {NavigationContainer} from '@react-navigation/native';
import{createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import HomeScreen from './screens/HomeScreen';
import SettingsScreen from './screens/SettingsScreen';
import ProfileScreeen from './screens/ProfileScreen';

const Tab=createBottomTabNavigator;

export default function App(){
  return(
    <NavigationContainer>
      <Tab.Navigater>
        <Tab.Screen name="Home" component={HomeScreen}/>
        <Tab.Screen name="Profile" component={ProfileScreeen}/>
        <Tab.Screen name="Settings" component={SettingsScreen}/>
      </Tab.Navigater>
    </NavigationContainer>

  );
}