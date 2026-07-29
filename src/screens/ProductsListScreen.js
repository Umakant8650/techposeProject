import React, { useEffect, useState } from "react";
import {
    View,
    FlatList,
    Image,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { api } from "../services/api";

const ProductListScreen = ({ navigation }) => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        getProducts();
    }, []);

    const getProducts = async () => {
        const res = await api.get("/products");
        setProducts(res.data.products);
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() =>
                navigation.navigate("ProductDetails", {
                    productId: item.id,
                })
            }
        >
            <Image
                source={{ uri: item.thumbnail }}
                style={styles.image}
            />

            <Text style={styles.title}>{item.title}</Text>

            <Text style={styles.price}>
                ₹ {item.price}
            </Text>

        </TouchableOpacity>
    );

    return (
        <FlatList
            data={products}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
        />
    );
};

export default ProductListScreen;

const styles = StyleSheet.create({
    card: {
        margin: 10,
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 10,
        elevation: 4,
    },
    image: {
        width: "100%",
        height: 180,
        resizeMode: "contain",
    },
    title: {
        fontSize: 18,
        fontWeight: "600",
        marginTop: 10,
    },
    price: {
        fontSize: 18,
        color: "green",
        marginTop: 5,
    },
});