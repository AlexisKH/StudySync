import React, { useState } from 'react';

import {
    View,
    Text,
    StyleSheet
} from 'react-native';

import { useDispatch } from 'react-redux';

import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

import globalStyles from '../styles/globalStyles';
import { Colors } from '../styles/colors';

import { registerSuccess } from '../redux/actions/userActions';


const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


export default function RegisterScreen({ navigation }) {

    const dispatch = useDispatch();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [errors, setErrors] = useState({});


    function validate() {

        const newErrors = {};

        if (!name.trim()) {
            newErrors.name = "Full name is required";
        }

        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!EMAIL_REGEX.test(email.trim())) {
            newErrors.email = "Please enter a valid email";
        }

        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (confirmPassword !== password) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    }


    function handleRegister() {

        if (!validate()) {
            return;
        }

        dispatch(registerSuccess(name.trim(), email.trim()));

        navigation.navigate(
            "Dashboard",
            {
                username: name.trim()
            }
        );

    }


    return (

        <View style={globalStyles.container}>

            <Text style={styles.title}>
                Create Account
            </Text>


            <CustomInput
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
                error={errors.name}
            />


            <CustomInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                error={errors.email}
            />


            <CustomInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                error={errors.password}
            />


            <CustomInput
                placeholder="Confirm Password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                error={errors.confirmPassword}
            />


            <CustomButton
                title="Register"
                onPress={handleRegister}
            />

        </View>

    );

}


const styles = StyleSheet.create({

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginBottom: 20
    }

});