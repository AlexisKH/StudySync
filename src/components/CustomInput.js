import React from 'react';

import {
    View,
    TextInput,
    Text,
    StyleSheet
} from 'react-native';

import { Colors } from '../styles/colors';


export default function CustomInput({
    placeholder,
    value,
    onChangeText,
    secureTextEntry,
    error,
    keyboardType,
    autoCapitalize
}) {

    return (

        <View style={styles.wrapper}>

            <TextInput
                style={[
                    styles.input,
                    error ? styles.inputError : null
                ]}
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType || 'default'}
                autoCapitalize={autoCapitalize || 'none'}
            />

            {error ? (
                <Text style={styles.errorText}>
                    {error}
                </Text>
            ) : null}

        </View>

    );

}


const styles = StyleSheet.create({

    wrapper: {
        width: '100%',
        marginBottom: 15
    },


    input: {

        width: '100%',
        backgroundColor: Colors.white,

        borderWidth: 1,
        borderColor: Colors.accent,

        borderRadius: 10,

        padding: 15,

        fontSize: 16

    },


    inputError: {
        borderColor: Colors.danger
    },


    errorText: {
        color: Colors.danger,
        fontSize: 13,
        marginTop: 5,
        marginLeft: 5
    }

});