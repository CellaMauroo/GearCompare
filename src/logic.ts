import type { Category, Connection, Product } from './catalog'

export function filterProducts(products: Product[], category: Category, query: string, brand: string, connection: '' | Connection): Product[] {
  const term = query.trim().toLocaleLowerCase('pt-BR')
  return products.filter(product => product.category === category
    && (!term || `${product.brand} ${product.name}`.toLocaleLowerCase('pt-BR').includes(term))
    && (!brand || product.brand === brand)
    && (!connection || product.connection === connection))
}

export function toggleSelection(ids: string[], product: Product, catalog: Product[]): { ids: string[]; error?: string } {
  if (ids.includes(product.id)) return { ids: ids.filter(id => id !== product.id) }
  const selected = catalog.filter(item => ids.includes(item.id))
  if (selected.some(item => item.category !== product.category)) return { ids, error: 'Compare apenas produtos da mesma categoria. Limpe a sele��o para trocar de categoria.' }
  if (ids.length >= 3) return { ids, error: 'Voc� pode comparar at� tr�s modelos. Remova um item para adicionar outro.' }
  return { ids: [...ids, product.id] }
}

export function restoreSelection(raw: string | null, catalog: Product[]): string[] {
  try {
    const ids: unknown = JSON.parse(raw ?? '[]')
    if (!Array.isArray(ids)) return []
    const valid = ids.filter((id): id is string => typeof id === 'string' && catalog.some(product => product.id === id))
    const unique = [...new Set(valid)]
    const category = catalog.find(product => product.id === unique[0])?.category
    return unique.filter(id => catalog.find(product => product.id === id)?.category === category).slice(0, 3)
  } catch { return [] }
}
