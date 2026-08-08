import { StyleSheet } from 'react-native';
import { Colors } from './colors';


const globalStyles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: Colors.background,
        padding: 20,
    },


    centeredContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background,
        padding: 20
    },


    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginBottom: 20
    },


    subtitle: {
        fontSize: 16,
        color: Colors.text,
        marginBottom: 20
    },


    card: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: 15,
        marginVertical: 10
    }

});


export default globalStyles;