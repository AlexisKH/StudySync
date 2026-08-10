import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';

import ProgressBar from 'react-native-progress/Bar';
import AssignmentCard from '../components/AssignmentCard';

import globalStyles from '../styles/globalStyles';
import { Colors } from '../styles/colors';


export default function DashboardScreen({ route, navigation }) {
    const username = route.params?.username || "Student";

    const assignments = useSelector(
        state => state.assignments.assignments
    );

    const upcomingAssignments = assignments
    .filter(assignment => !assignment.completed)
    .sort(
        (a, b) =>
            new Date(a.dueDate) - new Date(b.dueDate)
    );

    const displayedAssignments = upcomingAssignments.slice(0, 3);

    return (
        <View style={globalStyles.container}>
            <Text
                style={{
                    fontSize:30,
                    fontWeight:'bold',
                    color:Colors.secondary
                }}
            >
                Welcome, {username}
            </Text>

            <Text style={styles.sectionTitle}>
                Upcoming Assignments
            </Text>

            {displayedAssignments.length === 0 ? (
                <Text style={styles.emptyText}>
                    No upcoming assignments.
                </Text>

            ) : (

                displayedAssignments.map((assignment) => (
                    <AssignmentCard
                        key={assignment.id}
                        title={assignment.title}
                        course={assignment.course}
                        dueDate={new Date(
                            assignment.dueDate
                        ).toLocaleDateString()}
                        completed={assignment.completed}
                    />
                ))
            )}

        
            <TouchableOpacity
                style={styles.viewAllButton}
                onPress={() =>
                    navigation.navigate("Assignments")
                }
            >
                <Text style={styles.viewAllText}>
                    View All Assignments →
                </Text>
            </TouchableOpacity>
            
            

            <Text style={styles.sectionTitle}>
                Tasks
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginTop: 20,
        marginBottom: 10
    },

    emptyText: {
        color: Colors.text,
        marginTop: 10,
        marginBottom: 10,
        textAlign: 'center'
    },

    viewAllButton: {
        alignItems: 'center',
        paddingVertical: 12,
        marginTop: 5
    },

    viewAllText: {
        color: Colors.primary,
        fontSize: 16,
        fontWeight: 'bold'
    }
});