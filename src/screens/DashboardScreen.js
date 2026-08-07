import React from 'react';

import {
    View,
    Text,
    StyleSheet
} from 'react-native';

import ProgressBar from 'react-native-progress/Bar';

import AssignmentCard from '../components/AssignmentCard';
import CourseCard from '../components/CourseCard';

import globalStyles from '../styles/globalStyles';
import { Colors } from '../styles/colors';


export default function DashboardScreen({ route }) {

    const username = route.params?.username || "Student";


    return (

        <View style={globalStyles.container}>


            <Text
                style={{
                    fontSize:30,
                    fontWeight:'bold',
                    color:Colors.secondary
                }}
            >
                Welcome, {username}
            </Text>


            <Text style={styles.sectionTitle}>
                My Courses
            </Text>


            <CourseCard
                code="COMP213"
                courseName="Mobile App Development"
                instructor="Professor Smith"
            />


            <CourseCard
                code="COMP228"
                courseName="Database Systems"
                instructor="Professor Brown"
            />



            <Text style={styles.sectionTitle}>
                Upcoming Assignments
            </Text>


            <AssignmentCard
                title="StudySync Project"
                course="COMP213"
                dueDate="Friday"
                completed={false}
            />


            <AssignmentCard
                title="Database Assignment"
                course="COMP228"
                dueDate="Monday"
                completed={false}
            />

            <Text
                style={{
                    marginTop:25,
                    fontSize:20
                }}
            >
                Study Progress
            </Text>


            <ProgressBar
                progress={0.75}
                width={null}
                height={12}
                color={Colors.primary}
                style={{
                    marginTop:10
                }}
            />


            <Text>
                75% Complete
            </Text>


        </View>

    );

}

const styles = StyleSheet.create({

    sectionTitle: {

        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginTop: 20,
        marginBottom: 10

    }

});