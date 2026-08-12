import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    View,
    Text,
    ScrollView,
    Modal,
    TextInput,
    TouchableOpacity,
    Alert
} from 'react-native';

import CourseCard from '../components/CourseCard';
import { addCourse } from '../redux/actions/courseActions';
import globalStyles from '../styles/globalStyles';

export default function CoursesScreen({ navigation }) {
    const courses = useSelector(
        state => state.courses.courses
    );

    const dispatch = useDispatch();
    const [modalVisible, setModalVisible] = useState(false);
    const [courseCode, setCourseCode] = useState('');
    const [courseName, setCourseName] = useState('');

    const currentCourses = courses.filter(
        course => !course.archived
    );

    const archivedCourses = courses.filter(
        course => course.archived
    );

    return (
        <View style={globalStyles.container}>
            <View style={globalStyles.headerRow}>
                <Text style={globalStyles.title}>
                    My Courses
                </Text>
                <TouchableOpacity
                    style={globalStyles.smallButton}
                    onPress={() =>
                        setModalVisible(true)
                    }
                >
                    <Text style={globalStyles.buttonText}>
                        + Add Course
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={globalStyles.divider} />

            <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={globalStyles.sectionTitle}>
                    Current Courses
                </Text>

                {currentCourses.length === 0 ? (
                    <Text style={globalStyles.emptyText}>
                        No current courses.
                    </Text>
                ) : (
                    currentCourses.map((course) => (
                        <CourseCard
                            key={course.id}
                            code={course.code}
                            courseName={course.courseName}

                            onPress={() =>
                                navigation.navigate(
                                    "CourseDetails",
                                    {
                                        id: course.id,
                                        code: course.code,
                                        courseName: course.courseName,
                                        archived: course.archived
                                    }
                                )
                            }
                        />

                    ))

                )}

                <View style={globalStyles.divider} />

                <Text style={globalStyles.sectionTitle}>
                    Past Courses
                </Text>


                {archivedCourses.length === 0 ? (

                    <Text style={globalStyles.emptyText}>
                        No past courses.
                    </Text>

                ) : (

                    archivedCourses.map((course) => (

                        <CourseCard
                            key={course.id}
                            code={course.code}
                            courseName={course.courseName}

                            onPress={() =>
                                navigation.navigate(
                                    "CourseDetails",
                                    {
                                        id: course.id,
                                        code: course.code,
                                        courseName: course.courseName,
                                        archived: course.archived
                                    }
                                )
                            }
                        />

                    ))

                )}

            </ScrollView>


            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() =>
                    setModalVisible(false)
                }
            >

                <View style={globalStyles.modalOverlay}>

                    <View style={globalStyles.modalContainer}>

                        <Text style={globalStyles.modalTitle}>
                            Add Course
                        </Text>


                        <TextInput
                            style={globalStyles.input}
                            placeholder="Course Code"
                            value={courseCode}
                            onChangeText={setCourseCode}
                        />


                        <TextInput
                            style={globalStyles.input}
                            placeholder="Course Name"
                            value={courseName}
                            onChangeText={setCourseName}
                        />


                        <TouchableOpacity
                            style={globalStyles.button}

                            onPress={() => {

                                if (
                                    courseCode.trim() === '' ||
                                    courseName.trim() === ''
                                ) {

                                    Alert.alert(
                                        "Missing Information",
                                        "Please fill in all fields."
                                    );

                                    return;
                                }


                                dispatch(
                                    addCourse({
                                        id: Date.now().toString(),
                                        code: courseCode.trim(),
                                        courseName: courseName.trim(),
                                        archived: false
                                    })
                                );


                                setCourseCode('');
                                setCourseName('');
                                setModalVisible(false);

                            }}
                        >

                            <Text style={globalStyles.buttonText}>
                                Add Course
                            </Text>

                        </TouchableOpacity>


                        <TouchableOpacity
                            onPress={() =>
                                setModalVisible(false)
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