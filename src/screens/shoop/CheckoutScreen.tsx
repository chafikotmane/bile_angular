import React, { useContext } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import CartContext, { CartItem } from "../../contexts/CartContext";
import clientApi from "../../api/clientApi";
import Toast from "react-native-toast-message";
import { RootStackScreenProps } from "../../types/navigation.types";

type Props = RootStackScreenProps<"Checkout">;

export default function CheckoutScreen({ route, navigation }: Props) {
  const { addressIndex } = route.params;
  const { items, total, clearCart } = useContext<any>(CartContext);

  const handleOrder = async () => {
    try {
      await clientApi.createOrder({
        addressIndex,
        items: items.map((item: CartItem) => ({
          productId: item._id,
          quantity: item.qty,
        })),
      });

      Toast.show({
        type: "success",
        text1: "Succès",
        text2: "La commande a été enregistrée avec succès",
      });

      clearCart();

      // Reset navigation to MainTabs
      navigation.reset({
        index: 0,
        routes: [{ name: "MainTabs" }],
      });
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: "Erreur",
        text2: err.message || "Erreur lors de la commande",
      });
    }
  };

  if (!items || items.length === 0) {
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
            <Text>
              {item.name} x {item.qty}
            </Text>
            <Text>{(item.price * item.qty).toFixed(2)} DH</Text>
          </View>
        )}
      />

      <Text style={styles.total}>Total: {total.toFixed(2)} DH</Text>

      <TouchableOpacity style={styles.button} onPress={handleOrder}>
        <Text style={styles.buttonText}>Passer la commande</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  item: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  total: { fontSize: 18, fontWeight: "bold", marginVertical: 20 },
  button: {
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
