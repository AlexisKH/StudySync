import globalStyles from "../styles/globalStyles";
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Timer from "../components/Timer";

export default function TimerScreen() {
  return (
    <View style={globalStyles.container}>
      <Timer />
    </View>
  );
}
