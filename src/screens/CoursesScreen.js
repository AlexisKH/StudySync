import React from 'react';

import {
    View,
    Text,
    ScrollView,
    StyleSheet
} from 'react-native';

import CourseCard from '../components/CourseCard';

import { Colors } from '../styles/colors';


export default function CoursesScreen({ navigation }) {

    return (

        <ScrollView style={styles.container}>

            <Text style={styles.title}>
                My Courses
            </Text>


            <CourseCard
                code="COMP213"
                courseName="Mobile App Development"
                instructor="Professor Smith"
                onPress={() => navigation.navigate("CourseDetails", {
                    code: "COMP213",
                    courseName: "Mobile App Development",
                    instructor: "Professor Smith"
                })}
            />


            <CourseCard
                code="COMP228"
                courseName="Database Systems"
                instructor="Professor Brown"
                onPress={() => navigation.navigate("CourseDetails", {
                    code: "COMP228",
                    courseName: "Database Systems",
                    instructor: "Professor Brown"
                })}
            />


            <CourseCard
                code="COMP214"
                courseName="Web Development"
                instructor="Professor Johnson"
            />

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
    }

});