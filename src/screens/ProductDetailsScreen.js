import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    ActivityIndicator,
    TouchableOpacity,
    FlatList,
} from "react-native";
import { api } from "../services/api";

const ProductDetailsScreen = ({ route }) => {
    const { productId } = route.params;

    const [loading, setLoading] = useState(true);
    const [product, setProduct] = useState(null);

    useEffect(() => {
        getProductDetails();
    }, []);

    const getProductDetails = async () => {
        try {
            const res = await api.get(`/products/${productId}`);
            setProduct(res.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" color="#0A84FF" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>

            <FlatList
                horizontal
                pagingEnabled
                data={product.images}
                keyExtractor={(item, index) => index.toString()}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                    <Image
                        source={{ uri: item }}
                        style={styles.image}
                        resizeMode="contain"
                    />
                )}
            />

            <View style={styles.content}>

                <Text style={styles.title}>{product.title}</Text>

                <Text style={styles.price}>₹ {product.price}</Text>

                <Text style={styles.desc}>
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
                    <Text style={styles.label}>Discount</Text>
                    <Text>{product.discountPercentage}%</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Rating</Text>
                    <Text>{product.rating} ⭐</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Stock</Text>
                    <Text>{product.stock} Available</Text>
                </View>

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>
                        Add To Cart
                    </Text>
                </TouchableOpacity>

            </View>

        </ScrollView>
    );
};

export default ProductDetailsScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    loader: {
        flex: 1,
        justifyContent: "center",
    },
    image: {
        width: 350,
        height: 280,
        marginHorizontal: 10,
    },
    content: {
        padding: 18,
    },
    title: {
        fontSize: 24,
        fontWeight: "700",
        marginBottom: 10,
    },
    price: {
        fontSize: 22,
        color: "#2E8B57",
        fontWeight: "bold",
        marginBottom: 15,
    },
    desc: {
        color: "#555",
        lineHeight: 22,
        marginBottom: 20,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 12,
        borderBottomWidth: 0.5,
        borderColor: "#ddd",
        paddingBottom: 8,
    },
    label: {
        fontWeight: "bold",
    },
    button: {
        marginTop: 30,
        backgroundColor: "#0A84FF",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 18,
    },
});