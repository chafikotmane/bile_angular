import AsyncStorage from "@react-native-async-storage/async-storage";
import { CartItem } from "../contexts/CartContext";

const API_BASE_URL = "http://10.0.2.2:5000/api/client"; // adapter si besoin

// Typage minimal d'une adresse
export type Address = {
  street?: string;
  city?: string;
  zip?: string;
  country?: string;
  [key: string]: any;
};

async function getAuthHeaders(): Promise<Record<string, string>> {
  const token = await AsyncStorage.getItem("authToken");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || data.message || "Erreur API");
  }

  return data;
}

const clientApi = {
  getAddresses: async (): Promise<Address[]> => {
    const headers = await getAuthHeaders();

    const res = await fetch(`${API_BASE_URL}/addresses`, {
      method: "GET",
      headers,
    });

    return handleResponse<Address[]>(res);
  },

  addAddress: async (address: Address): Promise<Address> => {
    const headers = await getAuthHeaders();

    const res = await fetch(`${API_BASE_URL}/addresses`, {
      method: "POST",
      headers,
      body: JSON.stringify(address),
    });

    return handleResponse<Address>(res);
  },

  createOrder: async ({
    addressIndex,
    items,
  }: {
    addressIndex: number;
    items: CartItem[];
  }): Promise<any> => {
    const headers = await getAuthHeaders();

    const res = await fetch(`${API_BASE_URL}/orders`, {
      method: "POST",
      headers,
      body: JSON.stringify({ addressIndex, items }),
    });

    return handleResponse<any>(res);
  },

  getMyOrders: async (): Promise<any[]> => {
    const headers = await getAuthHeaders();

    const res = await fetch(`${API_BASE_URL}/orders/me`, {
      method: "GET",
      headers,
    });

    return handleResponse<any[]>(res);
  },

  getOrderDetails: async (id: string): Promise<any> => {
    const headers = await getAuthHeaders();

    const res = await fetch(`${API_BASE_URL}/orders/me/${id}`, {
      method: "GET",
      headers,
    });

    return handleResponse<any>(res);
  },
};

export default clientApi;
