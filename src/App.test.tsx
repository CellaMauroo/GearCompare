import { beforeEach, describe, expect, it } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import App from './App'

beforeEach(() => window.localStorage.clear())

describe('fluxo do comparador', () => {
  it('filtra por busca e informa quando não há resultados', () => {
    render(<App />)
    const search = screen.getByRole('textbox', { name: 'Buscar por modelo ou marca' })
    fireEvent.change(search, { target: { value: 'G502 X LIGHTSPEED' } })
    expect(document.querySelector('.result-line')).toHaveTextContent('1 modelo encontrado')
    fireEvent.change(search, { target: { value: 'modelo inexistente' } })
    expect(screen.getByText('Nenhum modelo encontrado.')).toBeInTheDocument()
  })

  it('salva a seleção e mostra atributos lado a lado', () => {
    const { unmount } = render(<App />)
    const first = screen.getByRole('heading', { name: 'PRO X SUPERLIGHT 2' }).closest('article')!
    fireEvent.click(within(first).getByRole('button', { name: '+ Comparar' }))
    expect(window.localStorage.getItem('gearcompare:selection:v1')).toContain('mouse-logitech-g-pro-x-superlight-2')
    fireEvent.click(screen.getByRole('button', { name: /Ver comparação/ }))
    expect(screen.getByRole('table')).toHaveTextContent('HERO 2')
    unmount()
    render(<App />)
    expect(screen.getByText('Pronto para comparar?')).toBeInTheDocument()
  })

  it('impede misturar categorias sem apagar a seleção', () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: '+ Comparar' })[0])
    fireEvent.click(screen.getByRole('button', { name: /Teclados/ }))
    fireEvent.click(screen.getAllByRole('button', { name: '+ Comparar' })[0])
    expect(screen.getByRole('alert')).toHaveTextContent('mesma categoria')
    expect(screen.getByText('Pronto para comparar?')).toBeInTheDocument()
  })
})
