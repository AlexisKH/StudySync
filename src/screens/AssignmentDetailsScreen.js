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
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

import {
    removeAssignment,
    toggleAssignment,
    updateAssignment
} from '../redux/actions/assignmentActions';

import globalStyles from '../styles/globalStyles';

export default function AssignmentDetailsScreen({
    route,
    navigation
}) {

    const dispatch = useDispatch();

    const {
        id,
        title,
        courseId,
        dueDate,
        completed
    } = route.params;


    const courses = useSelector(
        state => state.courses.courses
    );


    const currentCourse = useSelector(
        state =>
            state.courses.courses.find(
                course => course.id === courseId
            )
    );


    const [editModalVisible, setEditModalVisible] =
        useState(false);

    const [editTitle, setEditTitle] =
        useState(title);

    const [editCourseId, setEditCourseId] =
        useState(courseId);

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


        if (!editCourseId) {

            Alert.alert(
                "Missing Information",
                "Please select a course."
            );

            return;
        }


        dispatch(
            updateAssignment({
                id: id,
                title: editTitle.trim(),
                courseId: editCourseId,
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


    const selectedEditCourse = courses.find(
        course => course.id === editCourseId
    );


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
                    {currentCourse
                        ? `${currentCourse.code} - ${currentCourse.courseName}`
                        : "Unknown Course"
                    }
                </Text>
                
                <View style={globalStyles.sectionDivider} />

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


                <View
                    style={{
                        flexDirection: 'row',
                        gap: 10,
                        marginTop: 15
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
                        onPress={() =>
                            setEditModalVisible(true)
                        }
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
                                marginTop: 0,
                                backgroundColor: completed
                                    ? '#E0A800'
                                    : '#27772a'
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
                                ? "Not Completed"
                                : "Complete"
                            }
                            <Ionicons
                                name={
                                    completed
                                        ? "close-outline"
                                        : "checkmark-outline"
                                }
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
                        Delete Assignment{' '}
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
                                    color: selectedEditCourse
                                        ? '#000'
                                        : '#888'
                                }}
                            >
                                {selectedEditCourse
                                    ? `${selectedEditCourse.code} - ${selectedEditCourse.courseName}`
                                    : "Select Course"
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

                                        setEditCourseId(
                                            courseItem.id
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