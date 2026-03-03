import React, { useContext } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import HomeScreen from "../screens/shoop/HomeScreen";
import OrdersScreen from "../screens/shoop/OrdersScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";
import CartScreen from "../screens/shoop/CartScreen";
import CartContext from "../contexts/CartContext";

export type BottomTabParamList = {
  Accueil: undefined;
  Panier: undefined;
  Commandes: undefined;
  Profil: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

export default function MainTabs() {
  const { items } = useContext(CartContext)!;
  const cartCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#16a34a",
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ color, size }) => {
          let iconName: string = "";
          if (route.name === "Accueil") iconName = "home-outline";
          if (route.name === "Panier") iconName = "cart-outline";
          if (route.name === "Commandes") iconName = "receipt-outline";
          if (route.name === "Profil") iconName = "person-outline";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Accueil" component={HomeScreen} />
      <Tab.Screen
        name="Panier"
        component={CartScreen}
        options={{ tabBarBadge: cartCount > 0 ? cartCount : undefined }}
      />
      <Tab.Screen name="Commandes" component={OrdersScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
