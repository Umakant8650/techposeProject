import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    ActivityIndicator,
    TouchableOpacity,
    Alert,
    Dimensions,
} from 'react-native';
import axios from 'axios';

const { width } = Dimensions.get('window');

const ProductDetailScreen = ({ route }) => {
    const { productId } = route.params;

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cartLoading, setCartLoading] = useState(false);

    useEffect(() => {
        getProductDetails();
    }, []);

    const getProductDetails = async () => {
        try {
            const response = await axios.get(
                `https://dummyjson.com/products/${productId}`,
            );

            setProduct(response.data);
        } catch (error) {
            Alert.alert('Error', 'Unable to load product details');
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async () => {
        try {
            setCartLoading(true);

            const body = {
                userId: 1,
                products: [
                    {
                        id: product.id,
                        quantity: 1,
                    },
                ],
            };

            await axios.post(
                'https://dummyjson.com/carts/add',
                body,
            );

            Alert.alert(
                'Success',
                'Product added to cart successfully.',
            );
        } catch (error) {
            Alert.alert(
                'Error',
                'Unable to add product to cart.',
            );
        } finally {
            setCartLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" color="#2196F3" />
            </View>
        );
    }

    if (!product) {
        return (
            <View style={styles.loader}>
                <Text>No Product Found</Text>
            </View>
        );
    }

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
            >
                {product.images.map((image, index) => (
                    <Image
                        key={index}
                        source={{ uri: image }}
                        style={styles.image}
                        resizeMode="contain"
                    />
                ))}
            </ScrollView>

            <View style={styles.content}>
                <Text style={styles.title}>
                    {product.title}
                </Text>

                <Text style={styles.description}>
                    {product.description}
                </Text>

                <View style={styles.row}>
                    <Text style={styles.label}>Brand</Text>
                    <Text>{product.brand}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Category</Text>
                    <Text>{product.category}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Price</Text>
                    <Text style={styles.price}>
                        ${product.price}
                    </Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Discount</Text>
                    <Text>
                        {product.discountPercentage}%
                    </Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Rating</Text>
                    <Text>⭐ {product.rating}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Stock</Text>
                    <Text>
                        {product.stock > 0
                            ? `${product.stock} Available`
                            : 'Out of Stock'}
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.button}
                    onPress={addToCart}
                    disabled={cartLoading}
                >
                    {cartLoading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>
                            Add To Cart
                        </Text>
                    )}
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },

    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    image: {
        width: width,
        height: 300,
        backgroundColor: '#fff',
    },

    content: {
        padding: 16,
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#222',
        marginBottom: 10,
    },

    description: {
        fontSize: 15,
        color: '#666',
        lineHeight: 22,
        marginBottom: 20,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
        paddingBottom: 10,
        borderBottomWidth: 0.5,
        borderColor: '#ddd',
    },

    label: {
        fontWeight: 'bold',
        color: '#333',
    },

    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0A8F3D',
    },

    button: {
        backgroundColor: '#2196F3',
        marginTop: 25,
        height: 55,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },

    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});