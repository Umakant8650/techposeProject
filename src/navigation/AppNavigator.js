import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import AuthStack from './AuthStack';
import MainTabs from './MainTabs';

export default function AppNavigator() {

    const [loading, setLoading] = useState(true);
    const [isLogin, setIsLogin] = useState(false);

    useEffect(() => {
        checkLogin();
    }, []);

    const checkLogin = async () => {
        try {
            const token = await AsyncStorage.getItem('token');

            if (token) {
                setIsLogin(true);
            }
        } catch (e) { }

        setLoading(false);
    };

    if (loading) {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return isLogin ? (
        <MainTabs setIsLogin={setIsLogin} />
    ) : (
        <AuthStack setIsLogin={setIsLogin} />
    );
}