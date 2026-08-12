import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    View,
    Text,
    ScrollView,
    Modal,
    TextInput,
    TouchableOpacity,
    Alert,
    Platform
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

import AssignmentCard from '../components/AssignmentCard';
import { addAssignment } from '../redux/actions/assignmentActions';
import globalStyles from '../styles/globalStyles';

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
    const [dueDate, setDueDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [courseModalVisible, setCourseModalVisible] = useState(false);

    const upcomingAssignments = assignments
        .filter(assignment => !assignment.completed)
        .sort(
            (a, b) =>
                new Date(a.dueDate) - new Date(b.dueDate)
        );

    const completedAssignments = assignments
        .filter(assignment => assignment.completed)
        .sort(
            (a, b) =>
                new Date(b.dueDate) - new Date(a.dueDate)
        );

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
            <View style={globalStyles.headerRow}>
                <Text style={globalStyles.title}>
                    My Assignments
                </Text>
                <TouchableOpacity
                    style={globalStyles.smallButton}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={globalStyles.buttonText}>
                        + Add Assignment
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={globalStyles.divider} />

            <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={globalStyles.sectionTitle}>
                    Upcoming
                </Text>

                {upcomingAssignments.length === 0 ? (
                    <Text style={globalStyles.emptyText}>
                        No upcoming assignments.
                    </Text>
                ) : (
                    upcomingAssignments.map((assignment) => (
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

                <View style={globalStyles.divider} />

                <Text style={globalStyles.sectionTitle}>
                    Completed
                </Text>


                {completedAssignments.length === 0 ? (

                    <Text style={globalStyles.emptyText}>
                        No completed assignments.
                    </Text>

                ) : (

                    completedAssignments.map((assignment) => (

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
                            Add Assignment
                        </Text>


                        <TextInput
                            style={globalStyles.input}
                            placeholder="Assignment name"
                            value={assignmentTitle}
                            onChangeText={setAssignmentTitle}
                        />


                        <TouchableOpacity
                            style={globalStyles.input}
                            onPress={() =>
                                setCourseModalVisible(true)
                            }
                        >

                            <Text
                                style={{
                                    color: selectedCourse
                                        ? '#000'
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
                            style={globalStyles.dateButton}
                            onPress={() =>
                                setShowDatePicker(true)
                            }
                        >

                            <Text style={globalStyles.dateButtonText}>
                                Due Date: {
                                    dueDate.toLocaleDateString()
                                }
                            </Text>

                        </TouchableOpacity>


                        {showDatePicker && (

                            <DateTimePicker
                                value={dueDate}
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
                                        setDueDate(selectedDate);
                                    }

                                }}
                            />

                        )}


                        <TouchableOpacity
                            style={globalStyles.button}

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


                                dispatch(
                                    addAssignment({
                                        id: Date.now().toString(),
                                        title: assignmentTitle.trim(),
                                        courseId: selectedCourse.id,
                                        dueDate: dueDate.toISOString(),
                                        completed: false
                                    })
                                );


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

                            <Text style={globalStyles.buttonText}>
                                Add Assignment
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


                        {courses.filter(course => !course.archived).length === 0 ? (

                            <Text style={globalStyles.emptyText}>
                                No current courses.
                                Add a course first.
                            </Text>

                        ) : (

                            courses
                                .filter(course => !course.archived)
                                .map((course) => (

                                    <TouchableOpacity
                                        key={course.id}
                                        style={globalStyles.courseOption}

                                        onPress={() => {

                                            setSelectedCourse(course);

                                            setCourseModalVisible(false);

                                        }}
                                    >

                                        <Text style={globalStyles.courseCode}>
                                            {course.code}
                                        </Text>

                                        <Text style={globalStyles.courseName}>
                                            {course.courseName}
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