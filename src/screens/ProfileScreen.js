import React, { useState } from 'react';

import {
    View,
    Text,
    StyleSheet
} from 'react-native';

import { CommonActions } from '@react-navigation/native';

import { useSelector, useDispatch } from 'react-redux';

import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

import globalStyles from '../styles/globalStyles';
import { Colors } from '../styles/colors';

import { updateProfile, logout } from '../redux/actions/userActions';


export default function ProfileScreen({ navigation }) {

    const dispatch = useDispatch();

    const user = useSelector((state) => state.user);

    const [isEditing, setIsEditing] = useState(false);

    const [name, setName] = useState(user.name);
    const [bio, setBio] = useState(user.bio);

    const [errors, setErrors] = useState({});


    function getInitials(fullName) {

        if (!fullName) {
            return "?";
        }

        const parts = fullName.trim().split(" ");

        const initials = parts
            .map((part) => part.charAt(0).toUpperCase())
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
            setErrors({ name: "Name can't be empty" });
            return;
        }

        setErrors({});

        dispatch(updateProfile({
            name: name.trim(),
            bio: bio.trim()
        }));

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
                routes: [{ name: 'Login' }]
            })
        );

    }


    return (

        <View style={globalStyles.container}>

            <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>
                    {getInitials(user.name)}
                </Text>
            </View>


            {isEditing ? (

                <View style={styles.editSection}>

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

                <View style={styles.infoSection}>

                    <Text style={styles.name}>
                        {user.name || "Unnamed Student"}
                    </Text>

                    <Text style={styles.email}>
                        {user.email}
                    </Text>

                    {user.bio ? (
                        <Text style={styles.bio}>
                            {user.bio}
                        </Text>
                    ) : null}

                    <View style={globalStyles.card}>

                        <Text style={styles.statLabel}>
                            Member Since
                        </Text>

                        <Text style={styles.statValue}>
                            {formatJoinedDate(user.joinedDate)}
                        </Text>

                    </View>

                    <CustomButton
                        title="Edit Profile"
                        onPress={() => setIsEditing(true)}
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


const styles = StyleSheet.create({

    avatarCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        marginBottom: 20
    },


    avatarText: {
        color: Colors.white,
        fontSize: 32,
        fontWeight: 'bold'
    },


    infoSection: {
        alignItems: 'center'
    },


    editSection: {
        marginTop: 10
    },


    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.secondary
    },


    email: {
        fontSize: 15,
        color: Colors.gray,
        marginBottom: 10
    },


    bio: {
        fontSize: 15,
        color: Colors.text,
        textAlign: 'center',
        marginBottom: 15
    },


    statLabel: {
        fontSize: 13,
        color: Colors.gray
    },


    statValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginTop: 3
    }

});