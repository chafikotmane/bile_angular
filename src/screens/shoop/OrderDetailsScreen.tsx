import { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import clientApi from "../../api/clientApi";
import { RootStackScreenProps } from "../../types/navigation.types";

type Props = RootStackScreenProps<"OrderDetails">;

type OrderItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

type OrderDetailsType = {
  _id: string;
  createdAt: string;
  totalPrice: number;
  items: OrderItem[];
  address: {
    street: string;
    city: string;
    zip: string;
    country: string;
  };
};

export default function OrderDetailsScreen({ route }: Props) {
  const { id } = route.params;
  const [order, setOrder] = useState<OrderDetailsType | null>(null);

  useEffect(() => {
    clientApi.getOrderDetails(id)
      .then(setOrder)
      .catch(console.error);
  }, [id]);

  if (!order) {
    return (
      <View style={styles.center}>
        <Text>Chargement de la commande...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Commande {order._id.slice(-6)}
      </Text>

      <Text>
        Date : {new Date(order.createdAt).toLocaleDateString()}
      </Text>

      <Text style={styles.subtitle}>Adresse de livraison :</Text>
      <Text>{order.address.street}, {order.address.city}</Text>
      <Text>{order.address.zip}, {order.address.country}</Text>

      <Text style={styles.subtitle}>Articles :</Text>

      <FlatList
        data={order.items}
        keyExtractor={(item) => item.productId}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.name} x {item.quantity}</Text>
            <Text>
              {(item.price * item.quantity).toFixed(2)} DH
            </Text>
          </View>
        )}
      />

      <Text style={styles.total}>
        Total : {order.totalPrice.toFixed(2)} DH
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontWeight: "bold", marginTop: 15, marginBottom: 5 },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  total: { fontSize: 18, fontWeight: "bold", marginTop: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
