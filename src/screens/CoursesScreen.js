import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    View,
    Text,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Modal,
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

    const [modalVisible, setModalVisible] = React.useState(false);

    const [courseCode, setCourseCode] = React.useState('');
    const [courseName, setCourseName] = React.useState('');


    const currentCourses = courses.filter(
        course => !course.archived
    );

    const archivedCourses = courses.filter(
        course => course.archived
    );


    return (
        <ScrollView style={globalStyles.container}>

            <View style={globalStyles.headerRow}>
                <Text style={globalStyles.title}>
                    My Courses
                </Text>

                <TouchableOpacity
                    style={globalStyles.smallButton}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={globalStyles.buttonText}>
                        + Add Course
                    </Text>
                </TouchableOpacity>
            </View>


            <View style={globalStyles.sectionCard}>
                <Text style={globalStyles.sectionTitle}>
                    Current Courses
                </Text>

                {courses.filter(course => !course.archived).length === 0 ? (
                    <Text style={globalStyles.emptyText}>
                        No current courses.
                    </Text>
                ) : (
                    courses
                        .filter(course => !course.archived)
                        .map((course) => (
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
            </View>

            <View style={globalStyles.sectionCard}>
                <Text style={globalStyles.sectionTitle}>
                    Past Courses
                </Text>

                {courses.filter(course => course.archived).length === 0 ? (
                    <Text style={globalStyles.emptyText}>
                        No past courses.
                    </Text>
                ) : (
                    courses
                        .filter(course => course.archived)
                        .map((course) => (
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
            </View>
   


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

        </ScrollView>
    );
}