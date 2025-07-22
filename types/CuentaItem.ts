import { Feather } from '@expo/vector-icons';

export type AdditionalField = {
  type: string;
  value: string;
};

export type CuentaItem = {
  id: string;
  title: string;
  username: string;
  description: string;
  icon: string;
  iconName: React.ComponentProps<typeof Feather>['name'];
  additionalFields: AdditionalField[];
};
