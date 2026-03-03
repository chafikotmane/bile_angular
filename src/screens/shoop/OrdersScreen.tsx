import { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import clientApi from "../../api/clientApi";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { BottomTabScreenPropsType } from "../../types/navigation.types"; 

type Props = BottomTabScreenPropsType<'Commandes'>;


type Order = {
  _id: string;
  createdAt: string;
  totalPrice: number;
};

export default function OrdersScreen({ navigation }: Props) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    clientApi.getMyOrders()
      .then(setOrders)
      .catch(console.error);
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.order}
          // onPress={() => navigation.navigate("OrderDetails", { id: item._id })}
          >
            <Text>Commande {item._id.slice(-6)}</Text>
            <Text>{new Date(item.createdAt).toLocaleDateString()}</Text>
            <Text>{item.totalPrice.toFixed(2)} DH</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  order: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },
});
