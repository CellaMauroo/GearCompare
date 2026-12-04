import { describe, expect, it } from 'vitest'
import { products } from './catalog'
import { filterProducts, restoreSelection, toggleSelection } from './logic'

describe('cat�logo', () => {
  it('cont�m dez modelos por categoria com IDs �nicos', () => {
    expect(products).toHaveLength(30)
    expect(new Set(products.map(product => product.id)).size).toBe(30)
    for (const category of ['mouse', 'teclado', 'headset']) expect(products.filter(product => product.category === category)).toHaveLength(10)
  })
  it('combina busca, marca e conex�o', () => {
    const found = filterProducts(products, 'mouse', 'g502', 'Logitech G', 'Sem fio')
    expect(found.map(product => product.name)).toEqual(['G502 X LIGHTSPEED'])
    expect(filterProducts(products, 'mouse', 'g502', 'Razer', 'Sem fio')).toEqual([])
  })
})

describe('compara��o', () => {
  const mice = products.filter(product => product.category === 'mouse')
  it('limita a tr�s modelos da mesma categoria e permite remover', () => {
    const ids = mice.slice(0, 3).map(product => product.id)
    expect(toggleSelection(ids, mice[3], products)).toMatchObject({ ids, error: expect.any(String) })
    expect(toggleSelection(ids, products.find(product => product.category === 'teclado')!, products)).toMatchObject({ ids, error: expect.any(String) })
    expect(toggleSelection(ids, mice[0], products).ids).toEqual(ids.slice(1))
  })
  it('recupera a sele��o v�lida mesmo com dados inv�lidos no armazenamento', () => {
    const ids = [mice[0].id, mice[0].id, 'inexistente', products.find(product => product.category === 'headset')!.id]
    expect(restoreSelection(JSON.stringify(ids), products)).toEqual([mice[0].id])
    expect(restoreSelection('{', products)).toEqual([])
  })
})
