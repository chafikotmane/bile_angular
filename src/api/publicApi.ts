import AsyncStorage from "@react-native-async-storage/async-storage";

const API_BASE_URL = "http://10.0.2.2:5000/api"; // Pour Android emulator

// Typage générique pour handleResponse
async function handleResponse<T>(response: Response): Promise<T> {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || data.message || "Erreur API");
  }
  return data;
}

// Paramètres login/register minimal
type LoginParams = { email: string; password: string };
type RegisterParams = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  passwordConfirmation: string;
  role: string;
};

const publicApi = {
  login: async (params: LoginParams): Promise<any> => {
    const res = await fetch(`${API_BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    return handleResponse<any>(res);
  },

  register: async (params: RegisterParams): Promise<any> => {
    const res = await fetch(`${API_BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    return handleResponse<any>(res);
  },

  verifyToken: async (token: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE_URL}/verify-token`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  getCurrentUser: async (token: string): Promise<any> => {
    const res = await fetch(`${API_BASE_URL}/me`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    });
    return handleResponse<any>(res);
  },

  logout: async (): Promise<boolean> => {
    await AsyncStorage.removeItem("authToken");
    await AsyncStorage.removeItem("user");
    return true;
  },

  getProducts: async (): Promise<any[]> => {
    const res = await fetch(`${API_BASE_URL}/home`);
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Erreur lors de la récupération des produits");
    }
    return res.json();
  },

  getProductDetails: async (id: string): Promise<any> => {
    const res = await fetch(`${API_BASE_URL}/product-details/${id}`);
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Produit non trouvé");
    }
    return res.json();
  },
};

export default publicApi;
