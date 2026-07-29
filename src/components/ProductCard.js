import React from 'react';

import {
    View,
    Text,
    Image,
    StyleSheet
} from 'react-native';



export default function ProductCard({
    product
}) {


    return (

        <View style={styles.card}>


            <Image

                source={{
                    uri: product.thumbnail
                }}

                style={styles.image}

            />



            <Text style={styles.title}>
                {product.title}
            </Text>



            <Text>
                Brand : {product.brand}
            </Text>


            <Text>
                Category : {product.category}
            </Text>


            <Text style={styles.price}>
                Price : ₹ {product.price}
            </Text>


            <Text>
                Discount : {product.discountPercentage}%
            </Text>



        </View>


    );

}



const styles = StyleSheet.create({

    card: {
        backgroundColor: '#fff',
        margin: 10,
        padding: 12,
        borderRadius: 10,
        elevation: 4
    },


    image: {
        width: '100%',
        height: 180,
        borderRadius: 10
    },


    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 10
    },


    price: {
        color: 'green',
        fontWeight: 'bold'
    }


});
