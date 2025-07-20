import { Feather } from '@expo/vector-icons'

export type MockDataItem = {
  id: string
  title: string
  username: string
  description: string
  iconName: React.ComponentProps<typeof Feather>['name']
}

export const mockData: MockDataItem[] = [
  {
    id: '1',
    title: 'Gmail',
    username: 'john.doe@gmail.com',
    description: 'Cuenta de correo personal',
    iconName: 'mail',
  },
  {
    id: '2',
    title: 'Facebook',
    username: 'john.doe',
    description: 'Cuenta de red social',
    iconName: 'facebook',
  },
  {
    id: '3',
    title: 'GitHub',
    username: 'johndoe',
    description: 'Cuenta para repositorios de código',
    iconName: 'github',
  },
  {
    id: '4',
    title: 'Banco Principal',
    username: 'johndoe-bank',
    description: 'Cuenta de ahorros',
    iconName: 'dollar-sign',
  },
  {
    id: '5',
    title: 'Sitio Web Personal',
    username: 'admin',
    description: 'Credenciales del CMS',
    iconName: 'globe',
  },
  {
    id: '6',
    title: 'Twitter / X',
    username: '@johndoe',
    description: 'Cuenta de microblogging',
    iconName: 'twitter',
  },
  {
    id: '7',
    title: 'Instagram',
    username: 'john.doe.pics',
    description: 'Cuenta para compartir fotos',
    iconName: 'instagram',
  },
  {
    id: '8',
    title: 'LinkedIn',
    username: 'johndoe-professional',
    description: 'Perfil profesional',
    iconName: 'linkedin',
  },
  {
    id: '9',
    title: 'Netflix',
    username: 'john.doe@email.com',
    description: 'Cuenta de streaming',
    iconName: 'tv',
  },
]