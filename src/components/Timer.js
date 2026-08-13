import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
  StyleSheet,
  AppState,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";

import globalStyles from "../styles/globalStyles";

const DEFAULT_MINUTES = 25;

const TIMER_STORAGE_KEY = "studyTimer";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function Timer() {
  const [minutes, setMinutes] = useState(DEFAULT_MINUTES);

  const [seconds, setSeconds] = useState(DEFAULT_MINUTES * 60);

  const [running, setRunning] = useState(false);

  const [customMinutes, setCustomMinutes] = useState(
    DEFAULT_MINUTES.toString(),
  );

  /*
   * Load saved timer when the component starts.
   */

  useEffect(() => {
    loadTimer();

    setupNotifications();
  }, []);

  /*
   * Update the timer every second while running.
   */

  useEffect(() => {
    if (!running) {
      return;
    }

    const interval = setInterval(() => {
      updateRemainingTime();
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  /*
   * Check the timer when the app comes
   * back into the foreground.
   */

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (nextState) => {
      if (nextState === "active") {
        loadTimer();
      }
    });

    return () => subscription.remove();
  }, []);

  /*
   * Notification permission.
   */

  async function setupNotifications() {
    try {
      const { status } = await Notifications.getPermissionsAsync();

      if (status !== "granted") {
        await Notifications.requestPermissionsAsync();
      }
    } catch (error) {
      console.log("Notification permission error:", error);
    }
  }

  /*
   * Cancel all scheduled notifications.
   *
   * This prevents multiple timer notifications
   * from building up during testing.
   */

  async function cancelTimerNotification() {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.log("Notification cancellation error:", error);
    }
  }

  /*
   * Load timer from AsyncStorage.
   */

  async function loadTimer() {
    try {
      const savedTimer = await AsyncStorage.getItem(TIMER_STORAGE_KEY);

      if (!savedTimer) {
        return;
      }

      const timer = JSON.parse(savedTimer);

      setMinutes(timer.minutes || DEFAULT_MINUTES);

      setCustomMinutes((timer.minutes || DEFAULT_MINUTES).toString());

      /*
       * Timer is currently running.
       */

      if (timer.running && timer.endTime) {
        const remaining = Math.max(
          0,
          Math.ceil((timer.endTime - Date.now()) / 1000),
        );

        if (remaining > 0) {
          setSeconds(remaining);

          setRunning(true);
        } else {
          /*
           * Timer finished while the
           * user was away.
           */

          setSeconds(0);

          setRunning(false);

          await AsyncStorage.removeItem(TIMER_STORAGE_KEY);
        }
      } else {
        /*
         * Timer is paused.
         */

        const savedSeconds =
          typeof timer.seconds === "number"
            ? timer.seconds
            : (timer.minutes || DEFAULT_MINUTES) * 60;

        setSeconds(savedSeconds);

        setRunning(false);
      }
    } catch (error) {
      console.log("Error loading timer:", error);
    }
  }

  /*
   * Calculate the remaining time using
   * the actual end timestamp.
   */

  async function updateRemainingTime() {
    try {
      const savedTimer = await AsyncStorage.getItem(TIMER_STORAGE_KEY);

      if (!savedTimer) {
        return;
      }

      const timer = JSON.parse(savedTimer);

      if (!timer.running || !timer.endTime) {
        return;
      }

      const remaining = Math.max(
        0,
        Math.ceil((timer.endTime - Date.now()) / 1000),
      );

      if (remaining > 0) {
        setSeconds(remaining);
      } else {
        /*
         * Timer has finished.
         *
         * We DO NOT create a notification here.
         *
         * The notification was already scheduled
         * when the timer started.
         */

        setSeconds(0);

        setRunning(false);

        await AsyncStorage.removeItem(TIMER_STORAGE_KEY);
      }
    } catch (error) {
      console.log("Error updating timer:", error);
    }
  }

  /*
   * Start / Pause timer.
   */

  async function handleStartPause() {
    try {
      /*
       * PAUSE
       */

      if (running) {
        const savedTimer = await AsyncStorage.getItem(TIMER_STORAGE_KEY);

        let remaining = seconds;

        if (savedTimer) {
          const timer = JSON.parse(savedTimer);

          if (timer.endTime) {
            remaining = Math.max(
              0,
              Math.ceil((timer.endTime - Date.now()) / 1000),
            );
          }
        }

        setSeconds(remaining);

        setRunning(false);

        /*
         * Cancel the notification that
         * belonged to the running session.
         */

        await cancelTimerNotification();

        /*
         * Save paused timer.
         */

        await AsyncStorage.setItem(
          TIMER_STORAGE_KEY,
          JSON.stringify({
            running: false,
            minutes,
            seconds: remaining,
          }),
        );

        return;
      }

      let startSeconds = seconds;

      if (startSeconds <= 0) {
        startSeconds = minutes * 60;

        setSeconds(startSeconds);
      }

      const endTime = Date.now() + startSeconds * 1000;

      await cancelTimerNotification();

      await AsyncStorage.setItem(
        TIMER_STORAGE_KEY,
        JSON.stringify({
          running: true,
          minutes,
          endTime,
        }),
      );

      setRunning(true);

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Study Session Complete! 🎉",
          body: `Great job! Your ${minutes}-minute study session is finished.`,
          sound: true,
        },

        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: new Date(endTime),
        },
      });
    } catch (error) {
      console.log("Timer start/pause error:", error);
    }
  }

  async function handleReset() {
    try {
      setRunning(false);
      setSeconds(minutes * 60);

      await AsyncStorage.removeItem(TIMER_STORAGE_KEY);

      await cancelTimerNotification();
    } catch (error) {
      console.log("Timer reset error:", error);
    }
  }

  async function handleSetTime() {
    if (running) {
      return;
    }

    const newMinutes = parseInt(customMinutes, 10);

    if (isNaN(newMinutes) || newMinutes < 1 || newMinutes > 120) {
      Alert.alert(
        "Invalid Time",
        "Please enter a time between 1 and 120 minutes.",
      );

      return;
    }

    setMinutes(newMinutes);
    setSeconds(newMinutes * 60);

    await AsyncStorage.setItem(
      TIMER_STORAGE_KEY,
      JSON.stringify({
        running: false,
        minutes: newMinutes,
        seconds: newMinutes * 60,
      }),
    );
  }

  const format = (s) => {
    const m = Math.floor(s / 60)
      .toString()
      .padStart(2, "0");

    const sec = (s % 60).toString().padStart(2, "0");

    return `${m}:${sec}`;
  };

  return (
    <View style={globalStyles.container}>
      <Text
        style={[
          globalStyles.subtitle,
          {
            textAlign: "center",
          },
        ]}
      >
        The Pomodoro Technique helps you stay focused by studying for a set
        period of time, traditionally 25 minutes, followed by a short break.
        Alternatively, you can set your own time.
      </Text>

      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>{format(seconds)}</Text>

        <Text style={globalStyles.status}>
          {running
            ? "Study session in progress"
            : seconds === 0
              ? "Session complete!"
              : "Ready to study?"}
        </Text>
      </View>

      {!running && (
        <View style={styles.timeSettingContainer}>
          <View style={styles.timeSettingRow}>
            <TextInput
              style={styles.timeInput}
              value={customMinutes}
              onChangeText={setCustomMinutes}
              keyboardType="numeric"
              maxLength={3}
              placeholder="25"
            />

            <TouchableOpacity
              style={[globalStyles.button, { flex: 0.6, marginTop: 0 }]}
              onPress={handleSetTime}
            >
              <Text style={globalStyles.buttonText}>Set Time</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[
            globalStyles.button,
            styles.timerButton,
            {
              flex: 1,
              marginTop: 0,
              backgroundColor: running ? "#e74c3c" : "#4CAF50",
            },
          ]}
          onPress={handleStartPause}
        >
          <Text style={globalStyles.buttonText}>
            {running ? "Pause " : "Start "}

            <Ionicons
              name={running ? "pause-circle-outline" : "play-outline"}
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
              backgroundColor: "#888",
            },
          ]}
          onPress={handleReset}
        >
          <Text style={globalStyles.buttonText}>
            Reset <Ionicons name="refresh-outline" size={18} color="#FFFFFF" />
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pomodoroText: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    lineHeight: 22,
    marginTop: 10,
    marginHorizontal: 10,
  },

  timerContainer: {
    alignItems: "center",
    marginTop: 15,
  },

  timerText: {
    fontSize: 64,
    fontWeight: "bold",
    color: "#333",
    marginVertical: 30,
  },

  timerStatus: {
    fontSize: 16,
    color: "#666",
    marginTop: 10,
  },

  timeSettingContainer: {
    width: "100%",
    marginTop: 20,
    alignItems: "center",
  },

  timeLabel: {
    fontSize: 15,
    color: "#666",
    marginBottom: 8,
  },

  timeSettingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    width: "100%",
  },

  timeInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    textAlign: "center",
    backgroundColor: "#FFFFFF",
  },

  setTimeButton: {
    flex: 1,
    marginTop: 0,
  },

  buttonRow: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
    marginTop: 15,
  },

  timerButton: {
    paddingVertical: 12,
  },
});
