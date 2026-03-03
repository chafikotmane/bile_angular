import React, { createContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type CartItem = {
  _id: string;
  name: string;
  price: number;
  qty: number;
};

type CartContextType = {
  items: CartItem[];
  total: number;
  loading: boolean;
  addToCart: (product: Omit<CartItem, "qty">) => void;
  removeFromCart: (id: string) => void;
  updateQty: (product: CartItem, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const savedCart = await AsyncStorage.getItem("cart_items");
        if (savedCart) setItems(JSON.parse(savedCart));
      } catch (err) {
        console.log("Erreur chargement panier:", err);
      } finally {
        setLoading(false);
      }
    };
    loadCart();
  }, []);

  useEffect(() => {
    if (!loading) AsyncStorage.setItem("cart_items", JSON.stringify(items));
  }, [items, loading]);

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const addToCart = (product: Omit<CartItem, "qty">) => {
    setItems((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (existing) {
        return prev.map((item) =>
          item._id === product._id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((item) => item._id !== id));
  };

  const updateQty = (product: CartItem, quantity: number) => {
    if (quantity <= 0) return removeFromCart(product._id);
    setItems((prev) =>
      prev.map((item) => (item._id === product._id ? { ...item, qty: quantity } : item))
    );
  };

  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider
      value={{ items, total, loading, addToCart, removeFromCart, updateQty, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
