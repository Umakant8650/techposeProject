import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack({ setIsLogin }) {

    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false
            }}>

            <Stack.Screen name="Login">
                {(props) =>
                    <LoginScreen
                        {...props}
                        setIsLogin={setIsLogin}
                    />
                }
            </Stack.Screen>

        </Stack.Navigator>
    );
}