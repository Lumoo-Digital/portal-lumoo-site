// Página de um estudo: vídeo fixo à esquerda, aprendizados e aplicação à direita.
import { estudos } from './data.js'
import { el, link, ext, two, dash, nota, tabela, topo, rodape } from './ui.js'

const root = document.getElementById('app')
const slug = new URLSearchParams(location.search).get('e')
const e = estudos.find((x) => x.slug === slug)

root.append(topo('estudo'))

if (!e) {
  const s = el('section', 'blk')
  s.append(el('p', 'kick', 'Estudo não encontrado'), el('h1', 'h2', 'Esse estudo não existe.'))
  s.append(link('./#estudos', 'voltar', '← Ver todos os estudos'))
  root.append(s, rodape())
} else {
  render(e)
}

function secao(id, kicker, titulo) {
  const s = el('section', 'ssec')
  s.id = id
  const h = el('div', 'ssec__head')
  h.append(el('p', 'kick', kicker), el('h2', 'ssec__title', titulo))
  s.append(h)
  return s
}

function render(e) {
  document.title = `${e.titulo} | Portal interno Lumoo`

  const head = el('section', 'shead')
  head.append(el('p', 'kick', `Estudo · ${e.canal} · ${e.duracao} · estudado em ${e.estudadoEm}`), el('h1', 'h1', e.titulo))
  root.append(head)

  const body = el('div', 'sbody')

  /* esquerda: vídeo */
  const aside = el('aside', 'svideo')
  const frame = el('div', 'svideo__frame')
  const iframe = document.createElement('iframe')
  iframe.src = `https://www.youtube-nocookie.com/embed/${e.youtubeId}?rel=0`
  iframe.title = e.titulo
  iframe.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
  iframe.referrerPolicy = 'strict-origin-when-cross-origin'
  iframe.allowFullscreen = true
  frame.append(iframe)
  aside.append(frame, el('h2', 'svideo__title', e.titulo))
  const meta = el('p', 'svideo__meta')
  meta.append(ext(e.canalUrl, null, e.canal), document.createTextNode(` · ${e.duracao} · publicado em ${e.publicado}`))
  aside.append(meta)
  aside.append(el('p', 'svideo__label', 'Descrição no YouTube'), el('p', 'svideo__desc', e.descricaoYoutube))
  aside.append(el('p', 'svideo__label', 'Sobre o vídeo'), el('p', 'svideo__desc', e.resumo))
  const tags = el('p', 'tags')
  for (const t of e.temas) tags.append(el('span', 'tag', t))
  aside.append(tags, ext(e.url, 'btn', 'Abrir no YouTube ↗'))
  const toc = el('nav', 'stoc')
  toc.setAttribute('aria-label', 'Neste estudo')
  for (const [id, nome] of [
    ['aprendizados', 'O que aprendemos'],
    ['lumoo', 'Aplicar na Lumoo'],
    ['conteudo', 'Estratégia de conteúdo'],
    ['funil', 'Funil KLTB'],
    ['alem', 'Além do vídeo'],
    ['metodos', 'Métodos para clientes'],
    ['materiais', 'O que já produzimos'],
  ])
    toc.append(link(`#${id}`, null, nome))
  aside.append(toc)
  body.append(aside)

  /* direita: conteúdo */
  const main = el('div', 'smain')
  const ideia = el('div', 'ideia')
  ideia.append(el('p', 'kick', 'Ideia central'), el('p', null, e.ideiaCentral))
  main.append(ideia)

  const sA = secao('aprendizados', 'O que aprendemos', `Os ${e.aprendizados.length} maiores aprendizados`)
  e.aprendizados.forEach((a, i) => {
    const s = el('article', 'topic')
    s.id = `a-${a.id}`
    const h = el('h3', 'topic__title')
    h.append(el('span', 'topic__num', two(i + 1)), document.createTextNode(a.titulo))
    s.append(h, el('p', 'topic__ideia', a.ideia))
    if (a.pontos) {
      if (a.pontosTitulo) s.append(el('p', 'topic__sub', a.pontosTitulo))
      s.append(dash(a.pontos))
    }
    if (a.tabela) s.append(tabela(a.tabela))
    s.append(nota('Na Lumoo', a.lumoo))
    sA.append(s)
  })
  main.append(sA)

  const sL = secao('lumoo', 'Em 4 frentes, sem tentar fazer tudo de uma vez', 'O que aplicar na Lumoo')
  e.frentes.forEach((f, i) => {
    const c = el('article', 'card')
    c.append(el('p', 'kick', `Frente ${i + 1}`), el('h3', 'topic__title', f.nome), el('p', 'topic__ideia', f.objetivo), dash(f.acoes))
    c.append(nota('Indicador', f.indicador))
    sL.append(c)
  })
  main.append(sL)

  const sC = secao('conteudo', 'Linhas editoriais e formatos', 'Estratégia de conteúdo para testar')
  sC.append(el('p', 'ssec__intro', e.conteudo.nota))
  sC.append(tabela({ colunas: ['Linha editorial', 'Exemplo de conteúdo'], linhas: e.conteudo.linhas }))
  for (const f of e.conteudo.formatos) {
    const c = el('article', 'card')
    c.append(el('h3', 'topic__title', f.nome), dash(f.exemplos.map((x) => `“${x}”`)))
    sC.append(c)
  }
  main.append(sC)

  const sF = secao('funil', 'Conhecer → Gostar → Confiar → Comprar', 'Funil KLTB')
  const t = tabela({ colunas: ['Etapa', 'O que acontece'], linhas: e.funil.etapas.map(([s, n, x]) => [`${n} (${s})`, x]) })
  sF.append(t, nota('Atenção', e.funil.nota))
  main.append(sF)

  const sX = secao('alem', 'O que o vídeo não aprofunda', 'Escalar não é só vender mais')
  sX.append(el('p', 'ssec__intro', e.alemDoVideo.texto), dash(e.alemDoVideo.perguntas), nota('Por isso', e.alemDoVideo.fecho))
  main.append(sX)

  const sM = secao('metodos', 'Para consultar e aplicar', 'Métodos para usar com clientes')
  for (const m of e.metodos) {
    const c = el('article', 'card')
    c.id = `m-${m.id}`
    c.append(el('h3', 'topic__title', m.nome), nota('Quando usar', m.quando))
    const ol = el('ol', 'passos')
    for (const p of m.passos) ol.append(el('li', null, p))
    c.append(ol)
    sM.append(c)
  }
  main.append(sM)

  const sP = secao('materiais', 'Materiais', 'O que já produzimos com este estudo')
  for (const m of e.materiais) {
    const c = el('article', 'card')
    c.append(el('p', 'kick', m.tipo), el('h3', 'topic__title', m.titulo), el('p', 'topic__ideia', m.resumo), dash(m.itens))
    if (m.aviso) {
      const a = el('p', 'aviso')
      a.append(el('b', null, 'Corrigir: '), document.createTextNode(m.aviso))
      c.append(a)
    }
    sP.append(c)
  }
  main.append(sP)

  main.append(link('./#estudos', 'voltar', '← Todos os estudos'))
  body.append(main)
  root.append(body, rodape())

  if (location.hash) addEventListener('load', () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }))
}
