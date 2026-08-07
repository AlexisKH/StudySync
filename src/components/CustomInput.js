import React from 'react';

import {
    TextInput,
    StyleSheet
} from 'react-native';

import { Colors } from '../styles/colors';


export default function CustomInput({
    placeholder,
    value,
    onChangeText,
    secureTextEntry
}) {

    return (

        <TextInput
            style={styles.input}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
        />

    );

}


const styles = StyleSheet.create({

    input: {

        width: '100%',
        backgroundColor: Colors.white,

        borderWidth: 1,
        borderColor: Colors.accent,

        borderRadius: 10,

        padding: 15,

        marginBottom: 15,

        fontSize: 16

    }

});