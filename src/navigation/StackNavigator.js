import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProductListScreen from "../screens/ProductListScreen";
import ProductDetailsScreen from "../screens/ProductDetailsScreen";

const Stack = createNativeStackNavigator();

const StackNavigator = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Products"
                component={ProductListScreen}
            />

            <Stack.Screen
                name="ProductDetails"
                component={ProductDetailsScreen}
                options={{ title: "Product Details" }}
            />
        </Stack.Navigator>
    );
};

export default StackNavigator;