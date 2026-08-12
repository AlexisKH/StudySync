import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    View,
    Text,
    TouchableOpacity,
    Alert,
    Modal,
    TextInput
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import globalStyles from '../styles/globalStyles';
import {
    removeCourse,
    archiveCourse,
    unarchiveCourse,
    updateCourse
} from '../redux/actions/courseActions';
import ProgressBar from '../components/ProgressBar';

export default function CourseDetailsScreen({
    route,
    navigation
}) {

    const {
        id,
        code,
        courseName,
        archived
    } = route.params;

    const dispatch = useDispatch();

    const [editModalVisible, setEditModalVisible] = useState(false);

    const [editCode, setEditCode] = useState(code);
    const [editCourseName, setEditCourseName] = useState(courseName);

    const assignments = useSelector(
        state => state.assignments.assignments
    );

    const courseAssignments = assignments
        .filter(
            assignment =>
                assignment.courseId === id
        )
        .sort(
            (a, b) =>
                new Date(a.dueDate) -
                new Date(b.dueDate)
        );

    const incompleteAssignments = courseAssignments.filter(
        assignment => !assignment.completed
    );

    const completedAssignments = courseAssignments.filter(
        assignment => assignment.completed
    );

    const handleEdit = () => {

        if (
            editCode.trim() === '' ||
            editCourseName.trim() === ''
        ) {

            Alert.alert(
                "Missing Information",
                "Please enter a course code and course name."
            );

            return;
        }

        dispatch(
            updateCourse({
                id: id,
                code: editCode.trim(),
                courseName: editCourseName.trim(),
                archived: archived
            })
        );

        setEditModalVisible(false);

        navigation.replace(
            "CourseDetails",
            {
                id: id,
                code: editCode.trim(),
                courseName: editCourseName.trim(),
                archived: archived
            }
        );
    };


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
                <View style={globalStyles.headerRow}>
                     <Text style={globalStyles.courseCodeLarge}>
                        {code}
                    </Text>

                    <Text style={globalStyles.courseNameLarge}>
                        {courseName}
                    </Text>
                </View>

                <View style={globalStyles.divider} />

                <ProgressBar
                    completed={
                        assignments.filter(
                            assignment =>
                                assignment.courseId === id &&
                                assignment.completed
                        ).length
                    }
                    total={
                        assignments.filter(
                            assignment =>
                                assignment.courseId === id
                        ).length
                    }
                />

                <View style={globalStyles.divider} />

                <Text style={globalStyles.sectionTitle}>
                    Current Assignments
                </Text>

                {incompleteAssignments.length === 0 ? (
                    <Text style={globalStyles.emptyText}>
                        No assignments in progress.
                    </Text>

                ) : (

                    incompleteAssignments.map((assignment) => (
                        <TouchableOpacity
                            key={assignment.id}
                            style={globalStyles.card}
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
                        >

                            <Text style={globalStyles.courseName}>
                                {assignment.title}
                            </Text>

                            <Text style={globalStyles.dateButtonText}>
                                Due: {
                                    new Date(
                                        assignment.dueDate
                                    ).toLocaleDateString()
                                }
                            </Text>
                        </TouchableOpacity>
                    ))
                )}
            </View>


            <View
                style={{
                    marginTop: 'auto'
                }}
            >
                <View
                    style={{
                        flexDirection: 'row',
                        gap: 10
                    }}
                >
                    <TouchableOpacity
                        style={[
                            globalStyles.button,
                            {
                                flex: 1,
                                marginTop: 0
                            }
                        ]}
                        onPress={() => {
                            setEditCode(code);
                            setEditCourseName(courseName);
                            setEditModalVisible(true);
                        }}
                    >
                        <Text style={globalStyles.buttonText}>
                            Edit{' '}
                            <Ionicons
                                name="create-outline"
                                size={18}
                                color="#FFFFFF"
                            />
                        </Text>
                    </TouchableOpacity>


                    <TouchableOpacity
                        style={[
                            globalStyles.button,
                            {
                                flex: 1,
                                marginTop: 0
                            }
                        ]}
                        onPress={handleArchiveToggle}
                    >
                        <Text style={globalStyles.buttonText}>
                            {archived
                                ? "Unarchive "
                                : "Archive "
                            }

                            <Ionicons
                                name="archive-outline"
                                size={18}
                                color="#FFFFFF"
                            />
                        </Text>
                    </TouchableOpacity>
                </View>


                <TouchableOpacity
                    style={globalStyles.deleteButton}
                    onPress={handleDelete}
                >
                    <Text style={globalStyles.buttonText}>
                        Delete Course{' '}
                        <Ionicons
                            name="trash-outline"
                            size={18}
                            color="#FFFFFF"
                        />
                    </Text>
                </TouchableOpacity>
            </View>


            <Modal
                visible={editModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() =>
                    setEditModalVisible(false)
                }
            >

                <View style={globalStyles.modalOverlay}>

                    <View style={globalStyles.modalContainer}>

                        <Text style={globalStyles.modalTitle}>
                            Edit Course
                        </Text>


                        <TextInput
                            style={globalStyles.input}
                            placeholder="Course Code"
                            value={editCode}
                            onChangeText={setEditCode}
                        />


                        <TextInput
                            style={globalStyles.input}
                            placeholder="Course Name"
                            value={editCourseName}
                            onChangeText={setEditCourseName}
                        />


                        <TouchableOpacity
                            style={globalStyles.button}
                            onPress={handleEdit}
                        >

                            <Text style={globalStyles.buttonText}>
                                Save Changes
                            </Text>

                        </TouchableOpacity>


                        <TouchableOpacity
                            onPress={() =>
                                setEditModalVisible(false)
                            }
                        >

                            <Text style={globalStyles.cancelText}>
                                Cancel
                            </Text>

                        </TouchableOpacity>

                    </View>

                </View>

            </Modal>

        </View>
    );
}