import globalStyles from '../styles/globalStyles';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Timer from '../components/Timer';


export default function TimerScreen() {
  return (
    <View style={globalStyles.container}>
      <Text style={[globalStyles.subtitle, {textAlign: 'center'}]}>Stay focused! 25 minutes at a time.</Text>
      <Timer />
    </View>
  );
}
