import { useEffect, useMemo, useState } from 'react'
import { categories, getSpec, labels, products, type Category, type Connection, type Product } from './catalog'
import { filterProducts, restoreSelection, toggleSelection } from './logic'

const STORAGE_KEY = 'gearcompare:selection:v1'

function initialSelection() {
  try { return restoreSelection(window.localStorage.getItem(STORAGE_KEY), products) }
  catch { return [] }
}

export default function App() {
  const [category, setCategory] = useState<Category>('mouse')
  const [query, setQuery] = useState('')
  const [brand, setBrand] = useState('')
  const [connection, setConnection] = useState<'' | Connection>('')
  const [selectedIds, setSelectedIds] = useState<string[]>(initialSelection)
  const [detail, setDetail] = useState<Product | null>(null)
  const [view, setView] = useState<'catalog' | 'compare'>('catalog')
  const [message, setMessage] = useState('')

  const selected = useMemo(() => selectedIds.map(id => products.find(product => product.id === id)).filter((item): item is Product => Boolean(item)), [selectedIds])
  const filtered = useMemo(() => filterProducts(products, category, query, brand, connection), [category, query, brand, connection])

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds)) }
    catch { /* Private browsing can disable storage; comparing still works in this session. */ }
  }, [selectedIds])

  function changeCategory(next: Category) {
    setCategory(next); setQuery(''); setBrand(''); setConnection(''); setMessage(''); setView('catalog')
  }

  function select(product: Product) {
    const result = toggleSelection(selectedIds, product, products)
    setMessage(result.error ?? '')
    setSelectedIds(result.ids)
  }

  function clearFilters() { setQuery(''); setBrand(''); setConnection('') }

  return <div className="app-shell">
    <header className="site-header">
      <div className="container header-inner">
        <button className="brand-lockup" onClick={() => { setView('catalog'); setDetail(null) }} aria-label="GearCompare, voltar ao catálogo">
          <span className="brand-mark">G<span>///</span></span>
          <span>GEAR<span className="accent-text">COMPARE</span></span>
        </button>
        <nav aria-label="Navegação principal" className="main-nav">
          <button className={view === 'catalog' ? 'nav-active' : ''} onClick={() => setView('catalog')}>Explorar</button>
          <button className={view === 'compare' ? 'nav-active' : ''} onClick={() => setView('compare')}>Comparar <span className="nav-count">{selected.length}</span></button>
        </nav>
      </div>
    </header>

    <main>
      {view === 'catalog' ? <>
        <section className="hero container">
          <div className="hero-copy">
            <span className="eyebrow"><span className="pulse-dot" /> DECIDA COM MAIS CLAREZA</span>
            <h1>Seu próximo setup<br /><em>começa aqui.</em></h1>
            <p>Explore especificações de periféricos gamer e coloque até três modelos lado a lado. Sem notas inventadas. A escolha é sua.</p>
            <a className="hero-link" href="#catalogo">Explorar o catálogo <span aria-hidden="true">↘</span></a>
          </div>
          <div className="hero-art" aria-hidden="true"><div className="art-ring ring-one" /><div className="art-ring ring-two" /><div className="art-core">GC<span>_</span></div><span className="art-caption">SPEC / SIDE BY SIDE</span></div>
        </section>

        <section className="catalog-section" id="catalogo">
          <div className="container">
            <div className="section-heading"><div><span className="eyebrow">O CATÁLOGO</span><h2>Encontre seu equipamento<span className="period">.</span></h2></div><span className="item-total">30 MODELOS / 03 CATEGORIAS</span></div>
            <div className="category-tabs" role="group" aria-label="Categorias">
              {categories.map(item => <button key={item.id} className={`category-tab ${category === item.id ? 'active' : ''}`} onClick={() => changeCategory(item.id)} aria-pressed={category === item.id}><span className="category-icon" aria-hidden="true">{item.icon}</span>{item.plural}<span className="tab-number">10</span></button>)}
            </div>

            <div className="filter-bar">
              <label className="search-field"><span className="sr-only">Buscar por modelo ou marca</span><span aria-hidden="true">⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar modelo ou marca..." /></label>
              <label className="select-field"><span>MARCA</span><select value={brand} onChange={event => setBrand(event.target.value)}><option value="">Todas as marcas</option><option>Logitech G</option><option>Razer</option></select></label>
              <label className="select-field"><span>CONEXÃO</span><select value={connection} onChange={event => setConnection(event.target.value as '' | Connection)}><option value="">Todas</option><option>Com fio</option><option>Sem fio</option></select></label>
              {(query || brand || connection) && <button className="clear-button" onClick={clearFilters}>Limpar filtros</button>}
            </div>
            <div className="result-line"><span><strong>{filtered.length}</strong> {filtered.length === 1 ? 'modelo encontrado' : 'modelos encontrados'}</span><span>SELECIONE ATÉ 3 PARA COMPARAR</span></div>
            {message && <div className="notice" role="alert">{message} <button onClick={() => { setSelectedIds([]); setMessage('') }}>Limpar seleção</button></div>}
            {filtered.length ? <div className="product-grid">{filtered.map((product, index) => <article className="product-card" key={product.id}>
              <div className="card-visual"><span className="visual-index">{String(index + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}</span><div className={`product-glyph glyph-${product.category}`} aria-hidden="true">{product.category === 'mouse' ? '◉' : product.category === 'teclado' ? '▦' : '◕'}</div><span className="visual-category">{product.category.toUpperCase()}</span></div>
              <div className="card-body"><div className="card-meta"><span>{product.brand}</span><span className="connection-badge">{product.connection}</span></div><h3>{product.name}</h3><div className="spec-snippet">{Object.entries(product.specs).slice(0, 2).map(([key, value]) => <span key={key}><small>{key}</small><strong>{value ?? 'Não informado'}</strong></span>)}</div><div className="card-actions"><button className={`compare-button ${selectedIds.includes(product.id) ? 'is-selected' : ''}`} onClick={() => select(product)} aria-pressed={selectedIds.includes(product.id)}>{selectedIds.includes(product.id) ? '✓ Selecionado' : '+ Comparar'}</button><button className="detail-button" onClick={() => setDetail(product)}>Detalhes <span aria-hidden="true">↗</span></button></div></div>
            </article>)}</div> : <div className="empty-state"><strong>Nenhum modelo encontrado.</strong><p>Tente outro termo ou remova os filtros.</p><button onClick={clearFilters}>Limpar filtros</button></div>}
          </div>
        </section>
      </> : <section className="compare-page container"><span className="eyebrow">LADO A LADO</span><h1>Compare os detalhes<span className="period">.</span></h1><p className="compare-intro">As diferenças ficam em destaque. Nenhum produto recebe uma nota ou classificação automática.</p>
        {selected.length ? <><div className="compare-toolbar"><span>{selected.length} de 3 modelos selecionados · {categories.find(item => item.id === selected[0].category)?.plural}</span><button onClick={() => setSelectedIds([])}>Limpar comparação</button></div><div className="comparison-scroll"><table className="comparison-table"><thead><tr><th scope="col">ESPECIFICAÇÃO</th>{selected.map(product => <th scope="col" key={product.id}><span className="table-brand">{product.brand}</span><strong>{product.name}</strong><button onClick={() => select(product)} aria-label={`Remover ${product.name}`}>Remover ×</button></th>)}</tr></thead><tbody>{labels[selected[0].category].map(label => { const values = selected.map(product => getSpec(product, label)); const different = new Set(values).size > 1; return <tr key={label} className={different ? 'row-different' : ''}><th scope="row">{label}{different && <span className="difference-tag">DIFERENTE</span>}</th>{values.map((value, index) => <td key={selected[index].id} className={value === 'Não informado' ? 'unknown' : ''}>{value}</td>)}</tr> })}</tbody></table></div><button className="back-link" onClick={() => { setCategory(selected[0].category); setView('catalog') }}>+ Adicionar ou trocar modelos</button></> : <div className="empty-state"><strong>Sua comparação está vazia.</strong><p>Escolha até três modelos da mesma categoria no catálogo.</p><button onClick={() => setView('catalog')}>Explorar modelos</button></div>}
      </section>}
    </main>

    {selected.length > 0 && view === 'catalog' && <aside className="selection-tray" aria-label="Seleção para comparar"><div className="container tray-inner"><div className="tray-title"><span className="tray-count">{selected.length}/3</span><span><strong>Pronto para comparar?</strong><small>{selected.map(item => item.name).join(' · ')}</small></span></div><div className="tray-actions"><button className="tray-clear" onClick={() => setSelectedIds([])}>Limpar</button><button className="tray-go" onClick={() => setView('compare')}>Ver comparação <span aria-hidden="true">↗</span></button></div></div></aside>}

    {detail && <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setDetail(null) }}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title"><button className="modal-close" onClick={() => setDetail(null)} aria-label="Fechar detalhes">×</button><span className="eyebrow">FICHA TÉCNICA / {detail.category.toUpperCase()}</span><h2 id="detail-title">{detail.name}</h2><p>{detail.brand} · {detail.connection}</p><dl><div><dt>Conexão</dt><dd>{detail.connection}</dd></div>{Object.entries(detail.specs).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value ?? 'Não informado'}</dd></div>)}</dl><a className="source-link" href={detail.source} target="_blank" rel="noopener noreferrer">Consultar catálogo do fabricante ↗</a><p className="source-note">Confira a variante e as especificações no site do fabricante antes de decidir.</p><button className="modal-action" onClick={() => select(detail)}>{selectedIds.includes(detail.id) ? 'Remover da comparação' : 'Adicionar à comparação'}</button>{message && <p className="modal-message" role="alert">{message}</p>}</section></div>}

    <footer className="site-footer"><div className="container footer-inner"><span>GEAR<span className="accent-text">COMPARE</span></span><span>Compare specs. Escolha por você.</span><span>Projeto de Integração Contínua</span></div></footer>
  </div>
}
