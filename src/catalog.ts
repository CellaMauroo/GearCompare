export type Category = 'mouse' | 'teclado' | 'headset'
export type Connection = 'Com fio' | 'Sem fio'

export interface Product {
  id: string
  category: Category
  brand: 'Logitech G' | 'Razer'
  name: string
  connection: Connection
  summary: string
  specs: Record<string, string | null>
  source: string
}

const sources = {
  mouse: {
    'Logitech G': 'https://www.logitechg.com/pt-br/shop/c/gaming-mice',
    Razer: 'https://www.razer.com/gaming-mice',
  },
  teclado: {
    'Logitech G': 'https://www.logitechg.com/pt-br/shop/c/gaming-keyboards',
    Razer: 'https://www.razer.com/shop/keyboards/gaming-keyboards',
  },
  headset: {
    'Logitech G': 'https://www.logitechg.com/pt-br/shop/c/gaming-headsets-audio',
    Razer: 'https://www.razer.com/shop/audio/gaming-headsets',
  },
} as const

type Seed = [brand: Product['brand'], name: string, connection: Connection, specs: Record<string, string | null>]
const mouse: Seed[] = [
  ['Logitech G', 'PRO X SUPERLIGHT 2', 'Sem fio', { Formato: 'Sim�trico', Sensor: 'HERO 2', Peso: '60 g' }],
  ['Logitech G', 'G502 X LIGHTSPEED', 'Sem fio', { Formato: 'Ergon�mico', Sensor: 'HERO 25K', Peso: null }],
  ['Logitech G', 'G309 LIGHTSPEED', 'Sem fio', { Formato: 'Sim�trico', Sensor: 'HERO 25K', Peso: null }],
  ['Logitech G', 'G502 X', 'Com fio', { Formato: 'Ergon�mico', Sensor: 'HERO 25K', Peso: null }],
  ['Logitech G', 'G705', 'Sem fio', { Formato: 'Ergon�mico', Sensor: null, Peso: null }],
  ['Razer', 'DeathAdder V3 Pro', 'Sem fio', { Formato: 'Ergon�mico', Sensor: 'Focus Pro 30K', Peso: null }],
  ['Razer', 'Viper V3 Pro', 'Sem fio', { Formato: 'Sim�trico', Sensor: 'Focus Pro 35K Gen-2', Peso: null }],
  ['Razer', 'Basilisk V3 Pro', 'Sem fio', { Formato: 'Ergon�mico', Sensor: 'Focus Pro 30K', Peso: null }],
  ['Razer', 'Cobra Pro', 'Sem fio', { Formato: 'Sim�trico', Sensor: 'Focus Pro 30K', Peso: null }],
  ['Razer', 'DeathAdder V3', 'Com fio', { Formato: 'Ergon�mico', Sensor: 'Focus Pro 30K', Peso: null }],
]
const teclado: Seed[] = [
  ['Logitech G', 'G515 LIGHTSPEED TKL', 'Sem fio', { Tamanho: 'TKL', Switch: 'Mec�nico de baixo perfil', Ilumina��o: 'RGB' }],
  ['Logitech G', 'G915 X LIGHTSPEED TKL', 'Sem fio', { Tamanho: 'TKL', Switch: 'Mec�nico de baixo perfil', Ilumina��o: 'RGB' }],
  ['Logitech G', 'PRO X TKL', 'Sem fio', { Tamanho: 'TKL', Switch: 'Mec�nico', Ilumina��o: 'RGB' }],
  ['Logitech G', 'G413 SE', 'Com fio', { Tamanho: 'Completo', Switch: 'Mec�nico', Ilumina��o: null }],
  ['Logitech G', 'G713', 'Com fio', { Tamanho: 'TKL', Switch: 'Mec�nico', Ilumina��o: 'RGB' }],
  ['Razer', 'Huntsman V3 Pro Tenkeyless', 'Com fio', { Tamanho: 'TKL', Switch: '�ptico anal�gico', Ilumina��o: 'RGB' }],
  ['Razer', 'BlackWidow V4 Pro', 'Com fio', { Tamanho: 'Completo', Switch: 'Mec�nico', Ilumina��o: 'RGB' }],
  ['Razer', 'DeathStalker V2 Pro Tenkeyless', 'Sem fio', { Tamanho: 'TKL', Switch: '�ptico de baixo perfil', Ilumina��o: 'RGB' }],
  ['Razer', 'Ornata V3 Tenkeyless', 'Com fio', { Tamanho: 'TKL', Switch: 'Mecha-membrana', Ilumina��o: 'RGB' }],
  ['Razer', 'BlackWidow V4 Tenkeyless HyperSpeed', 'Sem fio', { Tamanho: 'TKL', Switch: 'Mec�nico', Ilumina��o: 'RGB' }],
]
const headset: Seed[] = [
  ['Logitech G', 'PRO X 2 LIGHTSPEED', 'Sem fio', { Microfone: 'Remov�vel', �udio: 'Surround', Peso: null }],
  ['Logitech G', 'G733 LIGHTSPEED', 'Sem fio', { Microfone: 'Remov�vel', �udio: 'Surround', Peso: null }],
  ['Logitech G', 'G535 LIGHTSPEED', 'Sem fio', { Microfone: 'Flip-to-mute', �udio: 'Est�reo', Peso: null }],
  ['Logitech G', 'G435 LIGHTSPEED', 'Sem fio', { Microfone: 'Integrado', �udio: 'Est�reo', Peso: null }],
  ['Logitech G', 'G335', 'Com fio', { Microfone: 'Flip-to-mute', �udio: 'Est�reo', Peso: null }],
  ['Razer', 'BlackShark V2 Pro', 'Sem fio', { Microfone: 'Remov�vel', �udio: 'Surround', Peso: null }],
  ['Razer', 'Kraken V4', 'Sem fio', { Microfone: 'Retr�til', �udio: 'Surround', Peso: null }],
  ['Razer', 'Barracuda X', 'Sem fio', { Microfone: 'Remov�vel', �udio: 'Surround', Peso: null }],
  ['Razer', 'Kraken V4 X', 'Com fio', { Microfone: 'Retr�til', �udio: 'Surround', Peso: null }],
  ['Razer', 'BlackShark V2 X', 'Com fio', { Microfone: 'Integrado', �udio: 'Surround', Peso: null }],
]

export const categories: { id: Category; label: string; plural: string; icon: string }[] = [
  { id: 'mouse', label: 'Mouse', plural: 'Mouses', icon: '?' },
  { id: 'teclado', label: 'Teclado', plural: 'Teclados', icon: '?' },
  { id: 'headset', label: 'Headset', plural: 'Headsets', icon: '?' },
]

export const products: Product[] = (Object.entries({ mouse, teclado, headset }) as [Category, Seed[]][])
  .flatMap(([category, seeds]) => seeds.map(([brand, name, connection, specs]) => ({
    id: `${category}-${brand}-${name}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''),
    category, brand, name, connection,
    summary: `${brand} � ${connection.toLowerCase()} � ${category}`,
    specs,
    source: sources[category][brand],
  })))

export const labels: Record<Category, string[]> = {
  mouse: ['Conex�o', 'Formato', 'Sensor', 'Peso'],
  teclado: ['Conex�o', 'Tamanho', 'Switch', 'Ilumina��o'],
  headset: ['Conex�o', 'Microfone', '�udio', 'Peso'],
}

export function getSpec(product: Product, label: string): string {
  return label === 'Conex�o' ? product.connection : product.specs[label] ?? 'N�o informado'
}
