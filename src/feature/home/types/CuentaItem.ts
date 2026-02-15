import { Feather } from "@expo/vector-icons";

export type CuentaItem = {
  id: string;
  title: string;
  username: string;
  description: string;
  iconName: React.ComponentProps<typeof Feather>["name"];
};
