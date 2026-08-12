import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

import AssignmentCard from '../components/AssignmentCard';
import globalStyles from '../styles/globalStyles';
import { Colors } from '../styles/colors';

export default function DashboardScreen({
    route,
    navigation
}) {

    const username =
        route.params?.username || "Student";


    const assignments = useSelector(
        state =>
            Array.isArray(state.assignments?.assignments)
                ? state.assignments.assignments
                : []
    );


    const courses = useSelector(
        state => state.courses.courses
    );


    const upcomingAssignments = assignments
        .filter(assignment => !assignment.completed)
        .sort(
            (a, b) =>
                new Date(a.dueDate) -
                new Date(b.dueDate)
        );


    const displayedAssignments =
        upcomingAssignments.slice(0, 3);


    const getCourseCode = (courseId) => {

        const course = courses.find(
            course => course.id === courseId
        );

        return course
            ? course.code
            : "Unknown Course";
    };


    return (
        <View style={globalStyles.container}>

            <Text style={globalStyles.title}>
                Welcome, {username}
            </Text>


            <Text style={globalStyles.sectionTitle}>
                Upcoming Assignments
            </Text>


            {displayedAssignments.length === 0 ? (

                <Text style={globalStyles.emptyText}>
                    No upcoming assignments.
                </Text>

            ) : (

                displayedAssignments.map((assignment) => (

                    <AssignmentCard
                        key={assignment.id}
                        title={assignment.title}
                        course={getCourseCode(
                            assignment.courseId
                        )}
                        dueDate={assignment.dueDate}
                        completed={assignment.completed}

                        onPress={() =>
                            navigation.navigate(
                                "AssignmentDetails",
                                {
                                    id: assignment.id,
                                    title: assignment.title,
                                    courseId: assignment.courseId,
                                    dueDate: assignment.dueDate,
                                    completed: assignment.completed
                                }
                            )
                        }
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


            <Text style={globalStyles.sectionTitle}>
                Tasks
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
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