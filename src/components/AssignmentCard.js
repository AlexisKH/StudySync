import React from 'react';

import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity
} from 'react-native';

import { Colors } from '../styles/colors';


export default function AssignmentCard({
    title,
    course,
    dueDate,
    completed,
    onPress,
    onDelete
}) {

    return (

        <TouchableOpacity style={styles.card} onPress={onPress}>

            <Text style={styles.title}>
                {title}
            </Text>


            <Text style={styles.course}>
                {course}
            </Text>


            <Text style={styles.date}>
                Due: {new Date(dueDate).toLocaleDateString()}
            </Text>


            <Text style={styles.status}>
                {completed ? "Completed ✓" : "Pending"}
            </Text>

            <TouchableOpacity
                style={styles.deleteButton}
                onPress={onDelete}
            >
                <Text style={styles.deleteText}>
                    Delete
                </Text>
            </TouchableOpacity>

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


    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.secondary
    },


    course: {
        color: Colors.text,
        marginTop: 5
    },


    date: {
        color: Colors.text,
        marginTop: 5
    },


    status: {
        marginTop: 8,
        color: Colors.primary,
        fontWeight: 'bold'
    },

    deleteButton: {
        marginTop: 12,
        paddingVertical: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.primary,
        borderRadius: 8
    },

    deleteText: {
        color: Colors.primary,
        fontWeight: 'bold'
    }

});