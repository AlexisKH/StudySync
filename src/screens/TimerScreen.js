import globalStyles from '../styles/globalStyles';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Timer from '../components/Timer';

export default function TimerScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Study Timer</Text>
      <Text style={styles.sub}>Stay focused! 25 minutes at a time.</Text>
      <Timer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#f0f4f8' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 5 },
  sub: { fontSize: 14, color: '#888', marginBottom: 20 },
});