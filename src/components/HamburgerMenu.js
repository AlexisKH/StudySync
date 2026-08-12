import React, { useState } from 'react';
import {View, Text, TouchableOpacity, Modal, StyleSheet, Pressable} from 'react-native';
import { Colors } from '../styles/colors';


export default function HamburgerMenu({ navigation }) {

    const [menuVisible, setMenuVisible] = useState(false);


    const openMenu = () => {
        setMenuVisible(true);
    };


    const closeMenu = () => {
        setMenuVisible(false);
    };


    const navigateTo = (screen) => {
        closeMenu();
        navigation.navigate(screen);
    };


    return (
        <>
            {/* Hamburger Button */}

            <TouchableOpacity
                onPress={openMenu}
            >
                <Text style={styles.menuIcon}>☰</Text>
            </TouchableOpacity>


            {/* Menu */}

            <Modal
                visible={menuVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={closeMenu}
            >

                <View style={styles.overlay}>
                    <Pressable
                        style={styles.overlayBackground}
                        onPress={closeMenu}
                    />

                    <View style={styles.menu}>

                        <View style={styles.header}>

                            <Text style={styles.logoText}>
                                StudySync
                            </Text>


                            <TouchableOpacity
                                onPress={closeMenu}
                            >
                                <Text style={styles.closeButton}>
                                    ✕
                                </Text>
                            </TouchableOpacity>

                        </View>


                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => navigateTo("Dashboard")}
                        >
                            <Text style={styles.menuText}>
                                🏠  Dashboard
                            </Text>
                        </TouchableOpacity>


                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => navigateTo("Courses")}
                        >
                            <Text style={styles.menuText}>
                                📚  Courses
                            </Text>
                        </TouchableOpacity>


                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => navigateTo("Assignments")}
                        >
                            <Text style={styles.menuText}>
                                📝  Assignments
                            </Text>
                        </TouchableOpacity>


                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => navigateTo("Study Timer")}
                        >
                            <Text style={styles.menuText}>
                                ⏳  Study Timer
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => navigateTo("Tasks")}
                        >
                            <Text style={styles.menuText}>
                                ✅️  Tasks
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.menuItem}
                            onPress={() => navigateTo("Profile")}
                        >
                            <Text style={styles.menuText}>
                                👤  Profile
                            </Text>
                        </TouchableOpacity>

                    </View>

                </View>

            </Modal>

        </>
    );
}


const styles = StyleSheet.create({

    menuIcon: {
        fontSize: 30,
        color: '#ffffff',
        marginLeft: 15
    },


    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.35)'
    },

    overlayBackground: {
        ...StyleSheet.absoluteFillObject
    },


    menu: {
        width: '75%',
        height: '100%',
        backgroundColor: Colors.background,
        paddingTop: 50,
        paddingHorizontal: 20
    },


    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: Colors.accent
    },


    logoText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.secondary
    },


    closeButton: {
        fontSize: 24,
        color: Colors.secondary
    },


    menuItem: {
        paddingVertical: 18,
        borderBottomWidth: 1,
        borderBottomColor: Colors.accent
    },


    menuText: {
        fontSize: 18,
        color: Colors.text
    }

});