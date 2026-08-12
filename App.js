import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-redux';

import store from './src/redux/store';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HamburgerMenu from './src/components/HamburgerMenu';

import DashboardScreen from './src/screens/DashboardScreen';
import CoursesScreen from './src/screens/CoursesScreen';
import CourseDetailsScreen from './src/screens/CourseDetailsScreen';
import AssignmentsScreen from './src/screens/AssignmentsScreen';
import AssignmentDetailsScreen from './src/screens/AssignmentDetailsScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Stack = createStackNavigator();

export default function App() {
    return (
        <Provider store={store}>
            <NavigationContainer>
                <Stack.Navigator>
                    <Stack.Screen
                        name="Dashboard"
                        component={DashboardScreen}
                        options={({ navigation }) => ({
                            title: "Dashboard",

                            headerLeft: () => (
                                <HamburgerMenu navigation={navigation} />
                            ),

                            headerTitleAlign: 'center',

                            headerTitleStyle: {
                                marginLeft: -15
                            },

                            headerBackVisible: false
                        })}
                    />
                    
                    <Stack.Screen
                        name="Login"
                        component={LoginScreen}
                    />

                    <Stack.Screen
                        name="Register"
                        component={RegisterScreen}
                    />

                    

                    <Stack.Screen
                        name="Courses"
                        component={CoursesScreen}
                        options={({ navigation }) => ({
                            title: "Courses",

                            headerLeft: () => (
                                <HamburgerMenu navigation={navigation} />
                            ),

                            headerTitleAlign: "center"
                        })}
                    />

                    <Stack.Screen
                        name="CourseDetails"
                        component={CourseDetailsScreen}
                        options={({ navigation }) => ({
                            title: "Course Details",

                            headerLeft: () => (
                                <HamburgerMenu navigation={navigation} />
                            ),

                            headerTitleAlign: "center"
                        })}
                    />

                    <Stack.Screen
                        name="Assignments"
                        component={AssignmentsScreen}
                        options={({ navigation }) => ({
                            title: "Assignments",

                            headerLeft: () => (
                                <HamburgerMenu navigation={navigation} />
                            ),

                            headerTitleAlign: "center"
                        })}
                    />

                    <Stack.Screen
                        name="AssignmentDetails"
                        component={AssignmentDetailsScreen}
                        options={({ navigation }) => ({
                            title: "Assignment Details",

                            headerLeft: () => (
                                <HamburgerMenu navigation={navigation} />
                            ),

                            headerTitleAlign: "center"
                        })}
                    />

                    <Stack.Screen
                        name="Profile"
                        component={ProfileScreen}
                        options={({ navigation }) => ({
                            title: "Profile",

                            headerLeft: () => (
                                <HamburgerMenu navigation={navigation} />
                            ),

                            headerTitleAlign: "center"
                        })}
                    />

                </Stack.Navigator>
            </NavigationContainer>
        </Provider>
    );
}