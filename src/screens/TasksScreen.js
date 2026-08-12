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
import { Ionicons } from '@expo/vector-icons';

import {
    addTask,
    toggleTask,
    removeTask,
    updateTask
} from '../redux/actions/taskActions';

import globalStyles from '../styles/globalStyles';


export default function TasksScreen({ navigation }) {

    const tasks = useSelector(
        state => state.tasks.tasks
    );

    const dispatch = useDispatch();

    const [modalVisible, setModalVisible] = useState(false);
    const [taskTitle, setTaskTitle] = useState('');
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [editTaskTitle, setEditTaskTitle] = useState('');

    const incompleteTasks = tasks.filter(
        task => !task.completed
    );

    const completedTasks = tasks.filter(
        task => task.completed
    );


    const handleAddTask = () => {
        if (taskTitle.trim() === '') {
            Alert.alert(
                "Missing Information",
                "Please enter a task."
            );
            return;
        }

        dispatch(
            addTask({
                id: Date.now().toString(),
                title: taskTitle.trim(),
                completed: false
            })
        );

        setTaskTitle('');
        setModalVisible(false);
    };

    const handleEditTask = () => {
        if (editTaskTitle.trim() === '') {

            Alert.alert(
                "Missing Information",
                "Please enter a task."
            );

            return;
        }

        dispatch(
            updateTask({
                ...editingTask,
                title: editTaskTitle.trim()
            })
        );

        setEditModalVisible(false);
        setEditingTask(null);
        setEditTaskTitle('');
    };


    const renderTask = (task) => (
        <View
            key={task.id}
            style={globalStyles.taskItem}
        >

            <TouchableOpacity
                onPress={() =>
                    dispatch(toggleTask(task.id))
                }
            >

                <Ionicons
                    name={
                        task.completed
                            ? "checkbox-outline"
                            : "square-outline"
                    }
                    size={24}
                    color={
                        task.completed
                            ? '#27772a'
                            : '#666'
                    }
                />

            </TouchableOpacity>


            <TouchableOpacity
                style={globalStyles.taskContent}
                onPress={() => {
                    setEditingTask(task);
                    setEditTaskTitle(task.title);
                    setEditModalVisible(true);

                }}
            >

                <Text
                    style={
                        task.completed
                            ? globalStyles.completedTaskText
                            : globalStyles.taskText
                    }
                >
                    {task.title}
                </Text>

            </TouchableOpacity>


            <TouchableOpacity
                onPress={() => {

                    Alert.alert(
                        "Delete Task",
                        `Are you sure you want to delete "${task.title}"?`,
                        [
                            {
                                text: "Cancel",
                                style: "cancel"
                            },
                            {
                                text: "Delete",
                                style: "destructive",
                                onPress: () =>
                                    dispatch(
                                        removeTask(task.id)
                                    )
                            }
                        ]
                    );

                }}
            >

                <Ionicons
                    name="close-outline"
                    size={24}
                    color="#B23A48"
                />

            </TouchableOpacity>
        </View>
    );


    return (
        <View style={globalStyles.container}>
            <View style={globalStyles.headerRow}>
                <Text style={globalStyles.title}>
                    My Tasks
                </Text>

                <TouchableOpacity
                    style={globalStyles.smallButton}
                    onPress={() =>
                        setModalVisible(true)
                    }
                >

                    <Text style={globalStyles.buttonText}>
                        + Add Task
                    </Text>
                </TouchableOpacity>
            </View>


            <View style={globalStyles.divider} />


            <ScrollView
                showsVerticalScrollIndicator={false}
            >

                <Text style={globalStyles.sectionTitle}>
                    Tasks
                </Text>

                {incompleteTasks.length === 0 ? (
                    <Text style={globalStyles.emptyText}>
                        No tasks.
                    </Text>
                ) : (
                    incompleteTasks.map(renderTask)
                )}


                <View style={globalStyles.divider} />


                <Text style={globalStyles.sectionTitle}>
                    Completed
                </Text>

                {completedTasks.length === 0 ? (
                    <Text style={globalStyles.emptyText}>
                        No completed tasks.
                    </Text>
                ) : (
                    completedTasks.map(renderTask)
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
                            Add Task
                        </Text>

                        <TextInput
                            style={globalStyles.input}
                            placeholder="Task"
                            value={taskTitle}
                            onChangeText={setTaskTitle}
                        />

                        <TouchableOpacity
                            style={globalStyles.button}
                            onPress={handleAddTask}
                        >

                            <Text style={globalStyles.buttonText}>
                                Add Task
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
                            Edit Task
                        </Text>


                        <TextInput
                            style={globalStyles.input}
                            placeholder="Task"
                            value={editTaskTitle}
                            onChangeText={setEditTaskTitle}
                        />


                        <TouchableOpacity
                            style={globalStyles.button}
                            onPress={handleEditTask}
                        >

                            <Text style={globalStyles.buttonText}>
                                Save Changes
                            </Text>

                        </TouchableOpacity>


                        <TouchableOpacity
                            onPress={() => {

                                setEditModalVisible(false);
                                setEditingTask(null);
                                setEditTaskTitle('');

                            }}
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