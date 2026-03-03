import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import clientApi from "../../api/clientApi";
import { RootStackParamList } from "../../types/navigation.types"; 

type Props = NativeStackScreenProps<RootStackParamList, "ChooseAddress">;

type Address = {
  street?: string;
  city?: string;
  zip?: string;
  country?: string;
};

export default function ChooseAddressScreen({ navigation }: Props) {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [newAddress, setNewAddress] = useState<Address>({
    street: "",
    city: "",
    zip: "",
    country: "",
  });

  useEffect(() => {
    clientApi
      .getAddresses()
      .then(setAddresses)
      .catch(console.error);
  }, []);

  const handleAddAddress = async () => {
    try {
      const added = await clientApi.addAddress(newAddress);
      setAddresses([...addresses, added]);
      setNewAddress({ street: "", city: "", zip: "", country: "" });
    } catch (err) {
      console.error(err);
    }
  };

  const handleProceed = () => {
    if (selectedIndex === null) return;
    navigation.navigate("Checkout", { addressIndex: selectedIndex });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vos adresses</Text>

      <FlatList
        data={addresses}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => setSelectedIndex(index)}
            style={[styles.address, selectedIndex === index && styles.selected]}
          >
            <Text>
              {item.street}, {item.city}, {item.zip}, {item.country}
            </Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.subtitle}>Ajouter une adresse</Text>

      <TextInput
        placeholder="Rue"
        style={styles.input}
        value={newAddress.street}
        onChangeText={(text) => setNewAddress({ ...newAddress, street: text })}
      />
      <TextInput
        placeholder="Ville"
        style={styles.input}
        value={newAddress.city}
        onChangeText={(text) => setNewAddress({ ...newAddress, city: text })}
      />
      <TextInput
        placeholder="Code postal"
        style={styles.input}
        value={newAddress.zip}
        onChangeText={(text) => setNewAddress({ ...newAddress, zip: text })}
      />
      <TextInput
        placeholder="Pays"
        style={styles.input}
        value={newAddress.country}
        onChangeText={(text) => setNewAddress({ ...newAddress, country: text })}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddAddress}>
        <Text style={styles.buttonText}>Ajouter</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleProceed}>
        <Text style={styles.buttonText}>Procéder au paiement</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  subtitle: { marginTop: 20, fontWeight: "bold" },
  address: {
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 8,
  },
  selected: { backgroundColor: "#d1fae5" },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },
  button: {
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
