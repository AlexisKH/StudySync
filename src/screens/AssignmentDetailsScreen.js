import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    Modal,
    Alert,
    Platform
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';

import {
    removeAssignment,
    toggleAssignment,
    updateAssignment
} from '../redux/actions/assignmentActions';

import globalStyles from '../styles/globalStyles';
import { Colors } from '../styles/colors';


export default function AssignmentDetailsScreen({
    route,
    navigation
}) {

    const dispatch = useDispatch();

    const {
        id,
        title,
        course,
        dueDate,
        completed
    } = route.params;


    const courses = useSelector(
        state => state.courses.courses
    );


    const [editModalVisible, setEditModalVisible] =
        useState(false);

    const [editTitle, setEditTitle] =
        useState(title);

    const [editCourse, setEditCourse] =
        useState(course);

    const [editDueDate, setEditDueDate] =
        useState(new Date(dueDate));

    const [showDatePicker, setShowDatePicker] =
        useState(false);

    const [courseModalVisible, setCourseModalVisible] =
        useState(false);


    const handleSaveEdit = () => {

        if (editTitle.trim() === '') {

            Alert.alert(
                "Missing Information",
                "Please enter an assignment name."
            );

            return;
        }


        dispatch(
            updateAssignment({
                id: id,
                title: editTitle.trim(),
                course: editCourse,
                dueDate: editDueDate.toISOString(),
                completed: completed
            })
        );


        setEditModalVisible(false);

        navigation.goBack();
    };


    const handleDelete = () => {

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
    };


    return (
        <View style={globalStyles.container}>

            <View style={globalStyles.card}>

                <Text style={globalStyles.title}>
                    {title}
                </Text>


                <Text style={globalStyles.sectionTitle}>
                    Course
                </Text>

                <Text style={globalStyles.courseName}>
                    {course}
                </Text>


                <Text style={globalStyles.sectionTitle}>
                    Due Date
                </Text>

                <Text style={globalStyles.courseName}>
                    {new Date(
                        dueDate
                    ).toLocaleDateString()}
                </Text>


                <Text style={globalStyles.sectionTitle}>
                    Status
                </Text>

                <Text style={globalStyles.courseName}>
                    {completed
                        ? "Completed"
                        : "Not Completed"
                    }
                </Text>


                <TouchableOpacity
                    style={globalStyles.button}
                    onPress={() =>
                        setEditModalVisible(true)
                    }
                >

                    <Text style={globalStyles.buttonText}>
                        Edit Assignment  ✍︎ 
                    </Text>

                </TouchableOpacity>


                <TouchableOpacity
                    style={[
                        globalStyles.button,
                        {
                            backgroundColor: '#27772a'
                        }
                    ]}
                    onPress={() => {

                        dispatch(
                            toggleAssignment(id)
                        );

                        navigation.goBack();

                    }}
                >

                    <Text style={globalStyles.buttonText}>
                        {completed
                            ? "Mark as Not Completed"
                            : "Mark as Completed  ✓"
                        }
                    </Text>

                </TouchableOpacity>


                <TouchableOpacity
                    style={globalStyles.deleteButton}
                    onPress={handleDelete}
                >

                    <Text style={globalStyles.buttonText}>
                        Delete Assignment ✗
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
                            Edit Assignment
                        </Text>


                        <TextInput
                            style={globalStyles.input}
                            placeholder="Assignment name"
                            value={editTitle}
                            onChangeText={setEditTitle}
                        />


                        <TouchableOpacity
                            style={globalStyles.input}
                            onPress={() =>
                                setCourseModalVisible(true)
                            }
                        >

                            <Text
                                style={{
                                    color: editCourse
                                        ? Colors.text
                                        : '#888'
                                }}
                            >
                                {editCourse ||
                                    "Select Course"
                                }
                            </Text>

                        </TouchableOpacity>


                        <TouchableOpacity
                            style={globalStyles.dateButton}
                            onPress={() =>
                                setShowDatePicker(true)
                            }
                        >

                            <Text
                                style={
                                    globalStyles.dateButtonText
                                }
                            >
                                Due Date: {
                                    editDueDate.toLocaleDateString()
                                }
                            </Text>

                        </TouchableOpacity>


                        {showDatePicker && (

                            <DateTimePicker
                                value={editDueDate}
                                mode="date"

                                display={
                                    Platform.OS === 'android'
                                        ? 'calendar'
                                        : 'default'
                                }

                                minimumDate={new Date()}

                                onChange={(
                                    event,
                                    selectedDate
                                ) => {

                                    setShowDatePicker(false);

                                    if (selectedDate) {
                                        setEditDueDate(
                                            selectedDate
                                        );
                                    }

                                }}
                            />

                        )}


                        <TouchableOpacity
                            style={globalStyles.button}
                            onPress={handleSaveEdit}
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


            <Modal
                visible={courseModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() =>
                    setCourseModalVisible(false)
                }
            >

                <View style={globalStyles.modalOverlay}>

                    <View style={globalStyles.modalContainer}>

                        <Text style={globalStyles.modalTitle}>
                            Select Course
                        </Text>


                        {courses.length === 0 ? (

                            <Text style={globalStyles.emptyText}>
                                No courses available.
                            </Text>

                        ) : (

                            courses.map((courseItem) => (

                                <TouchableOpacity
                                    key={courseItem.id}
                                    style={
                                        globalStyles.courseOption
                                    }
                                    onPress={() => {

                                        setEditCourse(
                                            courseItem.code
                                        );

                                        setCourseModalVisible(
                                            false
                                        );

                                    }}
                                >

                                    <Text
                                        style={
                                            globalStyles.courseCode
                                        }
                                    >
                                        {courseItem.code}
                                    </Text>

                                    <Text
                                        style={
                                            globalStyles.courseName
                                        }
                                    >
                                        {courseItem.courseName}
                                    </Text>

                                </TouchableOpacity>

                            ))

                        )}


                        <TouchableOpacity
                            onPress={() =>
                                setCourseModalVisible(false)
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