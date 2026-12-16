// Peças comuns do portal interno.

export function el(tag, cls, text) {
  const e = document.createElement(tag)
  if (cls) e.className = cls
  if (text != null) e.textContent = text
  return e
}
export function link(href, cls, text) {
  const a = el('a', cls, text)
  a.href = href
  return a
}
export function ext(href, cls, text) {
  const a = link(href, cls, text)
  a.target = '_blank'
  a.rel = 'noopener noreferrer'
  return a
}
export const two = (n) => String(n).padStart(2, '0')

export function dash(items) {
  const ul = el('ul', 'dash')
  for (const p of items) ul.append(el('li', null, p))
  return ul
}

export function nota(label, text, cls = 'nota') {
  const d = el('div', cls)
  d.append(el('b', null, label), el('p', null, text))
  return d
}

export function tabela({ colunas, linhas }) {
  const t = el('table', 'tab')
  const head = el('thead')
  const tr = el('tr')
  for (const c of colunas) tr.append(el('th', null, c))
  head.append(tr)
  const body = el('tbody')
  for (const l of linhas) {
    const r = el('tr')
    for (const c of l) r.append(el('td', null, c))
    body.append(r)
  }
  t.append(head, body)
  return t
}

// pagina: 'visao' | 'metodos' | 'estudos' | 'estudo'
export function topo(pagina) {
  const h = el('header', 'top')
  const brand = link('./', 'top__brand')
  brand.setAttribute('aria-label', 'Lumoo, visão geral do portal interno')
  const img = document.createElement('img')
  img.src = 'assets/logo.png'
  img.alt = 'Lumoo'
  img.width = 110
  img.height = 22
  brand.append(img, el('span', 'top__tag', 'Portal interno'))
  const nav = el('nav', 'top__nav')
  nav.setAttribute('aria-label', 'Portal interno')
  const itens = [
    ['visao', './', 'Visão geral'],
    ['metodos', './#metodos', 'Métodos'],
    ['estudos', './#estudos', 'Estudos'],
  ]
  for (const [id, href, nome] of itens) {
    const a = link(href, null, nome)
    if (id === pagina || (pagina === 'estudo' && id === 'estudos')) a.setAttribute('aria-current', 'page')
    nav.append(a)
  }
  // no site (lumoo.digital/interno) dá para sair; no computador não há senha
  if (location.pathname.startsWith('/interno')) nav.append(link('sair', null, 'Sair'))
  h.append(brand, nav)
  return h
}

export function rodape() {
  const f = el('footer', 'foot')
  const img = document.createElement('img')
  img.src = 'assets/logo.png'
  img.alt = 'Lumoo'
  img.width = 110
  img.height = 22
  f.append(img, el('p', null, 'Portal interno da Lumoo · só da equipe'))
  return f
}
