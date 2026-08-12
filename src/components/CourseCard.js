import React from 'react';
import {
    View,
    Text,
    TouchableOpacity
} from 'react-native';

import { Colors } from '../styles/colors';
import globalStyles from '../styles/globalStyles';

export default function CourseCard({
    code,
    courseName,
    onPress
}) {

    return (
        <TouchableOpacity
            style={globalStyles.card}
            onPress={onPress}
        >

            <Text style={globalStyles.courseCode}>
                {code}
            </Text>

            <Text style={globalStyles.courseName}>
                {courseName}
            </Text>

        </TouchableOpacity>
    );
}
