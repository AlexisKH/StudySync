import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProgressBar({ completed, total }) {
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Assignment Progress</Text>
        <Text style={styles.percent}>{progress}%</Text>
      </View>
      <View style={styles.bar}>
        <View style={[styles.fill, { width: `${progress}%` }]} />
      </View>
      <Text style={styles.sub}>{completed} of {total} completed</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  percent: { fontSize: 14, color: '#666' },
  bar: { height: 12, backgroundColor: '#e0e0e0', borderRadius: 6 },
  fill: { height: 12, backgroundColor: '#4CAF50', borderRadius: 6 },
  sub: { fontSize: 12, color: '#888', marginTop: 4 },
});