import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import globalStyles from '../styles/globalStyles';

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
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>
          Study Timer
      </Text>

      <View style={styles.timerContainer}>

          <Text style={styles.timerText}>
              {format(seconds)}
          </Text>

          <Text style={styles.timerStatus}>
              {running
                  ? 'Study session in progress'
                  : 'Ready to study?'
              }
          </Text>
      </View>

      <View
        style={{
            flexDirection: 'row',
            gap: 10,
            width: '100%',
            marginTop: 15
        }}
    >
        <TouchableOpacity
            style={[
                globalStyles.button,
                styles.timerButton,
                {
                    flex: 1,
                    marginTop: 0,
                    backgroundColor: running
                        ? '#e74c3c'
                        : '#4CAF50'
                }
            ]}
            onPress={() => setRunning(!running)}
        >
            <Text style={globalStyles.buttonText}>
                {running ? 'Pause ' : 'Start '}
                  <Ionicons
                      name={
                          running
                              ? 'pause-circle-outline'
                              : 'play-outline'
                      }
                      size={18}
                      color="#FFFFFF"
                  />
            </Text>
        </TouchableOpacity>


        <TouchableOpacity
            style={[
                globalStyles.button,
                styles.timerButton,
                {
                    flex: 1,
                    marginTop: 0,
                    backgroundColor: '#888'
                }
            ]}
            onPress={() => {
                setSeconds(1500);
                setRunning(false);
            }}
        >
            <Text style={globalStyles.buttonText}>
                Reset{' '}

                <Ionicons
                    name="refresh-outline"
                    size={18}
                    color="#FFFFFF"
                />
            </Text>
        </TouchableOpacity>
    </View>               
    </View>
  );
}

const styles = StyleSheet.create({
    timerContainer: {
        alignItems: 'center',
        marginTop: 15
    },

    timerText: {
        fontSize: 64,
        fontWeight: 'bold',
        color: '#333',
        marginVertical: 30
    },

    timerStatus: {
        fontSize: 16,
        color: '#666',
        marginTop: 10
    },
});