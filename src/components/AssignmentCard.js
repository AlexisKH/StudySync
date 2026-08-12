import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import { Colors } from '../styles/colors';
import globalStyles from '../styles/globalStyles';

export default function AssignmentCard({
    title,
    course,
    dueDate,
    completed,
    onPress,
}) {

    return (
        <TouchableOpacity style={globalStyles.card} onPress={onPress}>
            <Text style={globalStyles.subtitle}>
                {title}
            </Text>

            <Text style={globalStyles.courseName}>
                {course}
            </Text>

            <Text style={globalStyles.date}>
                Due: {new Date(dueDate).toLocaleDateString()}
            </Text>

            <Text style={globalStyles.status}>
                {completed ? "Completed ✓" : "In Progress"}
            </Text>
        </TouchableOpacity>
    );
}
