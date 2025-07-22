import { Feather } from '@expo/vector-icons';

// Estos tipos se basan en la estructura de datos que se puede crear desde `app/(pocket)/create.tsx`.
const fieldTypeKeys = ['pin', 'password', 'email', 'phone', 'url', 'note', 'code', 'custom'] as const;
type FieldType = typeof fieldTypeKeys[number];

export type AdditionalField = {
  type: FieldType;
  value: string;
};

export type MockDataItem = {
  id: string
  title: string
  username: string
  description: string
  iconName: React.ComponentProps<typeof Feather>['name']
  additionalFields: AdditionalField[]
}

export const mockData: MockDataItem[] = [
  {
    id: '1',
    title: 'Gmail',
    username: 'john.doe@gmail.com',
    description: 'Cuenta de correo personal',
    iconName: 'mail',
    additionalFields: [
      { type: 'password', value: 'gmailP@ssw0rd!' },
      { type: 'phone', value: '+1 555-000-1111' },
    ],
  },
  {
    id: '2',
    title: 'Facebook',
    username: 'john.doe',
    description: 'Cuenta de red social',
    iconName: 'facebook',
    additionalFields: [
      { type: 'password', value: 'faceb00k$ecret' },
      { type: 'email', value: 'john.doe@gmail.com' },
    ],
  },
  {
    id: '3',
    title: 'GitHub',
    username: 'johndoe',
    description: 'Cuenta para repositorios de código',
    iconName: 'github',
    additionalFields: [
      { type: 'password', value: 'g1thub-is-awesom3' },
      { type: 'email', value: 'johndoe.dev@example.com' },
      { type: 'code', value: 'ghp_xxxxxxxxxxxxxxxxxxxxxxxx' }, // Ejemplo de token
    ],
  },
  {
    id: '4',
    title: 'Banco Principal',
    username: 'johndoe-bank',
    description: 'Cuenta de ahorros',
    iconName: 'dollar-sign',
    additionalFields: [
      { type: 'password', value: 'my-b@nk-p@ss' },
      { type: 'pin', value: '4321' },
      { type: 'custom', value: 'Número de cliente: 123-456-789' },
    ],
  },
  {
    id: '5',
    title: 'Sitio Web Personal',
    username: 'admin',
    description: 'Credenciales del CMS',
    iconName: 'globe',
    additionalFields: [
      { type: 'password', value: 'w3bsit3-adm1n-p@ss' },
      { type: 'url', value: 'https://johndoe.com/admin' },
    ],
  },
  {
    id: '6',
    title: 'Twitter / X',
    username: '@johndoe',
    description: 'Cuenta de microblogging',
    iconName: 'twitter',
    additionalFields: [{ type: 'password', value: 'tw1tt3r-rulz' }],
  },
  {
    id: '7',
    title: 'Instagram',
    username: 'john.doe.pics',
    description: 'Cuenta para compartir fotos',
    iconName: 'instagram',
    additionalFields: [
      { type: 'password', value: 'InstaP@ssw0rd' },
      { type: 'url', value: 'https://instagram.com/john.doe.pics' },
    ],
  },
  {
    id: '8',
    title: 'LinkedIn',
    username: 'johndoe-professional',
    description: 'Perfil profesional',
    iconName: 'linkedin',
    additionalFields: [
      { type: 'password', value: 'L1nk3dIn-s3cr3t' },
      { type: 'email', value: 'john.doe.work@example.com' },
    ],
  },
  {
    id: '9',
    title: 'Netflix',
    username: 'john.doe@email.com',
    description: 'Cuenta de streaming',
    iconName: 'tv',
    additionalFields: [
      { type: 'password', value: 'n3tfl1x-and-ch1ll' },
      { type: 'note', value: 'Plan Premium 4K' },
    ],
  },
]