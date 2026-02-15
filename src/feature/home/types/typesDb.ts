import { Feather } from "@expo/vector-icons";

type CuentaFromDB = {
  id: string;
  title: string;
  username: string;
  description: string;
  iconName: string;
};

type CuentaItem = {
  id: string;
  title: string;
  username: string;
  description: string;
  iconName: React.ComponentProps<typeof Feather>["name"];
};

export type { CuentaFromDB, CuentaItem };

