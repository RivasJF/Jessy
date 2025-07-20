import { Feather } from '@expo/vector-icons'

export type MockDataItem = {
  id: string
  title: string
  description: string
  iconName: React.ComponentProps<typeof Feather>['name']
}

export const mockData: MockDataItem[] = [
  {
    id: '1',
    title: 'Primer Gasto',
    description: 'Compra en el supermercado',
    iconName: 'shopping-cart',
  },
  {
    id: '2',
    title: 'Transporte',
    description: 'Viaje en autobús',
    iconName: 'truck',
  },
  {
    id: '3',
    title: 'Entretenimiento',
    description: 'Entradas para el cine',
    iconName: 'film',
  },
  {
    id: '4',
    title: 'Salud',
    description: 'Consulta médica',
    iconName: 'heart',
  },
  {
    id: '5',
    title: 'Educación',
    description: 'Libros para el curso',
    iconName: 'book-open',
  },
  {
    id: '6',
    title: 'Facturas',
    description: 'Pago de servicio de internet',
    iconName: 'file-text',
  },
  {
    id: '7',
    title: 'Regalos',
    description: 'Regalo de cumpleaños',
    iconName: 'gift',
  },
  {
    id: '8',
    title: 'Viajes',
    description: 'Boletos de avión',
    iconName: 'send',
  },
  {
    id: '9',
    title: 'Mascotas',
    description: 'Comida para el perro',
    iconName: 'github', // just an example icon
  },
]