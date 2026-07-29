import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ProductListScreen from '../screens/ProductListScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';

const Stack = createNativeStackNavigator();

export default function ProductStack() {

    return (

        <Stack.Navigator>

            <Stack.Screen
                name="Products"
                component={ProductListScreen}
                options={{
                    title: 'Products',
                    headerShown: true,
                }}
            />

            <Stack.Screen
                name="ProductDetail"
                component={ProductDetailScreen}
                options={{
                    title: 'Product Details'
                }}
            />
            <Stack.Screen
                name="Login"
                component={LoginScreen}
            />

        </Stack.Navigator>

    );

}