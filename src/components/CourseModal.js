import React, { useState } from 'react';
import { View, Text, TextInput, Modal, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { addCourse } from '../redux/actions/courseActions';

export default function CourseModal({ visible, onClose }) {
  const dispatch = useDispatch();
  const [courseName, setCourseName] = useState('');
  const [code, setCode] = useState('');

  const handleAdd = () => {
    if (!courseName.trim() || !code.trim()) {
      Alert.alert('Missing Info', 'Please fill in all fields.');
      return;
    }
    dispatch(addCourse({
      id: Date.now().toString(),
      courseName,
      code,
      archived: false,
    }));
    setCourseName('');
    setCode('');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Add Course</Text>
          <TextInput
            style={styles.input}
            placeholder="Course Name"
            value={courseName}
            onChangeText={setCourseName}
          />
          <TextInput
            style={styles.input}
            placeholder="Course Code (e.g. CPAN213)"
            value={code}
            onChangeText={setCode}
          />
          <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
            <Text style={styles.buttonText}>Add Course</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 30 },
  modal: { backgroundColor: 'white', borderRadius: 10, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 12 },
  addButton: { backgroundColor: '#4CAF50', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  buttonText: { color: 'white', fontWeight: 'bold' },
  cancelButton: { alignItems: 'center' },
  cancelText: { color: '#888' },
});