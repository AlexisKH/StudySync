import { StyleSheet } from 'react-native';
import { Colors } from './colors';

const globalStyles = StyleSheet.create({

    /* ---- CONTAINERS / LAYOUT ---- */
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

    divider: {
        height: 1,
        backgroundColor: '#a06851',
        marginVertical: 10,
        width: '90%',
        alignSelf: 'center'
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

    /* ---- TEXT ---- */

    /* TITLES */
    headerTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        color: Colors.secondary,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.secondary,
        textAlign: 'center'
    },

    subtitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: Colors.secondary,
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: Colors.secondary,
        marginTop: 10,
        marginBottom: 5
    },

    /* TEXT */
    status: {
        marginTop: 8,
        color: Colors.primary,
        fontWeight: 'bold'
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

    
    /* ---- MODAL ---- */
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

    /* ---- BUTTONS ---- */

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

    /* ---- PROGRESS BAR ---- */
    progressContainer: {
        marginVertical: 10,
        width: '95%',
        alignSelf: 'center'
    },

    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },

    progressTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.secondary,
    },

    progressPercent: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.primary,
    },

    progressBar: {
        height: 10,
        backgroundColor: Colors.accent,
        borderRadius: 5,
        overflow: 'hidden',
    },

    progressFill: {
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 5,
    },

    progressSubtext: {
        fontSize: 14,
        color: Colors.text,
        marginTop: 6,
    },

    /* ---- TASKS ---- */
    taskItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        padding: 15,
        borderRadius: 12,
        marginVertical: 6
    },

    taskContent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center'
    },

    taskText: {
        flex: 1,
        fontSize: 16,
        color: Colors.text,
        marginLeft: 12
    },

    completedTaskText: {
        flex: 1,
        fontSize: 16,
        color: Colors.text,
        marginLeft: 12,
        textDecorationLine: 'line-through',
        opacity: 0.6
    },

    /* ---- PROFILE ---- */

    profileAvatarCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        marginBottom: 20
    },

    profileAvatarText: {
        color: Colors.white,
        fontSize: 32,
        fontWeight: 'bold'
    },

    profileInfo: {
        alignItems: 'center'
    },

    profileEdit: {
        marginTop: 10
    },

    profileName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.secondary,
        textAlign: 'center'
    },

    profileEmail: {
        fontSize: 15,
        color: Colors.gray,
        marginBottom: 10
    },

    profileBio: {
        fontSize: 15,
        color: Colors.text,
        textAlign: 'center',
        marginBottom: 15
    },

    statsContainer: {
        flexDirection: 'row',
        width: '100%',
        marginBottom: 15
    },

    statBox: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 12,
        marginHorizontal: 4,
        backgroundColor: "#FFFFFF",
        borderRadius: 8
    },

    statNumber: {
        fontSize: 22,
        fontWeight: 'bold',
        color: Colors.primary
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
    },


});

export default globalStyles;