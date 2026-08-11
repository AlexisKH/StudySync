import React from 'react';
import ProgressBar from '../components/ProgressBar';
import { useSelector, useDispatch } from 'react-redux';
import {
    View,
    Text,
    TouchableOpacity,
    Alert
} from 'react-native';

import globalStyles from '../styles/globalStyles';

import {
    removeCourse,
    archiveCourse,
    unarchiveCourse
} from '../redux/actions/courseActions';

export default function CourseDetailsScreen({
    route,
    navigation
}) {

    const course = route?.params;

    const dispatch = useDispatch();

    const assignments = useSelector(
        state => state.assignments.assignments
    );

    if (!course) {
        return (
            <View style={globalStyles.centeredContainer}>
                <Text style={globalStyles.emptyText}>
                    Course information could not be loaded.
                </Text>
            </View>
        );
    }

    const {
        id,
        code,
        courseName,
        archived = false
    } = course;


    const courseAssignments = assignments
        .filter(
            assignment =>
                assignment.course === code &&
                !assignment.completed
        )
        .sort(
            (a, b) =>
                new Date(a.dueDate) -
                new Date(b.dueDate)
        );


    const handleArchiveToggle = () => {

        if (archived) {

            Alert.alert(
                "Unarchive Course",
                `Are you sure you want to unarchive ${code}?`,
                [
                    {
                        text: "Cancel",
                        style: "cancel"
                    },
                    {
                        text: "Unarchive",
                        onPress: () => {

                            dispatch(
                                unarchiveCourse(id)
                            );

                            navigation.goBack();
                        }
                    }
                ]
            );

        } else {

            Alert.alert(
                "Archive Course",
                `Are you sure you want to archive ${code}?`,
                [
                    {
                        text: "Cancel",
                        style: "cancel"
                    },
                    {
                        text: "Archive",
                        onPress: () => {

                            dispatch(
                                archiveCourse(id)
                            );

                            navigation.goBack();
                        }
                    }
                ]
            );
        }
    };


    const handleDelete = () => {

        Alert.alert(
            "Delete Course",
            `Are you sure you want to permanently delete ${code}?`,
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
                            removeCourse(id)
                        );

                        navigation.goBack();
                    }
                }
            ]
        );
    };


    return (
        <View
            style={[
                globalStyles.container,
                {
                    justifyContent: 'space-between'
                }
            ]}
        >

            <View>

                <Text style={globalStyles.courseCode}>
                    {code}
                </Text>

                <Text style={globalStyles.title}>
                    {courseName}
                </Text>

                <ProgressBar
                    completed={assignments.filter(a => a.course === code && a.completed).length}
                    total={assignments.filter(a => a.course === code).length}
                />

                <Text style={globalStyles.sectionTitle}>
                    Related Assignments
                </Text>


                {courseAssignments.length === 0 ? (

                    <Text style={globalStyles.emptyText}>
                        No assignments in progress for this course.
                    </Text>

                ) : (

                    courseAssignments.map(
                        assignment => (

                            <TouchableOpacity
                                key={assignment.id}
                                style={globalStyles.card}
                                onPress={() =>
                                    navigation.navigate(
                                        "AssignmentDetails",
                                        {
                                            id: assignment.id,
                                            title: assignment.title,
                                            course: assignment.course,
                                            dueDate: assignment.dueDate,
                                            completed:
                                                assignment.completed
                                        }
                                    )
                                }
                            >

                                <Text
                                    style={
                                        globalStyles.courseName
                                    }
                                >
                                    {assignment.title}
                                </Text>

                                <Text
                                    style={
                                        globalStyles.dateButtonText
                                    }
                                >
                                    Due: {
                                        new Date(
                                            assignment.dueDate
                                        ).toLocaleDateString()
                                    }
                                </Text>

                            </TouchableOpacity>

                        )
                    )
                )}

            </View>


            <View>

                <TouchableOpacity
                    style={globalStyles.button}
                    onPress={handleArchiveToggle}
                >

                    <Text
                        style={globalStyles.buttonText}
                    >
                        {archived
                            ? "Unarchive Course"
                            : "Archive Course"
                        }
                    </Text>

                </TouchableOpacity>


                <TouchableOpacity
                    style={globalStyles.deleteButton}
                    onPress={handleDelete}
                >

                    <Text
                        style={globalStyles.buttonText}
                    >
                        Delete Course
                    </Text>

                </TouchableOpacity>

            </View>

        </View>
    );
}