import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

export type RootStackParamList = {
    MainTabs: undefined;

    ChooseAddress: undefined;
    Checkout: { addressIndex: number };
    Orders: undefined;
    OrderDetails: { id: string };
    ProductDetails: { id: string };
    Login: undefined;
    Register: undefined;
    ForgotPassword: undefined;
    ResetPassword: { token: string };

};

export type BottomTabParamList = {
    Accueil: undefined;
    Panier: undefined;
    Commandes: undefined;
    Profil: undefined;
};

export type RootStackScreenProps<
    T extends keyof RootStackParamList
> = NativeStackScreenProps<RootStackParamList, T>;

export type BottomTabScreenPropsType<
    T extends keyof BottomTabParamList
> = BottomTabScreenProps<BottomTabParamList, T>;
