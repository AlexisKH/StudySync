import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-redux';

import store, {
    hydrateStore
} from './src/redux/store';
import { Colors } from './src/styles/colors';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HamburgerMenu from './src/components/HamburgerMenu';
import DashboardScreen from './src/screens/DashboardScreen';
import CoursesScreen from './src/screens/CoursesScreen';
import CourseDetailsScreen from './src/screens/CourseDetailsScreen';
import AssignmentsScreen from './src/screens/AssignmentsScreen';
import AssignmentDetailsScreen from './src/screens/AssignmentDetailsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import StudyTimerScreen from './src/screens/TimerScreen';
import TasksScreen from './src/screens/TasksScreen';

const Stack = createStackNavigator();

export default function App() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {

        const initializeApp = async () => {

            await hydrateStore();

            setIsLoading(false);

        };

        initializeApp();

    }, []);

    if (isLoading) {

        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center'
                }}
            >

                <ActivityIndicator size="large" />

            </View>
        );
    }

    return (
        <Provider store={store}>
            <StatusBar
                barStyle="light-content"
                backgroundColor={Colors.secondary}
            />
            <NavigationContainer>
                <Stack.Navigator
                    screenOptions={{
                        headerStyle: {
                            backgroundColor: Colors.primary,
                        },
                        headerTintColor: '#FFFFFF',
                        headerTitleStyle: {
                            fontWeight: 'bold',
                        },
                    }}
                >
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
                        name="Study Timer"
                        component={StudyTimerScreen}
                        options={({ navigation }) => ({
                            title: "Study Timer",

                            headerLeft: () => (
                                <HamburgerMenu navigation={navigation} />
                            ),

                            headerTitleAlign: "center"
                        })}
                    />
                    
                    <Stack.Screen
                        name="Tasks"
                        component={TasksScreen}
                        options={({ navigation }) => ({
                            title: "Tasks",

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