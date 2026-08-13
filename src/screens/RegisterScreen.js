import React, { useState } from "react";

import { View, Text, StyleSheet } from "react-native";

import { useSignUp } from "@clerk/expo";

import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

import globalStyles from "../styles/globalStyles";
import { Colors } from "../styles/colors";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen({ navigation }) {
  const { signUp, errors, fetchStatus } = useSignUp();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [formErrors, setFormErrors] = useState({});

  function validate() {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (confirmPassword !== password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setFormErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleRegister() {
    if (!validate()) {
      return;
    }

    try {
      const result = await signUp.password({
        emailAddress: email.trim(),
        password: password,
      });

      if (result.error) {
        setFormErrors({
          email: result.error.message,
        });

        return;
      }

      await signUp.update({
        firstName: name.trim(),
      });

      if (signUp.status === "complete") {
        await signUp.finalize();

        navigation.reset({
          index: 0,
          routes: [
            {
              name: "Dashboard",
            },
          ],
        });
      } else {
        setFormErrors({
          email: "Account could not be completed.",
        });
      }
    } catch (error) {
      console.log("Clerk registration error:", error);

      setFormErrors({
        email: "Unable to create account.",
      });
    }
  }

  return (
    <View style={globalStyles.container}>
      <Text style={styles.title}>Create Account</Text>

      <CustomInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        error={formErrors.name}
      />

      <CustomInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        error={formErrors.email || errors?.fields?.emailAddress?.message}
      />

      <CustomInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        error={formErrors.password || errors?.fields?.password?.message}
      />

      <CustomInput
        placeholder="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        error={formErrors.confirmPassword}
      />

      <CustomButton
        title={fetchStatus === "fetching" ? "Creating Account..." : "Register"}
        onPress={handleRegister}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.secondary,
    marginBottom: 20,
  },
});
