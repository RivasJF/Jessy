import * as Clipboard from "expo-clipboard";

export const handleCopy = async (value: string) => {
  try {
    await Clipboard.setStringAsync(value);
  } catch (error) {
    console.error("Error al copiar al portapapeles:", error);
  }
};
