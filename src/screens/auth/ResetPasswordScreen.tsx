import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { RootStackScreenProps } from "../../types/navigation.types";
type Props = RootStackScreenProps<"ResetPassword">;

export default function ResetPasswordScreen({
  route,
  navigation,
}: Props) {
  const { token } = route.params;

  const [password, setPassword] = useState<string>("");
  const [passwordConfirmation, setPasswordConfirmation] =
    useState<string>("");

  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(): Promise<void> {
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      // await publicApi.resetPassword(
      //   token,
      //   password,
      //   passwordConfirmation
      // );

      setMessage("Mot de passe réinitialisé !");

      setTimeout(() => {
        navigation.navigate("Login");
      }, 2000);
    } catch (err: any) {
      setError(err?.message || "Erreur lors de la réinitialisation");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nouveau mot de passe</Text>

      {error && <Text style={styles.error}>{error}</Text>}
      {message && <Text style={styles.success}>{message}</Text>}

      <TextInput
        placeholder="Mot de passe"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        placeholder="Confirmer"
        secureTextEntry
        style={styles.input}
        value={passwordConfirmation}
        onChangeText={setPasswordConfirmation}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Réinitialiser</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  error: { color: "red", textAlign: "center", marginBottom: 10 },
  success: { color: "green", textAlign: "center", marginBottom: 10 },
});
