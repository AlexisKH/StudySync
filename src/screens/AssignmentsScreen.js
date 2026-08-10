import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { View, Text, FlatList, StyleSheet, Modal, TextInput, TouchableOpacity, Alert, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

import AssignmentCard from '../components/AssignmentCard';
import { addAssignment } from '../redux/actions/assignmentActions';
import { Colors } from '../styles/colors';


export default function AssignmentsScreen({ navigation }) {
    const assignments = useSelector(
        state => state.assignments.assignments
    );

    const courses = useSelector(
        state => state.courses.courses
    );

    const dispatch = useDispatch();

    const [modalVisible, setModalVisible] = useState(false);

    const [assignmentTitle, setAssignmentTitle] = useState('');
    const [assignmentCourse, setAssignmentCourse] = useState('');
    const [dueDate, setDueDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [courseModalVisible, setCourseModalVisible] = useState(false);

    const renderAssignment = ({ item }) => (
        <AssignmentCard
            title={item.title}
            course={item.course}
            dueDate={item.dueDate}
            completed={item.completed}

            onPress={() => navigation.navigate("AssignmentDetails", {
                id: item.id,
                title: item.title,
                course: item.course,
                dueDate: item.dueDate,
                completed: item.completed
            })}
        />
    );


    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                My Assignments
            </Text>

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => setModalVisible(true)}
            >
                <Text style={styles.addButtonText}>
                    + Add Assignment
                </Text>
            </TouchableOpacity>

            <FlatList
                data={assignments}
                renderItem={renderAssignment}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}

                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyTitle}>
                            No Assignments Yet
                        </Text>

                        <Text style={styles.emptyMessage}>
                            Add an assignment to get started!
                        </Text>
                    </View>
                }
            />

            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >

                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>
                            Add Assignment
                        </Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Assignment name"
                            value={assignmentTitle}
                            onChangeText={setAssignmentTitle}
                        />

                        <TouchableOpacity
                            style={styles.input}
                            onPress={() => setCourseModalVisible(true)}
                        >
                            <Text
                                style={{
                                    color: selectedCourse
                                        ? Colors.text
                                        : '#888'
                                }}
                            >
                                {selectedCourse
                                    ? `${selectedCourse.code} - ${selectedCourse.courseName}`
                                    : "Select Course"
                                }
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.dateButton}
                            onPress={() => setShowDatePicker(true)}
                        >
                            <Text style={styles.dateButtonText}>
                                Due Date: {dueDate.toLocaleDateString()}
                            </Text>
                        </TouchableOpacity>

                        {showDatePicker && (
                            <DateTimePicker
                                value={dueDate}
                                mode="date"
                                display={Platform.OS === 'android' ? 'calendar' : 'default'}
                                minimumDate={new Date()}
                                onChange={(event, selectedDate) => {
                                    setShowDatePicker(false);

                                    if (selectedDate) {
                                        setDueDate(selectedDate);
                                    }
                                }}
                            />
                        )}

                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={() => {
                                if (
                                    assignmentTitle.trim() === '' ||
                                    selectedCourse === null
                                ) {

                                    Alert.alert(
                                        "Missing Information",
                                        "Please enter an assignment name and select a course."
                                    );

                                    return;
                                }


                                dispatch(addAssignment({
                                    id: Date.now().toString(),
                                    title: assignmentTitle,
                                    course: selectedCourse.code,
                                    dueDate: dueDate.toISOString(),
                                    completed: false
                                }));

                                Alert.alert(
                                    "Assignment Added",
                                    `${assignmentTitle} has been added.`
                                );

                                setAssignmentTitle('');
                                setSelectedCourse(null);
                                setDueDate(new Date());
                                setModalVisible(false);
                            }}
                        >
                            <Text style={styles.saveButtonText}>
                                Add Assignment
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setModalVisible(false)}>
                            <Text style={styles.cancelText}>
                                Cancel
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal >

            <Modal
                visible={courseModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setCourseModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>
                            Select Course
                        </Text>

                        {courses.length === 0 ? (
                            <Text style={styles.emptyText}>
                                No courses available.
                                Add a course first.
                            </Text>

                        ) : (

                            courses.map((course) => (
                                <TouchableOpacity
                                    key={course.id}
                                    style={styles.courseOption}

                                    onPress={() => {
                                        setSelectedCourse(course);
                                        setCourseModalVisible(false);
                                    }}
                                >

                                    <Text style={styles.courseCode}>
                                        {course.code}
                                    </Text>

                                    <Text style={styles.courseName}>
                                        {course.courseName}
                                    </Text>

                                </TouchableOpacity>
                            ))
                        )}


                        <TouchableOpacity
                            onPress={() => setCourseModalVisible(false)}
                        >
                            <Text style={styles.cancelText}>
                                Cancel
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View >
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
    },

    addButton: {
        backgroundColor: Colors.primary,
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 15
    },

    addButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold'
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        justifyContent: 'center',
        padding: 20
    },

    modalContainer: {
        backgroundColor: Colors.background,
        borderRadius: 15,
        padding: 20
    },

    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginBottom: 20
    },

    input: {
        borderWidth: 1,
        borderColor: Colors.accent,
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        backgroundColor: Colors.card
    },

    saveButton: {
        backgroundColor: Colors.primary,
        padding: 14,
        borderRadius: 8,
        alignItems: 'center'
    },

    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold'
    },

    cancelText: {
        textAlign: 'center',
        marginTop: 15,
        color: Colors.secondary,
        fontSize: 16
    },

    emptyContainer: {
        alignItems: 'center',
        marginTop: 50,
        padding: 20
    },

    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginBottom: 8
    },

    emptyMessage: {
        fontSize: 16,
        color: Colors.text,
        textAlign: 'center'
    },

    dateButton: {
        borderWidth: 1,
        borderColor: Colors.accent,
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        backgroundColor: Colors.card
    },

    dateButtonText: {
        color: Colors.text,
        fontSize: 16
    },

    courseOption: {
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: Colors.accent
    },

    courseCode: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.primary
    },

    courseName: {
        fontSize: 15,
        color: Colors.text,
        marginTop: 3
    },

});