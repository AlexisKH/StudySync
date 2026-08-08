import React, { useState } from 'react';

import {
    View,
    Text,
    FlatList,
    StyleSheet,
    Modal,
    TextInput,
    TouchableOpacity,
    Alert
} from 'react-native';

import AssignmentCard from '../components/AssignmentCard';

import { Colors } from '../styles/colors';


const assignments = [
    {
        id: '1',
        title: 'StudySync Project',
        course: 'COMP213',
        dueDate: 'Friday',
        completed: false
    },
    {
        id: '2',
        title: 'Database Assignment',
        course: 'COMP228',
        dueDate: 'Monday',
        completed: false
    },
    {
        id: '3',
        title: 'Web Development Project',
        course: 'COMP214',
        dueDate: 'Next Friday',
        completed: false
    }
];


export default function AssignmentsScreen({ navigation }) {
    const [modalVisible, setModalVisible] = useState(false);

    const [assignmentTitle, setAssignmentTitle] = useState('');
    const [assignmentCourse, setAssignmentCourse] = useState('');
    const [assignmentDueDate, setAssignmentDueDate] = useState('');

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


                        <TextInput
                            style={styles.input}
                            placeholder="Due date"
                            value={assignmentDueDate}
                            onChangeText={setAssignmentDueDate}
                        />


                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={() => {

                                if (
                                    assignmentTitle === '' ||
                                    assignmentCourse === '' ||
                                    assignmentDueDate === ''
                                ) {

                                    Alert.alert(
                                        "Missing Information",
                                        "Please fill in all fields."
                                    );

                                    return;
                                }

                                Alert.alert(
                                    "Assignment Added",
                                    `${assignmentTitle} has been added.`
                                );

                                setAssignmentTitle('');
                                setAssignmentCourse('');
                                setAssignmentDueDate('');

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
            </Modal>
        </View>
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
    }

});