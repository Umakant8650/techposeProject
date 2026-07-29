import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    StyleSheet,
    TouchableOpacity,
    Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartScreen = () => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        loadCart();
    }, []);

    const loadCart = async () => {
        try {
            const data = await AsyncStorage.getItem('cart');

            if (data) {
                setCartItems(JSON.parse(data));
            } else {
                setCartItems([]);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const removeItem = async id => {
        const updatedCart = cartItems.filter(item => item.id !== id);

        setCartItems(updatedCart);

        await AsyncStorage.setItem(
            'cart',
            JSON.stringify(updatedCart),
        );

        Alert.alert('Success', 'Item removed from cart');
    };

    const totalItems = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0,
    );

    const totalAmount = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
    );

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Image
                source={{ uri: item.thumbnail }}
                style={styles.image}
            />

            <View style={styles.info}>
                <Text style={styles.title}>
                    {item.title}
                </Text>

                <Text>₹ {item.price}</Text>

                <Text>Quantity : {item.quantity}</Text>

                <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => removeItem(item.id)}
                >
                    <Text style={styles.removeText}>
                        Remove
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    if (cartItems.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                    Your Cart is Empty
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={cartItems}
                keyExtractor={item => item.id.toString()}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 100 }}
            />

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    Total Items : {totalItems}
                </Text>

                <Text style={styles.footerText}>
                    Total Amount : ₹ {totalAmount.toFixed(2)}
                </Text>
            </View>
        </View>
    );
};

export default CartScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },

    card: {
        flexDirection: 'row',
        backgroundColor: '#FFF',
        margin: 10,
        borderRadius: 10,
        padding: 10,
        elevation: 3,
    },

    image: {
        width: 90,
        height: 90,
        borderRadius: 10,
    },

    info: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'space-between',
    },

    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#222',
    },

    removeBtn: {
        marginTop: 8,
        backgroundColor: '#E53935',
        paddingVertical: 8,
        width: 90,
        borderRadius: 5,
        alignItems: 'center',
    },

    removeText: {
        color: '#FFF',
        fontWeight: 'bold',
    },

    footer: {
        backgroundColor: '#FFF',
        padding: 18,
        borderTopWidth: 1,
        borderColor: '#DDD',
    },

    footerText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },

    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    emptyText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#777',
    },
});