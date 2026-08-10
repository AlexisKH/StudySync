import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity, Modal, Alert} from 'react-native';

import CourseCard from '../components/CourseCard';
import { Colors } from '../styles/colors';
import { addCourse } from '../redux/actions/courseActions';


export default function CoursesScreen({ navigation }) {
    const courses = useSelector(
        state => state.courses.courses
    );

    const dispatch = useDispatch();

    const [modalVisible, setModalVisible] = React.useState(false);

    const [courseCode, setCourseCode] = React.useState('');
    const [courseName, setCourseName] = React.useState('');

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>
                My Courses
            </Text>

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => setModalVisible(true)}
            >
                <Text style={styles.addButtonText}>
                    + Add Course
                </Text>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>
                Current Courses
            </Text>

            {courses.length === 0 ? (
                <Text style={styles.emptyText}>
                    No courses yet. Add a course to get started!
                </Text>

            ) : (

                courses.map((course) => (
                    <CourseCard
                        key={course.id}
                        code={course.code}
                        courseName={course.courseName}
                    />
                ))
            )}

            <Text style={styles.sectionTitle}>
                Past Courses
            </Text>

            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >

                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>
                            Add Course
                        </Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Course Code"
                            value={courseCode}
                            onChangeText={setCourseCode}
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Course Name"
                            value={courseName}
                            onChangeText={setCourseName}
                        />


                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={() => {
                                if (
                                    courseCode === '' ||
                                    courseName === ''
                                ) {

                                    Alert.alert(
                                        "Missing Information",
                                        "Please fill in all fields."
                                    );

                                    return;
                                }

                                dispatch(addCourse({
                                    id: Date.now().toString(),
                                    code: courseCode,
                                    courseName: courseName,
                                }));

                                setCourseCode('');
                                setCourseName('');

                                setModalVisible(false);
                            }}
                        >
                            <Text style={styles.saveButtonText}>
                                Add Course
                            </Text>
                        </TouchableOpacity>


                        <TouchableOpacity
                            onPress={() => setModalVisible(false)}
                        >

                            <Text style={styles.cancelText}>
                                Cancel
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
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
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginTop: 20,
        marginBottom: 10
    },

    emptyText: {
        fontSize: 16,
        color: Colors.text,
        textAlign: 'center',
        marginTop: 50
    },

    addButton: {
        backgroundColor: Colors.primary,
        padding: 12,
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
        backgroundColor: 'rgba(0, 0, 0, 0.35)',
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
        color: Colors.text
    },

    saveButton: {
        backgroundColor: Colors.primary,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 5
    },

    saveButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16
    },

    cancelText: {
        textAlign: 'center',
        marginTop: 15,
        color: Colors.secondary,
        fontSize: 16
    }
});