import React from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';

const ProductCard = ({ item, onPress }) => {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            style={styles.card}
            onPress={onPress}
        >
            <Image
                source={{ uri: item.thumbnail }}
                style={styles.image}
                resizeMode="contain"
            />

            <View style={styles.details}>
                <Text
                    style={styles.title}
                    numberOfLines={2}
                >
                    {item.title}
                </Text>

                <Text style={styles.brand}>
                    Brand : {item.brand || 'N/A'}
                </Text>

                <Text style={styles.category}>
                    Category : {item.category}
                </Text>

                <View style={styles.priceContainer}>
                    <Text style={styles.price}>
                        ₹ {item.price}
                    </Text>

                    <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>
                            {item.discountPercentage}% OFF
                        </Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default ProductCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        marginBottom: 15,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 4,
        shadowOffset: {
            width: 0,
            height: 2,
        },
    },

    image: {
        width: '100%',
        height: 180,
        backgroundColor: '#F5F5F5',
    },

    details: {
        padding: 12,
    },

    title: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#222',
    },

    brand: {
        marginTop: 6,
        color: '#666',
        fontSize: 14,
    },

    category: {
        marginTop: 4,
        color: '#666',
        fontSize: 14,
    },

    priceContainer: {
        marginTop: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2E7D32',
    },

    discountBadge: {
        backgroundColor: '#E53935',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 15,
    },

    discountText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
});