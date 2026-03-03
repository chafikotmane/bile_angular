import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { BottomTabScreenPropsType } from "../../types/navigation.types";

type Props = BottomTabScreenPropsType<"Profil">;

export default function ProfileScreen({}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mon Profil</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  button: {
    backgroundColor: "red",
    padding: 12,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
