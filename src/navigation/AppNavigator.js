import React, { useState } from 'react';

import {
    createNativeStackNavigator
} from '@react-navigation/native-stack';


import LoginScreen from '../screens/LoginScreen';
import ProductListScreen from '../screens/ProductListScreen';


const Stack = createNativeStackNavigator();


export default function AppNavigator() {

    const [loggedIn, setLoggedIn] = useState(false);


    return (

        <Stack.Navigator
            screenOptions={{
                headerShown: false
            }}
        >


            {
                loggedIn ?

                    (
                        <Stack.Screen
                            name="Products"
                            component={ProductListScreen}
                        />
                    )

                    :

                    (
                        <Stack.Screen
                            name="Login"
                        >

                            {
                                props =>

                                    <LoginScreen
                                        {...props}
                                        setLoggedIn={setLoggedIn}
                                    />

                            }

                        </Stack.Screen>
                    )

            }


        </Stack.Navigator>


    );

}
