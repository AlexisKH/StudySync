import React from 'react';

import {
    View,
    Text,
    StyleSheet
} from 'react-native';

import { Colors } from '../styles/colors';


export default function CourseDetailsScreen({ route }) {

    const {
        code,
        courseName,
        instructor
    } = route.params;


    return (

        <View style={styles.container}>

            <Text style={styles.code}>
                {code}
            </Text>

            <Text style={styles.courseName}>
                {courseName}
            </Text>

            <Text style={styles.label}>
                Instructor
            </Text>

            <Text style={styles.instructor}>
                {instructor}
            </Text>

        </View>

    );

}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: Colors.background,
        padding: 20
    },

    code: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.primary
    },

    courseName: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginTop: 5,
        marginBottom: 30
    },

    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.secondary
    },

    instructor: {
        fontSize: 18,
        color: Colors.text,
        marginTop: 5
    }

});