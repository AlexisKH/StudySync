import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';

import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import globalStyles from '../styles/globalStyles';

import {
    updateProfile,
    logout
} from '../redux/actions/userActions';

export default function ProfileScreen({ navigation }) {

    const dispatch = useDispatch();

    const user = useSelector(
        (state) => state.user
    );

    const courses = useSelector(
        (state) => state.courses.courses
    );

    const assignments = useSelector(
        (state) => state.assignments.assignments
    );

    const tasks = useSelector(
        (state) => state.tasks.tasks
    );


    const [isEditing, setIsEditing] =
        useState(false);

    const [name, setName] =
        useState(user.name);

    const [bio, setBio] =
        useState(user.bio);

    const [errors, setErrors] =
        useState({});


    const completedAssignments =
        assignments.filter(
            assignment => assignment.completed
        ).length;


    const completedTasks =
        tasks.filter(
            task => task.completed
        ).length;


    function getInitials(fullName) {

        if (!fullName) {
            return "?";
        }

        const parts =
            fullName.trim().split(" ");

        const initials =
            parts
                .map(
                    part =>
                        part.charAt(0).toUpperCase()
                )
                .slice(0, 2)
                .join("");

        return initials;
    }


    function formatJoinedDate(isoDate) {

        if (!isoDate) {
            return "N/A";
        }

        const date = new Date(isoDate);

        return date.toLocaleDateString();
    }


    function handleSave() {

        if (!name.trim()) {

            setErrors({
                name: "Name can't be empty"
            });

            return;
        }

        setErrors({});

        dispatch(
            updateProfile({
                name: name.trim(),
                bio: bio.trim()
            })
        );

        setIsEditing(false);
    }


    function handleCancel() {

        setName(user.name);
        setBio(user.bio);
        setErrors({});

        setIsEditing(false);
    }


    function handleLogout() {

        dispatch(logout());

        navigation.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [
                    { name: 'Login' }
                ]
            })
        );
    }


    return (

        <View style={globalStyles.container}>

            {/* Profile Avatar */}

            <View style={globalStyles.profileAvatarCircle}>
                <Text style={globalStyles.profileAvatarText}>
                    {user.name ? getInitials(user.name) : ''}
                </Text>
            </View>


            {isEditing ? (

                /* Edit Profile */

                <View style={globalStyles.profileEditSection}>

                    <CustomInput
                        placeholder="Full Name"
                        value={name}
                        onChangeText={setName}
                        error={errors.name}
                    />


                    <CustomInput
                        placeholder="Short bio"
                        value={bio}
                        onChangeText={setBio}
                    />


                    <CustomButton
                        title="Save Changes"
                        onPress={handleSave}
                    />


                    <CustomButton
                        title="Cancel"
                        onPress={handleCancel}
                    />

                </View>

            ) : (

                /* Profile Information */

                <View style={globalStyles.profileInfoSection}>

                    <Text style={globalStyles.profileName}>
                        {user.name || "Unnamed Student"}
                    </Text>


                    <Text style={globalStyles.profileEmail}>
                        {user.email}
                    </Text>


                    {user.bio ? (

                        <Text style={globalStyles.profileBio}>
                            {user.bio}
                        </Text>

                    ) : null}


                    {/* Member Since */}

                    <View style={globalStyles.card}>

                        <Text style={globalStyles.statLabel}>
                            Member Since
                        </Text>

                        <Text style={globalStyles.statValue}>
                            {formatJoinedDate(
                                user.joinedDate
                            )}
                        </Text>

                    </View>


                    <View style={globalStyles.divider} />


                    {/* Study Statistics */}

                    <Text style={globalStyles.sectionTitle}>
                        Study Statistics
                    </Text>


                    <View style={globalStyles.statsContainer}>

                        <View style={globalStyles.statBox}>

                            <Text style={globalStyles.statNumber}>
                                {courses.length}
                            </Text>

                            <Text style={globalStyles.statLabel}>
                                Courses
                            </Text>

                        </View>


                        <View style={globalStyles.statBox}>

                            <Text style={globalStyles.statNumber}>
                                {completedAssignments}
                            </Text>

                            <Text style={globalStyles.statLabel}>
                                Assignments
                            </Text>

                        </View>


                        <View style={globalStyles.statBox}>

                            <Text style={globalStyles.statNumber}>
                                {completedTasks}
                            </Text>

                            <Text style={globalStyles.statLabel}>
                                Tasks Done
                            </Text>

                        </View>

                    </View>


                    <CustomButton
                        title="Edit Profile"
                        onPress={() =>
                            setIsEditing(true)
                        }
                    />


                    <CustomButton
                        title="Log Out"
                        onPress={handleLogout}
                    />

                </View>

            )}

        </View>
    );
}