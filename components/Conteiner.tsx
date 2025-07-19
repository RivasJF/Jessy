import React, { ReactNode } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';

type Props = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export default function Container({ children, style }: Props) {
  return (
    <View
      style={[
        {
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        },
        style, // Estilo externo se aplica después (puede sobrescribir)
      ]}
    >
      {children}
    </View>
  );
}
