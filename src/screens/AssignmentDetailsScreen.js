import React from 'react';
import { useDispatch } from 'react-redux';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

import { removeAssignment, toggleAssignment} from '../redux/actions/assignmentActions';
import { Colors } from '../styles/colors';


export default function AssignmentDetailsScreen({ route, navigation }) {
    const dispatch = useDispatch();

    const {
        id,
        title,
        course,
        dueDate,
        completed
    } = route.params;

    return (
        <View style={styles.container}>
            <View style={styles.card}>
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

                <TouchableOpacity
                    style={styles.completeButton}
                    onPress={() => {

                        dispatch(toggleAssignment(id));

                        navigation.goBack();

                    }}
                >
                    <Text style={styles.completeText}>
                        {completed
                            ? "Mark as Not Completed"
                            : "Mark as Completed"
                        }
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => {
                        Alert.alert(
                            "Delete Assignment",
                            `Are you sure you want to delete "${title}"?`,
                            [
                                {
                                    text: "Cancel",
                                    style: "cancel"
                                },

                                {
                                    text: "Delete",
                                    style: "destructive",

                                    onPress: () => {

                                        dispatch(
                                            removeAssignment(id)
                                        );

                                        navigation.goBack();
                                    }
                                }
                            ]
                        );

                    }}
                >
                    <Text style={styles.deleteText}>
                        Delete Assignment
                    </Text>
                </TouchableOpacity>
            </View>
        </View>

    );

}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: Colors.background,
        padding: 20
    },
    
    card: {
        backgroundColor: Colors.card,
        padding: 20,
        borderRadius: 15,
        marginTop: 10
    },


    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginBottom: 8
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
    },

    deleteButton: {
        backgroundColor: '#D9534F',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 15
    },

    deleteText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold'
    },

    completeButton: {
        backgroundColor: Colors.primary,
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 30
    },

    completeText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold'
    },

});