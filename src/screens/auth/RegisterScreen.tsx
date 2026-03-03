import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import publicApi from "../../api/publicApi";
import { RootStackScreenProps } from "../../types/navigation.types";

type Props = RootStackScreenProps<"Register">;

type RegisterForm = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  passwordConfirmation: string;
};

export default function RegisterScreen({ navigation }: Props) {
  const [form, setForm] = useState<RegisterForm>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    passwordConfirmation: "",
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (key: keyof RegisterForm, value: string) => {
    setForm({ ...form, [key]: value });
  };

  async function handleSubmit(): Promise<void> {
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      await publicApi.register({ ...form, role: "client" });
      setSuccess("Compte créé ! Vérifiez votre email.");

      setForm({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        passwordConfirmation: "",
      });
    } catch (err: any) {
      setError(err?.message || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Créer un compte</Text>

      {error && <Text style={styles.error}>{error}</Text>}
      {success && <Text style={styles.success}>{success}</Text>}

      {(
        ["firstName", "lastName", "email", "password", "passwordConfirmation"] as Array<
          keyof RegisterForm
        >
      ).map((field) => (
        <TextInput
          key={field}
          placeholder={field}
          secureTextEntry={field.toLowerCase().includes("password")}
          style={styles.input}
          value={form[field]}
          onChangeText={(v) => handleChange(field, v)}
        />
      ))}

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Créer un compte</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>Retour à la connexion</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: {
    fontSize: 24,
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
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  error: { color: "red", textAlign: "center", marginBottom: 10 },
  success: { color: "green", textAlign: "center", marginBottom: 10 },
  link: { color: "#2563eb", textAlign: "center", marginTop: 15 },
});
