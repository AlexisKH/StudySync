import React from 'react';

import {
    TouchableOpacity,
    Text,
    StyleSheet
} from 'react-native';

import { Colors } from '../styles/colors';


export default function CourseCard({
    courseName,
    instructor,
    code,
    onPress
}) {

    return (

        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
        >

            <Text style={styles.code}>
                {code}
            </Text>

            <Text style={styles.name}>
                {courseName}
            </Text>

            <Text style={styles.instructor}>
                {instructor}
            </Text>

        </TouchableOpacity>

    );

}


const styles = StyleSheet.create({

    card: {

        backgroundColor: Colors.card,

        padding: 15,

        borderRadius: 12,

        marginVertical: 8

    },

    code: {

        fontSize: 14,

        color: Colors.primary,

        fontWeight: 'bold'

    },

    name: {

        fontSize: 20,

        color: Colors.secondary,

        fontWeight: 'bold',

        marginTop: 5

    },

    instructor: {

        marginTop: 5,

        color: Colors.text

    }

});