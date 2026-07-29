import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert
} from 'react-native';



export default function LoginScreen({
    setLoggedIn
}) {


    const [username, setUsername] = useState("emilys");

    const [password, setPassword] = useState("emilyspass");

    const [loading, setLoading] = useState(false);



    const login = async () => {


        try {


            setLoading(true);


            const response = await fetch(
                'https://dummyjson.com/auth/login',
                {

                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify({

                        username: username,

                        password: password

                    })

                });


            const data = await response.json();



            if (response.ok) {

                setLoggedIn(true);

            }

            else {

                Alert.alert(
                    "Login Failed",
                    "Wrong username or password"
                );

            }


        }

        catch (error) {

            Alert.alert(
                "Error",
                "Something went wrong"
            );

        }


        finally {

            setLoading(false);

        }


    };



    return (

        <View style={styles.container}>


            <Text style={styles.title}>
                Login
            </Text>


            <TextInput

                style={styles.input}

                placeholder="Username"

                value={username}

                onChangeText={setUsername}

            />


            <TextInput

                style={styles.input}

                placeholder="Password"

                secureTextEntry

                value={password}

                onChangeText={setPassword}

            />



            <TouchableOpacity

                style={styles.button}

                onPress={login}

            >


                <Text style={styles.buttonText}>
                    {
                        loading ? "Loading..." : "Login"
                    }
                </Text>


            </TouchableOpacity>


        </View>

    )

}



const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30
    },

    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15
    },

    button: {
        backgroundColor: '#0066ff',
        padding: 15,
        borderRadius: 8
    },

    buttonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold'
    }

});
