import React from 'react';

import {
    View,
    Text,
    ScrollView,
    StyleSheet
} from 'react-native';

import AssignmentCard from '../components/AssignmentCard';

import { Colors } from '../styles/colors';


export default function AssignmentsScreen() {

    return (

        <ScrollView style={styles.container}>

            <Text style={styles.title}>
                My Assignments
            </Text>


            <AssignmentCard
                title="StudySync Project"
                course="COMP213"
                dueDate="Friday"
                completed={false}
            />


            <AssignmentCard
                title="Database Assignment"
                course="COMP228"
                dueDate="Monday"
                completed={false}
            />


            <AssignmentCard
                title="Web Development Project"
                course="COMP214"
                dueDate="Next Friday"
                completed={false}
            />

        </ScrollView>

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
        marginBottom: 15
    }

});