// Visão geral: a primeira tela do portal interno.
import { estudos, estudoBase, mentalidade, transformacao } from './data.js'
import { el, link, dash, topo, rodape } from './ui.js'

const root = document.getElementById('app')
const base = estudos.find((e) => e.slug === estudoBase) || estudos[0]
const linkEstudo = (hash = '') => `estudo.html?e=${base.slug}${hash}`

function fonte(hash, texto = `Do estudo: ${base.titulo}`) {
  return link(linkEstudo(hash), 'src', `${texto} →`)
}

function bloco(id, cls, kicker, titulo) {
  const s = el('section', `blk ${cls || ''}`)
  if (id) s.id = id
  s.append(el('p', 'kick', kicker), el('h2', 'h2', titulo))
  return s
}

root.append(topo('visao'))

/* 1. Mentalidade */
const m = el('section', 'blk blk--blue')
m.id = 'mentalidade'
m.append(el('p', 'kick', 'Mentalidade'), el('h1', 'h1', mentalidade.titulo))
const ul = el('ul', 'mind')
for (const [acao, efeito, passivo] of mentalidade.linhas) {
  const li = el('li', passivo ? 'is-passivo' : null)
  li.append(el('span', 'mind__acao', acao), el('span', 'mind__efeito', efeito))
  ul.append(li)
}
m.append(ul, el('p', 'mind__fecho', mentalidade.fecho), fonte('#a-demanda'))
root.append(m)

/* 2. Transformação */
const t = bloco('transformacao', null, 'Como comunicamos', transformacao.titulo)
const tab = el('table', 'trans')
const thead = el('thead')
const hr = el('tr')
hr.append(el('th', null, transformacao.colunas[0]), el('th'), el('th', null, transformacao.colunas[1]))
thead.append(hr)
const tbody = el('tbody')
for (const [vende, procura] of transformacao.linhas) {
  const r = el('tr')
  r.append(el('td', null, vende), el('td', 'trans__seta', '→'), el('td', null, procura))
  tbody.append(r)
}
tab.append(thead, tbody)
t.append(tab, el('p', 'regra', transformacao.regra))
const vs = el('div', 'versus')
const nao = el('div', 'versus__nao')
nao.append(el('b', null, 'Em vez de'), el('p', null, `“${transformacao.emVezDe}”`))
const sim = el('div', 'versus__sim')
sim.append(el('b', null, 'Mostrar'), el('p', null, `“${transformacao.mostrar}”`))
vs.append(nao, sim)
t.append(vs, fonte('#a-transformacao'))
root.append(t)

/* 3. Metas: as 4 frentes com indicador */
const g = bloco('metas', null, 'Metas · 4 frentes de crescimento', 'O que estamos aplicando agora')
g.append(el('p', 'lead', 'Uma frente de cada vez, cada uma com o número que mostra se está funcionando.'))
const metas = el('div', 'metas')
base.frentes.forEach((f, i) => {
  const c = el('article', 'meta')
  c.append(el('span', 'meta__n', String(i + 1)), el('h3', 'meta__nome', f.nome), el('p', 'meta__obj', f.objetivo))
  const ind = el('div', 'meta__ind')
  ind.append(el('b', null, 'Indicador'), el('span', null, f.indicador))
  c.append(ind)
  const det = el('details')
  det.append(el('summary', null, `Ações (${f.acoes.length})`), dash(f.acoes))
  c.append(det)
  metas.append(c)
})
g.append(metas, fonte('#lumoo'))
root.append(g)

/* 4. Funil */
const f = bloco('funil', 'blk--ink', 'Funil KLTB', 'Conhecer → Gostar → Confiar → Comprar')
const fun = el('ol', 'funil')
for (const [sigla, nome, txt] of base.funil.etapas) {
  const li = el('li')
  li.append(el('span', 'funil__sigla', sigla), el('b', null, nome), el('p', null, txt))
  fun.append(li)
}
f.append(fun, el('p', 'alerta', base.funil.nota), fonte('#funil'))
root.append(f)

/* 5. Linhas editoriais */
const c = bloco('conteudo', null, 'Conteúdo da Lumoo', 'Documentar o trabalho que já acontece')
c.append(el('p', 'lead', base.conteudo.nota))
const linhas = el('div', 'linhas')
for (const [nome, ex] of base.conteudo.linhas) {
  const d = el('div', 'linha')
  d.append(el('b', null, nome), el('span', null, ex))
  linhas.append(d)
}
c.append(linhas, fonte('#conteudo'))
root.append(c)

/* 6. Escalar não é só vender mais */
const x = bloco('eficiencia', 'blk--blue', 'Eficiência', 'Escalar não é só vender mais')
x.append(el('p', 'lead', base.alemDoVideo.fecho))
const pq = el('ul', 'perguntas')
for (const p of base.alemDoVideo.perguntas) pq.append(el('li', null, p))
x.append(pq)
root.append(x)

/* 7. Métodos */
const mt = bloco('metodos', null, 'Métodos', 'Qual método aplicar?')
mt.append(el('p', 'lead', 'Escolha pelo problema que você está vendo no cliente ou na Lumoo.'))
const grid = el('div', 'mgrid')
for (const e of estudos) {
  for (const me of e.metodos) {
    const a = link(`estudo.html?e=${e.slug}#m-${me.id}`, 'mcard')
    a.append(el('b', null, me.nome), el('span', null, me.quando), el('small', null, e.titulo))
    grid.append(a)
  }
}
mt.append(grid)
root.append(mt)

/* 8. Estudos */
const es = bloco('estudos', null, 'Biblioteca', 'Estudos')
const list = el('div', 'elist')
for (const e of estudos) {
  const a = link(`estudo.html?e=${e.slug}`, 'erow')
  const img = document.createElement('img')
  img.src = `https://i.ytimg.com/vi/${e.youtubeId}/hqdefault.jpg`
  img.alt = ''
  img.loading = 'lazy'
  const mid = el('span')
  mid.append(el('span', 'erow__t', e.titulo), el('span', 'erow__m', `${e.canal} · estudado em ${e.estudadoEm} · ${e.temas.join(' · ')}`))
  a.append(img, mid, el('span', 'erow__seta', '→'))
  list.append(a)
}
es.append(list)
root.append(es)

root.append(rodape())
if (location.hash) addEventListener('load', () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }))
