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
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginBottom: 15
    },

    subtitle: {
        fontSize: 16,
        color: Colors.text,
        marginBottom: 20
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginTop: 10,
        marginBottom: 5
    },

    card: {
        backgroundColor: '#FFF8ED',
        borderRadius: 12,
        padding: 15,
        marginVertical: 10,
        borderWidth: 1,
        borderColor: '#F8C681'
    },

    sectionCard: {
        backgroundColor: '#FFF8ED',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#D8B892'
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