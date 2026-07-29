import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Home from '../screens/HomeScreen';
import Profile from '../screens/ProfileScreen';


const Tab = createBottomTabNavigator();


export default function BottomTabs() {

    return (

        <Tab.Navigator>

            <Tab.Screen
                name="Home"
                component={Home}
            />


            <Tab.Screen
                name="Profile"
                component={Profile}
            />


        </Tab.Navigator>

    );

}
