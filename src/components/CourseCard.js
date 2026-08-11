import React from 'react';
import {
    View,
    Text,
    StyleSheet,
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

            <Text style={styles.code}>S
                {code}
            </Text>

            <Text style={styles.courseName}>
                {courseName}
            </Text>

        </TouchableOpacity>
    );
}


const styles = StyleSheet.create({



    code: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.primary
    },

    courseName: {
        fontSize: 18,
        color: Colors.secondary,
        marginTop: 5
    }

});