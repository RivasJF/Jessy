import { Feather } from "@expo/vector-icons";

export type CuentaFromDB = {
  id: string;
  title: string;
  username: string;
  description: string;
  iconName: string;
};

export type CuentaItem = {
  id: string;
  title: string;
  username: string;
  description: string;
  iconName: React.ComponentProps<typeof Feather>["name"];
};

export type CampoAdicional = {
  id: string;
  cuenta_id: string;
  type: string;
  value: string;
};
