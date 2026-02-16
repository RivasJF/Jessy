import { Feather } from "@expo/vector-icons";

// Estos tipos se basan en la estructura de datos que se puede crear desde `app/(pocket)/create.tsx`.
const fieldTypeKeys = [
  "pin",
  "password",
  "email",
  "phone",
  "url",
  "note",
  "code",
  "custom",
] as const;
type FieldType = (typeof fieldTypeKeys)[number];

export type AdditionalField = {
  type: FieldType;
  value: string;
};

export type MockDataItem = {
  id: string;
  title: string;
  username: string;
  description: string;
  iconName: React.ComponentProps<typeof Feather>["name"];
  additionalFields: AdditionalField[];
};

export const fieldTypeDetails: {
  [key: string]: {
    label: string;
    icon: React.ComponentProps<typeof Feather>["name"];
  };
} = {
  pin: { label: "PIN", icon: "lock" },
  password: { label: "Contraseña", icon: "key" },
  email: { label: "Email Secundario", icon: "mail" },
  phone: { label: "Teléfono", icon: "phone" },
  url: { label: "URL/Link", icon: "link" },
  note: { label: "Nota", icon: "edit-3" },
  code: { label: "Código", icon: "hash" },
  custom: { label: "Personalizado", icon: "plus" },
};

export const fieldTypesHash = ["pin", "password", "code"];
