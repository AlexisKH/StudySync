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

    headerTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        color: Colors.secondary,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.secondary,
        
    },

    subtitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: Colors.secondary,
    },

    status: {
        marginTop: 8,
        color: Colors.primary,
        fontWeight: 'bold'
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginTop: 10,
        marginBottom: 5
    },

    sectionCard: {
        
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
       
    },

    card: {
        backgroundColor: Colors.card,
        padding: 15,
        borderRadius: 12,
        marginVertical: 8
    },

    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15
    },

    emptyText: {
        color: Colors.text,
        marginTop: 10,
        marginBottom: 40,
        textAlign: 'center'
    },

    input: {
        borderWidth: 1,
        borderColor: Colors.accent,
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        backgroundColor: Colors.card
    },

    courseOption: {
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: Colors.accent
    },

    courseCode: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.primary
    },

    courseName: {
        fontSize: 15,
        color: Colors.text,
        marginTop: 3
    },

    courseCodeLarge: {
        fontSize: 26,
        fontWeight: 'bold',
        color: Colors.primary,
        flex: 1
    },

    courseNameLarge: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.secondary,
        flex: 2
    },

    date: {
        color: Colors.text,
        marginTop: 5
    },

    

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        justifyContent: 'center',
        padding: 20
    },

    modalContainer: {
        backgroundColor: Colors.background,
        borderRadius: 15,
        padding: 20
    },

    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginBottom: 20
    },

    button: {
        alignItems: 'center',
        backgroundColor: Colors.primary,
        borderRadius: 8,
        padding: 14,
        marginTop: 15
    },

    smallButton: {
        backgroundColor: Colors.primary,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 8
    },

    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold'
    },

    cancelText: {
        textAlign: 'center',
        marginTop: 15,
        color: Colors.secondary,
        fontSize: 16
    },

    deleteButton: {
        backgroundColor: '#B23A48',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 15
    },

    dateButton: {
        borderWidth: 1,
        borderColor: Colors.accent,
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        backgroundColor: Colors.card
    },

    dateButtonText: {
        color: Colors.text,
        fontSize: 16
    },
});

export default globalStyles;