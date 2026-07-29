import React, { useEffect, useState, useCallback } from 'react';
import {
    View,
    FlatList,
    ActivityIndicator,
    RefreshControl,
    StyleSheet,
    Text,
    Alert,
} from 'react-native';
import axios from 'axios';

import ProductCard from '../components/ProductCard';

const LIMIT = 20;

const ProductListScreen = ({ navigation }) => {
    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(0);

    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    const [hasMore, setHasMore] = useState(true);
    const handleLogout = async () => {
        await AsyncStorage.clear();
        setIsLogin(false);
    };
    const getProducts = async (pageNumber = 0, refresh = false) => {
        try {
            if (refresh) {
                setRefreshing(true);
            } else if (pageNumber === 0) {
                setLoading(true);
            } else {
                setLoadingMore(true);
            }

            const skip = pageNumber * LIMIT;

            const response = await axios.get(
                `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`,
            );

            const data = response.data.products;

            if (refresh || pageNumber === 0) {
                setProducts(data);
            } else {
                setProducts(prev => [...prev, ...data]);
            }

            setPage(pageNumber);

            if (data.length < LIMIT) {
                setHasMore(false);
            } else {
                setHasMore(true);
            }
        } catch (error) {
            console.log(error);

            Alert.alert(
                'Error',
                'Unable to fetch products.',
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
            setLoadingMore(false);
        }
    };

    useEffect(() => {
        getProducts();
    }, []);

    const loadMore = () => {
        if (!loadingMore && hasMore) {
            getProducts(page + 1);
        }
    };

    const onRefresh = useCallback(() => {
        getProducts(0, true);
    }, []);

    const renderFooter = () => {
        if (!loadingMore) return null;

        return (
            <View style={styles.footer}>
                <ActivityIndicator size="large" color="#2196F3" />
            </View>
        );
    };

    const renderEmpty = () => {
        if (loading) return null;

        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                    No Products Found
                </Text>
            </View>
        );
    };

    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator
                    size="large"
                    color="#2196F3"
                />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={products}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <ProductCard
                        item={item}
                        onPress={() =>
                            navigation.navigate('ProductDetail', {
                                productId: item.id,
                            })
                        }
                    />
                )}
                showsVerticalScrollIndicator={false}
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={renderFooter}
                ListEmptyComponent={renderEmpty}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
            />
        </View>
    );
};

export default ProductListScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 10,
        paddingTop: 10,
    },

    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    footer: {
        paddingVertical: 20,
    },

    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 60,
    },

    emptyText: {
        fontSize: 18,
        color: '#666',
        fontWeight: '600',
    },
});