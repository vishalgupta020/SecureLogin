import React from "react";
import { View, Text, Button } from "react-native";
import authStorage from "../storage/authStorage";
import styles from "../styles/globalStyles";

interface HomeScreenProps {
  setUserToken: (token: string | null) => void;
}

export default function HomeScreen({ setUserToken }: HomeScreenProps) {
  const handleLogout = async () => {
    await authStorage.removeToken();
    setUserToken(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}
