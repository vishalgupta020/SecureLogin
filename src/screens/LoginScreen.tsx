import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import authApi from "../api/authApi";
import authStorage from "../storage/authStorage";
import styles from "../styles/globalStyles";

interface LoginScreenProps {
  setUserToken: (token: string | null) => void;
}

export default function LoginScreen({ setUserToken }: LoginScreenProps) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleLogin = async () => {
    setError("");
    const token = await authApi.login(email, password);
    if (token) {
      await authStorage.storeToken(token);
      setUserToken(token);
    } else {
      setError("Login failed. Try again.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      {error ? <Text style={{ color: "red" }}>{error}</Text> : null}
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
