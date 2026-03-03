import { useContext, useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import publicApi from "../../api/publicApi";
import CartContext from "../../contexts/CartContext";
import { RootStackScreenProps } from "../../types/navigation.types"; 

// Typage pour ce screen dans le stack
type Props = RootStackScreenProps<"ProductDetails">;

// Typage d'un produit
type Product = {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
};

export default function ProductDetailsPage({ route }: Props) {
  const { id } = route.params!;
  const [product, setProduct] = useState<Product | null>(null);
  const { addToCart } = useContext<any>(CartContext);

  useEffect(() => {
    publicApi
      .getProductDetails(id)
      .then(setProduct)
      .catch(console.error);
  }, [id]);

  if (!product)
    return (
      <Text style={{ textAlign: "center", marginTop: 50 }}>Chargement...</Text>
    );

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: `http://10.0.2.2:5000${product.image}` }}
        style={styles.image}
      />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.desc}>{product.description}</Text>
      <Text style={styles.price}>{product.price.toFixed(2)} DH</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => addToCart(product)}
      >
        <Text style={styles.buttonText}>Ajouter au panier</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  image: { width: "100%", height: 250, resizeMode: "contain" },
  name: { fontSize: 22, fontWeight: "bold", marginVertical: 10 },
  desc: { color: "#555", marginBottom: 10 },
  price: { fontSize: 20, color: "green", marginBottom: 20 },
  button: {
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
