import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Timer() {
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }
    if (seconds === 0) setRunning(false);
    return () => clearInterval(interval);
  }, [running, seconds]);

  const format = (s) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Study Timer</Text>
      <Text style={styles.time}>{format(seconds)}</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: running ? '#e74c3c' : '#4CAF50' }]}
          onPress={() => setRunning(!running)}>
          <Text style={styles.buttonText}>{running ? 'Pause' : 'Start'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#888' }]}
          onPress={() => { setSeconds(1500); setRunning(false); }}>
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 20, backgroundColor: 'white', borderRadius: 10, marginBottom: 15 },
  label: { fontSize: 14, color: '#666', marginBottom: 5 },
  time: { fontSize: 48, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  row: { flexDirection: 'row', gap: 10 },
  button: { paddingVertical: 10, paddingHorizontal: 25, borderRadius: 8 },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});