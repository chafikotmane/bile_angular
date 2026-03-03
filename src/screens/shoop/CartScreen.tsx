import React, { useContext } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import CartContext, { CartItem } from "../../contexts/CartContext";
import { RootStackParamList } from "../../types/navigation.types"; 

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function CartScreen() {
  const { items, removeFromCart, total } = useContext(CartContext)!;
  const navigation = useNavigation<NavigationProp>();

  if (items.length === 0) {
    return (
      <View style={styles.center}>
        <Text>Votre panier est vide</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item: CartItem) => item._id}
        renderItem={({ item }: { item: CartItem }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>Quantité: {item.qty}</Text>
            <Text>{(item.price * item.qty).toFixed(2)} DH</Text>
            <TouchableOpacity onPress={() => removeFromCart(item._id)}>
              <Text style={styles.remove}>Supprimer</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={styles.total}>Total: {total.toFixed(2)} DH</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("ChooseAddress")}
      >
        <Text style={styles.buttonText}>Choisir l'adresse</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  item: { marginBottom: 15, borderBottomWidth: 1, paddingBottom: 10 },
  name: { fontWeight: "bold" },
  remove: { color: "red", marginTop: 5 },
  total: { fontSize: 18, fontWeight: "bold", marginVertical: 15 },
  button: {
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
