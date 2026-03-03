import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./src/screens/auth/LoginScreen";
import RegisterScreen from "./src/screens/auth/RegisterScreen";
import ForgotPasswordScreen from "./src/screens/auth/ForgotPasswordScreen";

import ProductDetailsScreen from "./src/screens/shoop/ProductDetailsScreen";
import ChooseAddressScreen from "./src/screens/shoop/ChooseAddressScreen";
import CheckoutScreen from "./src/screens/shoop/CheckoutScreen";
import SplashScreen from "./src/screens/SplashScreen";
import MainTabs from "./src/navigation/MainTabs";
import AuthContext, { AuthProvider } from "./src/contexts/AuthContext";
import { CartProvider } from "./src/contexts/CartContext";
import Toast from "react-native-toast-message";
import { RootStackParamList } from "./src/types/navigation.types";

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator() {
  const { isAuthenticated, loading } = useContext<any>(AuthContext);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <Stack.Navigator>
      {isAuthenticated ? (
        <>
          <Stack.Screen
            name="MainTabs"
            component={MainTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ProductDetails"
            component={ProductDetailsScreen}
            options={{ title: "Détails Produit" }}
          />
          <Stack.Screen
            name="ChooseAddress"
            component={ChooseAddressScreen}
          />
          <Stack.Screen
            name="Checkout"
            component={CheckoutScreen}
          />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen
            name="ForgotPassword"
            component={ForgotPasswordScreen}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
        <Toast />
      </CartProvider>
    </AuthProvider>
  );
}
