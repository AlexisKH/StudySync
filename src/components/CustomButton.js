import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet
} from 'react-native';

import { Colors } from '../styles/colors';


export default function CustomButton({ title, onPress }) {

    return (

        <TouchableOpacity
            style={styles.button}
            onPress={onPress}
        >

            <Text style={styles.text}>
                {title}
            </Text>

        </TouchableOpacity>

    );

}


const styles = StyleSheet.create({

    button: {
        backgroundColor: Colors.primary,
        width: '100%',
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10
    },


    text: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: 'bold'
    }

});