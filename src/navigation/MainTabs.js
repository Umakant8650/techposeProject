import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Ionicons from 'react-native-vector-icons/Ionicons';

import ProductStack from './ProductStack';
import CartScreen from '../screens/CartScreen';

const Tab = createBottomTabNavigator();

export default function MainTabs({ setIsLogin }) {

    return (

        <Tab.Navigator

            screenOptions={({ route }) => ({

                headerShown: false,

                tabBarIcon: ({ focused, color, size }) => {

                    let icon;

                    if (route.name === 'Home') {
                        icon = focused ? 'home' : 'home-outline';
                    }

                    if (route.name === 'Cart') {
                        icon = focused ? 'cart' : 'cart-outline';
                    }

                    return (
                        <Ionicons
                            name={icon}
                            size={size}
                            color={color}
                        />
                    );
                }

            })}

        >

            <Tab.Screen
                name="Home"
                component={ProductStack}
            />

            <Tab.Screen name="Cart">
                {(props) =>
                    <CartScreen
                        {...props}
                        setIsLogin={setIsLogin}
                    />
                }
            </Tab.Screen>

        </Tab.Navigator>

    );
}