import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    Modal,
    TextInput,
    TouchableOpacity,
    Alert,
    Platform
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

import AssignmentCard from '../components/AssignmentCard';
import assignmentReducer from '../redux/reducers/assignmentReducers';
import { addAssignment, removeAssignment } from '../redux/actions/assignmentActions';
import { Colors } from '../styles/colors';


export default function AssignmentsScreen({ navigation }) {
    const assignments = useSelector(
        state => state.assignments.assignments
    );

    const dispatch = useDispatch();

    const [modalVisible, setModalVisible] = useState(false);

    const [assignmentTitle, setAssignmentTitle] = useState('');
    const [assignmentCourse, setAssignmentCourse] = useState('');
    const [dueDate, setDueDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);

    const renderAssignment = ({ item }) => (

        <AssignmentCard
            title={item.title}
            course={item.course}
            dueDate={item.dueDate}
            completed={item.completed}

            onPress={() => navigation.navigate("AssignmentDetails", {
                title: item.title,
                course: item.course,
                dueDate: item.dueDate,
                completed: item.completed
            })}

            onDelete={() => {
                Alert.alert(
                    "Delete Assignment",
                    `Are you sure you want to delete "${item.title}"?`,

                    [
                        {
                            text: "Cancel",
                            style: "cancel"
                        },

                        {
                            text: "Delete",
                            style: "destructive",

                            onPress: () => {
                                dispatch(removeAssignment(item.id));
                            }
                        }
                    ]
                );
            }}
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


                        <TextInput
                            style={styles.input}
                            placeholder="Course"
                            value={assignmentCourse}
                            onChangeText={setAssignmentCourse}
                        />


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
                                    assignmentCourse.trim() === ''
                                ) {

                                    Alert.alert(
                                        "Missing Information",
                                        "Please fill in all fields."
                                    );

                                    return;
                                }


                                dispatch(addAssignment({

                                    id: Date.now().toString(),

                                    title: assignmentTitle,

                                    course: assignmentCourse,

                                    dueDate: dueDate.toISOString(),

                                    completed: false

                                }));


                                Alert.alert(
                                    "Assignment Added",
                                    `${assignmentTitle} has been added.`
                                );


                                setAssignmentTitle('');
                                setAssignmentCourse('');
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

});