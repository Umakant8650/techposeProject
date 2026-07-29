import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
} from 'react-native';

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from 'react-native-vector-icons/Ionicons';

const LoginScreen = ({ setIsLogin }) => {
    const [username, setUsername] = useState('emilys');
    const [password, setPassword] = useState('emilyspass');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const validate = () => {
        if (!username.trim()) {
            Alert.alert('Validation', 'Please enter username');
            return false;
        }

        if (!password.trim()) {
            Alert.alert('Validation', 'Please enter password');
            return false;
        }

        return true;
    };

    const login = async () => {
        if (!validate()) return;

        try {
            setLoading(true);

            const response = await axios.post(
                'https://dummyjson.com/auth/login',
                {
                    username,
                    password,
                    expiresInMins: 30,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                },
            );

            console.log('Login Success =>', response.data);

            await AsyncStorage.setItem(
                'token',
                response.data.accessToken,
            );

            await AsyncStorage.setItem(
                'user',
                JSON.stringify(response.data),
            );

            Alert.alert('Success', 'Login Successful');

            setIsLogin(true);
        } catch (error) {
            console.log('Full Error =>', error);
            console.log('Response =>', error?.response?.data);

            if (error.message === 'Network Error') {
                Alert.alert(
                    'Network Error',
                    'Please check your internet connection.',
                );
            } else {
                Alert.alert(
                    'Login Failed',
                    error?.response?.data?.message || 'Something went wrong',
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

                <View style={styles.card}>
                    <Text style={styles.heading}>Welcome Back 👋</Text>

                    <Text style={styles.subHeading}>
                        Login to continue
                    </Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Username"
                        value={username}
                        autoCapitalize="none"
                        onChangeText={setUsername}
                    />

                    <View style={styles.passwordContainer}>
                        <TextInput
                            style={styles.passwordInput}
                            placeholder="Password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPassword}
                        />

                        <TouchableOpacity
                            onPress={() => setShowPassword(!showPassword)}>
                            <Ionicons
                                name={showPassword ? 'eye-off' : 'eye'}
                                size={24}
                                color="#666"
                            />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={login}
                        disabled={loading}
                        activeOpacity={0.8}>

                        {loading ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.buttonText}>
                                Login
                            </Text>
                        )}
                    </TouchableOpacity>

                    <View style={{ marginTop: 30 }}>
                        <Text style={styles.demoTitle}>
                            Demo Credentials
                        </Text>

                        <Text style={styles.demo}>
                            Username : emilys
                        </Text>

                        <Text style={styles.demo}>
                            Password : emilyspass
                        </Text>
                    </View>

                </View>

            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        justifyContent: 'center',
        padding: 20,
    },

    card: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        elevation: 5,
    },

    heading: {
        fontSize: 28,
        fontWeight: '700',
        textAlign: 'center',
        color: '#222',
    },

    subHeading: {
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 30,
        color: '#666',
        fontSize: 15,
    },

    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        paddingHorizontal: 15,
        marginBottom: 18,
        backgroundColor: '#fff',
        fontSize: 16,
    },

    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        paddingHorizontal: 15,
        backgroundColor: '#fff',
        marginBottom: 18,
        height: 50,
    },

    passwordInput: {
        flex: 1,
        fontSize: 16,
    },

    button: {
        backgroundColor: '#1976D2',
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },

    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },

    demoTitle: {
        fontWeight: 'bold',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 10,
    },

    demo: {
        textAlign: 'center',
        color: '#555',
        marginBottom: 5,
    },
});