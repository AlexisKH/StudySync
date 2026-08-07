import React, { useState } from 'react';

import {
    View,
    Text
} from 'react-native';

import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

import globalStyles from '../styles/globalStyles';


export default function RegisterScreen({ navigation }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    return (

        <View style={globalStyles.container}>

            <Text>
                Create Account
            </Text>


            <CustomInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
            />


            <CustomInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />


            <CustomButton
                title="Register"
                onPress={() => navigation.navigate("Dashboard")}
            />

        </View>

    );

}