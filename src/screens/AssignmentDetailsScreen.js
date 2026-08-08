import React from 'react';

import {
    View,
    Text,
    StyleSheet
} from 'react-native';

import { Colors } from '../styles/colors';


export default function AssignmentDetailsScreen({ route }) {

    const {
        title,
        course,
        dueDate,
        completed
    } = route.params;


    return (

        <View style={styles.container}>

            <Text style={styles.title}>
                {title}
            </Text>


            <Text style={styles.label}>
                Course
            </Text>

            <Text style={styles.value}>
                {course}
            </Text>


            <Text style={styles.label}>
                Due Date
            </Text>

            <Text style={styles.value}>
                {dueDate}
            </Text>


            <Text style={styles.label}>
                Status
            </Text>

            <Text style={styles.value}>
                {completed ? "Completed" : "Not Completed"}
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

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginBottom: 30
    },

    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginTop: 15
    },

    value: {
        fontSize: 18,
        color: Colors.text,
        marginTop: 5
    }

});