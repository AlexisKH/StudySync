import React, { useState } from 'react';

import {
    View,
    Text,
    Image,
    StyleSheet
} from 'react-native';

import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

import globalStyles from '../styles/globalStyles';
import { Colors } from '../styles/colors';


export default function LoginScreen({ navigation }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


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
            />


            <CustomInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />


            <CustomButton
                title="Login"
                onPress={() =>
                    navigation.navigate(
                        "Dashboard",
                        {
                            username: email
                        }
                    )
                }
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