import React, { useState } from 'react';

import {
    View,
    Text,
    Image,
    StyleSheet
} from 'react-native';

import { useDispatch } from 'react-redux';

import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

import globalStyles from '../styles/globalStyles';
import { Colors } from '../styles/colors';

import { loginSuccess } from '../redux/actions/userActions';


const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


export default function LoginScreen({ navigation }) {

    const dispatch = useDispatch();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState({});


    function validate() {

        const newErrors = {};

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

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    }


    function handleLogin() {

        if (!validate()) {
            return;
        }

        dispatch(loginSuccess(email.trim()));

        navigation.navigate(
            "Dashboard",
            {
                username: email.trim()
            }
        );

    }


    return (

        <View style={globalStyles.container}>


            <Image
                source={require('../../assets/StudySyncLogoTransparent.png')}
                style={styles.logo}
            />


            <Text style={styles.title}>
                StudySync
            </Text>


            <Text style={styles.subtitle}>
                Plan. Focus. Succeed.
            </Text>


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


            <CustomButton
                title="Login"
                onPress={handleLogin}
            />


            <CustomButton
                title="Create Account"
                onPress={() => navigation.navigate("Register")}
            />


        </View>

    );

}



const styles = StyleSheet.create({

    logo:{
        width:150,
        height:150,
        resizeMode:'contain',
        alignSelf:'center',
        marginBottom:20
    },


    title:{
        fontSize:32,
        fontWeight:'bold',
        color:Colors.secondary,
        textAlign:'center'
    },


    subtitle:{
        fontSize:16,
        color:Colors.text,
        textAlign:'center',
        marginBottom:30
    }

});