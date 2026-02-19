# Jessy

Jessy es una aplicación móvil segura y fácil de usar para administrar sus cuentas personales e información confidencial. Proporciona un lugar seguro para almacenar sus credenciales, notas y otros datos con la tranquilidad de que su información está encriptada y almacenada localmente en su dispositivo.

## Características

- **Almacenamiento Local Seguro:** Todos sus datos se almacenan localmente en su dispositivo en una base de datos SQLite.
- **Cifrado:** La información sensible se cifra para garantizar que sus datos permanezcan privados.
- **Autenticación Local:** Protege el acceso a su información con un mecanismo de autenticación local.
- **Gestión de Cuentas:** Cree, lea, actualice y elimine fácilmente sus cuentas.
- **Campos Personalizados Adicionales:** Agregue campos personalizados a sus cuentas para almacenar cualquier información adicional que necesite.
- **Interfaz Fácil de Usar:** Una interfaz limpia e intuitiva para una experiencia de usuario fluida.

## Tecnologías Utilizadas

- **Framework:** [Expo](https://expo.dev/) (React Native)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
- **Base de Datos:** [SQLite](https://www.sqlite.org/index.html) con [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- **Navegación:** [React Navigation](https://reactnavigation.org/)
- **Linting:** [ESLint](https://eslint.org/)

## Empezando

Para obtener una copia local y ponerla en marcha, siga estos sencillos pasos.

### Prerrequisitos

- Node.js
- npm
- Expo CLI

  ```sh
  npm install --global expo-cli
  ```

### Instalación

1. Clone el repositorio
   ```sh
   git clone https://github.com/your_username/MyAppMobile.git
   ```
2. Instale los paquetes NPM
   ```sh
   npm install
   ```

### Ejecutando la Aplicación

1. Inicie el servidor Metro
   ```sh
   npx expo start
   ```
2. Siga las instrucciones en la terminal para abrir la aplicación en un emulador o en su dispositivo físico.

## Estructura del Proyecto

El código fuente principal se encuentra en el directorio `src`, que está organizado de la siguiente manera:

```
src
├── feature
│   ├── auth
│   │   └── screens (Login, Register)
│   └── home
│       ├── components
│       ├── hooks
│       ├── screens (Home, Create, Info)
│       ├── types
│       └── util
├── navigation
│   └── (AppStack, AuthStack, RootNavigator)
├── services
│   ├── hooks
│   ├── repositories
│   └── types
└── shared
    ├── components
    ├── types
    └── util (cifrado, hashing, etc.)
```
