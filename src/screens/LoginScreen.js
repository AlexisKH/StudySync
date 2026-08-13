import React, { useState, useEffect, useRef } from "react";
import { View, Text, Image, StyleSheet, Animated } from "react-native";
import { useSignIn, useAuth } from "@clerk/expo";

import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import globalStyles from "../styles/globalStyles";
import { Colors } from "../styles/colors";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen({ navigation }) {
  const { signIn, errors, fetchStatus } = useSignIn();
  const { isSignedIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formErrors, setFormErrors] = useState({});

  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.7)).current;

  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslateY = useRef(new Animated.Value(20)).current;

  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleTranslateY = useRef(new Animated.Value(20)).current;

  const formOpacity = useRef(new Animated.Value(0)).current;
  const formTranslateY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 6,
          tension: 50,
          useNativeDriver: true,
        }),
      ]),

      Animated.stagger(120, [
        Animated.parallel([
          Animated.timing(titleOpacity, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(titleTranslateY, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),

        Animated.parallel([
          Animated.timing(subtitleOpacity, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(subtitleTranslateY, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),
      ]),

      Animated.parallel([
        Animated.timing(formOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(formTranslateY, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  function validate() {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setFormErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleLogin() {
    if (isSignedIn) {
      navigation.replace("Dashboard");
      return;
    }

    if (!validate()) {
      return;
    }

    try {
      const result = await signIn.create({
        identifier: email.trim(),
      });

      console.log("CLERK CREATE RESULT:", result);

      await signIn.password({
        password: password,
      });

      console.log("CLERK PASSWORD RESULT:", signIn.status);

      if (signIn.status === "complete") {
        await signIn.finalize();

        navigation.replace("Dashboard");
      } else {
        console.log("SIGN IN NOT COMPLETE:", signIn.status);

        setFormErrors({
          password: "Additional verification is required.",
        });
      }
    } catch (error) {
      console.log("CLERK LOGIN ERROR:", error);

      setFormErrors({
        password: error?.message || "Invalid email or password.",
      });
    }
  }

  return (
    <View style={globalStyles.container}>
      <Animated.View
        style={{
          opacity: logoOpacity,
          transform: [{ scale: logoScale }],
        }}
      >
        <Image
          source={require("../../assets/StudySyncLogoTransparent.png")}
          style={styles.logo}
        />
      </Animated.View>

      <Animated.Text
        style={[
          styles.title,
          {
            opacity: titleOpacity,
            transform: [{ translateY: titleTranslateY }],
          },
        ]}
      >
        StudySync
      </Animated.Text>

      <Animated.Text
        style={[
          styles.subtitle,
          {
            opacity: subtitleOpacity,
            transform: [{ translateY: subtitleTranslateY }],
          },
        ]}
      >
        Plan. Focus. Succeed.
      </Animated.Text>

      <Animated.View
        style={{
          width: "100%",
          opacity: formOpacity,
          transform: [{ translateY: formTranslateY }],
        }}
      >
        <CustomInput
          placeholder="Email"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setFormErrors((previous) => ({
              ...previous,
              email: undefined,
            }));
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          error={formErrors.email || errors?.fields?.identifier?.message}
        />

        <CustomInput
          placeholder="Password"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setFormErrors((previous) => ({
              ...previous,
              password: undefined,
            }));
          }}
          secureTextEntry
          error={formErrors.password || errors?.fields?.password?.message}
        />

        <CustomButton
          title={fetchStatus === "fetching" ? "Logging In..." : "Login"}
          onPress={handleLogin}
        />

        <CustomButton
          title="Create Account"
          onPress={() => navigation.navigate("Register")}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: Colors.secondary,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: Colors.text,
    textAlign: "center",
    marginBottom: 30,
  },
});
