// Portal interno da Lumoo: o que estudamos, o que aprendemos e o que aplicar.
// - `mentalidade` e `transformacao` abrem a Visão geral (index.html).
//   Metas, funil e conteúdo da Visão geral vêm do estudo marcado em `estudoBase`.
// - Para incluir um estudo novo, copie um objeto da lista `estudos` e troque o conteúdo.
//   A página dele abre em /estudo.html?e=<slug>.

export const estudoBase = 'escalar-empresa-servicos'

export const mentalidade = {
  titulo: 'O faturamento só aumenta quando geramos mais demanda do que geramos hoje.',
  linhas: [
    ['Esperar indicações chegarem', 'é depender de terceiros.', true],
    ['Fazer prospecção ativa', 'é buscar oportunidades.'],
    ['Produzir conteúdo estratégico', 'é atrair oportunidades.'],
    ['Investir em anúncios', 'é acelerar a distribuição.'],
    ['Construir autoridade', 'é fazer as pessoas chegarem já confiando.'],
  ],
  fecho: 'A Lumoo precisa de uma máquina de aquisição que funcione mesmo quando estamos ocupados entregando projetos.',
}

export const transformacao = {
  titulo: 'Não vendemos serviços. Vendemos uma transformação.',
  colunas: ['O que a empresa vende', 'O que o cliente realmente procura'],
  linhas: [
    ['Gestão de Instagram', 'Presença e crescimento'],
    ['Branding', 'Uma marca reconhecida e valorizada'],
    ['Tráfego pago', 'Mais oportunidades comerciais'],
    ['Consultoria', 'Clareza para tomar decisões'],
    ['Estratégia de marketing', 'Crescimento com direção'],
  ],
  regra: 'Parar de comunicar apenas o que fazemos e começar a mostrar o que muda na empresa depois que trabalhamos nela.',
  emVezDe: 'Desenvolvemos estratégias de marketing.',
  mostrar: 'Como uma marca saiu de uma comunicação genérica para construir um posicionamento que as pessoas reconhecem.',
}

export const estudos = [
  {
    slug: 'escalar-empresa-servicos',
    youtubeId: 'IxSwYXvP0G0',
    url: 'https://youtu.be/IxSwYXvP0G0',
    titulo: 'Como Escalar uma Empresa de Serviços de Verdade (+1M/mês)',
    canal: 'Gustavo Private',
    canalUrl: 'https://www.youtube.com/@GustavoPrivate',
    duracao: '34:37',
    publicado: 'ago/2026',
    estudadoEm: 'dez/2026',
    descricaoYoutube:
      'Se você é empresário e quer escalar: link para um diagnóstico da operação com o time do Instituto FGA. Instagram: @gustavoprivate.',
    resumo:
      'Um consultor analisa a operação de uma clínica e mostra o que separa uma empresa de serviços que cresce de uma que estaciona: dominar a geração de demanda, vender transformação em vez de procedimento, transformar o trabalho do dia a dia em conteúdo, construir uma marca reconhecível e aproveitar quem já é cliente.',
    ideiaCentral: 'O faturamento só aumenta quando a empresa gera mais demanda do que gera hoje.',
    temas: ['Geração de demanda', 'Posicionamento', 'Conteúdo', 'Base de clientes', 'Processos'],

    aprendizados: [
      {
        id: 'demanda',
        titulo: 'Dominar geração de demanda é dominar o crescimento',
        ideia: 'Faturamento só cresce com mais demanda. E existem jeitos muito diferentes de gerar demanda:',
        pontos: [
          'Esperar indicações é depender de terceiros.',
          'Prospecção ativa é buscar oportunidades.',
          'Conteúdo estratégico é atrair oportunidades.',
          'Anúncios aceleram a distribuição.',
          'Autoridade faz as pessoas chegarem já confiando.',
        ],
        lumoo:
          'A Lumoo não pode depender só de indicação, networking ou cliente que aparece. Precisa de uma máquina constante de aquisição, que funcione mesmo quando a equipe está ocupada entregando projetos.',
      },
      {
        id: 'transformacao',
        titulo: 'Não venda serviços. Venda uma transformação.',
        ideia:
          'A clínica não deveria vender procedimentos estéticos, e sim autoestima, confiança e transformação. A mesma lógica vale para qualquer empresa de serviços.',
        tabela: {
          colunas: ['O que a empresa vende', 'O que o cliente realmente procura'],
          linhas: [
            ['Gestão de Instagram', 'Presença e crescimento'],
            ['Branding', 'Uma marca reconhecida e valorizada'],
            ['Tráfego pago', 'Mais oportunidades comerciais'],
            ['Consultoria', 'Clareza para tomar decisões'],
            ['Estratégia de marketing', 'Crescimento com direção'],
          ],
        },
        lumoo:
          'Parar de comunicar só o que fazemos e mostrar o que muda na empresa depois. Em vez de "Desenvolvemos estratégias de marketing", mostrar "Como uma marca saiu de uma comunicação genérica para um posicionamento que as pessoas reconhecem". Isso aumenta o valor percebido e sustenta preços maiores.',
      },
      {
        id: 'resultados-em-conteudo',
        titulo: 'Transforme resultados em conteúdo',
        ideia:
          'O consultor percebe que a clínica tinha umas três oportunidades por dia de registrar transformações. A matéria-prima de conteúdo já existia, só não era aproveitada.',
        pontos: [
          'Processos: decisões criativas, referências, estudos e bastidores.',
          'Transformações: antes e depois de marcas, perfis, campanhas e posicionamentos.',
          'Estratégia: por que uma decisão foi tomada e que problema ela resolve.',
          'Resultados: o que aconteceu depois, com dados e evidências reais.',
        ],
        lumoo:
          'Cada cliente, identidade visual, campanha e resultado pode virar conteúdo. Não depender de uma ideia genial por dia: documentar o trabalho que já acontece.',
      },
      {
        id: 'referencias',
        titulo: 'Estude quem já está tendo resultado',
        ideia:
          'O vídeo diz que "os melhores copiadores se dão melhor na internet". A leitura útil não é copiar conteúdo, e sim estudar estruturas que já funcionam.',
        pontos: [
          'Encontrar cinco referências do segmento.',
          'Analisar os conteúdos mais visualizados.',
          'Identificar os ganchos que chamaram atenção.',
          'Adaptar os formatos à própria realidade.',
          'Testar abordagens diferentes.',
          'Repetir o que der resultado.',
        ],
        lumoo:
          'Estudar agências, estúdios criativos e consultorias que atraem bons clientes pelo conteúdo. Não é preciso inventar uma linguagem nova, e sim achar um jeito próprio de usar formatos que já provaram funcionar.',
      },
      {
        id: 'marca',
        titulo: 'Construa uma marca que as pessoas saibam reconhecer',
        ideia:
          'A profissional do exemplo precisava ser lembrada por uma especialidade, um método e uma transformação específica. Assim as pessoas não procuram um serviço: procuram aquela pessoa.',
        pontos: [
          'O tipo de cliente que a marca atrai.',
          'O preço que consegue cobrar.',
          'A percepção de autoridade.',
          'O nível de diferenciação.',
          'A facilidade de fechar contratos.',
        ],
        pontosTitulo: 'Essa definição influencia:',
        lumoo:
          'Quando alguém pensa em Lumoo, o que vem à cabeça primeiro? Uma agência que faz posts? Uma agência de marketing? Ou um estúdio criativo que entende de negócios, constrói marcas e transforma estratégia em experiência?',
      },
      {
        id: 'base',
        titulo: 'Não esqueça quem já comprou de você',
        ideia:
          'CRM, reativação, recompra e expansão. Não adianta pôr todo o esforço em cliente novo e esquecer quem já conhece o trabalho.',
        tabela: {
          colunas: ['Cliente atual', 'Oportunidade de expansão'],
          linhas: [
            ['Cliente de branding', 'Gestão de redes sociais'],
            ['Cliente de social media', 'Tráfego pago'],
            ['Cliente de tráfego', 'Estratégia comercial'],
            ['Cliente de projeto pontual', 'Contrato recorrente'],
            ['Cliente antigo', 'Reativação e novos projetos'],
          ],
        },
        lumoo:
          'Quem já conhece a qualidade da entrega não precisa construir confiança do zero. Cuidado: a expansão precisa fazer sentido para a necessidade do cliente, não ser só uma tentativa de vender mais.',
      },
      {
        id: 'track-record',
        titulo: 'Construa provas antes de vender conhecimento',
        ideia:
          'Track record é o histórico de resultados. O consultor que quer vender consultoria para clínicas precisa antes documentar os resultados que gera na operação atual.',
        pontosTitulo: 'O que documentar em cada projeto:',
        pontos: [
          'O ponto de partida.',
          'Os problemas identificados.',
          'As estratégias implementadas.',
          'As decisões que fizeram diferença.',
          'Os resultados alcançados.',
          'O que se aprendeu no processo.',
        ],
        lumoo:
          'Esse histórico constrói autoridade para consultorias, produtos educacionais (como o POSTA!) e novas frentes da Lumoo. Não é preciso esperar chegar a R$ 1 milhão para começar.',
      },
    ],

    frentes: [
      {
        nome: 'Aquisição de clientes',
        objetivo: 'Fazer mais empresas conhecerem a Lumoo e quererem contratar.',
        acoes: [
          'Criar conteúdo que atraia empresários, não só outros designers.',
          'Mostrar problemas reais que a Lumoo resolve.',
          'Estruturar campanhas de tráfego para serviços estratégicos.',
          'Criar uma rotina de prospecção ativa.',
          'Ter uma oferta clara de entrada para novos clientes.',
        ],
        indicador: 'Oportunidades comerciais qualificadas por mês.',
      },
      {
        nome: 'Autoridade e posicionamento',
        objetivo: 'Fazer a Lumoo ser desejada pelo que representa, não só pelo que entrega.',
        acoes: [
          'Mostrar estudos de caso.',
          'Documentar transformações de clientes.',
          'Compartilhar opiniões sobre marketing, branding e negócios.',
          'Mostrar os bastidores das decisões estratégicas.',
          'Desenvolver uma narrativa própria para a marca.',
        ],
        indicador: 'Pessoas chegando ao comercial já conhecendo e valorizando o trabalho.',
      },
      {
        nome: 'Monetização da base atual',
        objetivo: 'Aumentar o faturamento sem depender só de clientes novos.',
        acoes: [
          'Mapear todos os clientes ativos e antigos.',
          'Identificar serviços complementares.',
          'Criar oportunidades de upgrade.',
          'Desenvolver ofertas pontuais para clientes recorrentes.',
          'Criar uma rotina de relacionamento e reativação.',
        ],
        indicador: 'Receita de expansão e recompra.',
      },
      {
        nome: 'Estrutura operacional',
        objetivo: 'Crescer sem aumentar o caos na mesma proporção.',
        acoes: [
          'Padronizar processos de atendimento.',
          'Criar playbooks de execução.',
          'Automatizar aprovações e acompanhamentos pela Luminna.',
          'Separar atividades estratégicas das operacionais.',
          'Medir rentabilidade por cliente e por serviço.',
        ],
        indicador: 'Margem de contribuição, capacidade de entrega e horas gastas por cliente.',
      },
    ],

    conteudo: {
      nota:
        'O vídeo fala em cinco Reels por dia. Não começaríamos por esse volume: primeiro consistência, qualidade e capacidade de analisar os resultados.',
      linhas: [
        ['Transformação', 'O antes e depois de um projeto de branding'],
        ['Autoridade', 'Por que algumas marcas não conseguem se diferenciar'],
        ['Bastidores', 'Como a Lumoo desenvolve uma estratégia'],
        ['Opinião', 'O que as empresas ainda fazem errado no marketing'],
        ['Resultados', 'O que mudou depois de um projeto com a Lumoo'],
      ],
      formatos: [
        {
          nome: 'Reels de identificação',
          exemplos: [
            'Sua empresa cresceu, mas sua marca continua parecendo pequena?',
            'Talvez o problema do seu Instagram não seja a frequência de postagem.',
            'Você não precisa de mais posts. Precisa saber o que está comunicando.',
          ],
        },
        {
          nome: 'Reels de autoridade',
          exemplos: [
            'Como identificamos problemas de posicionamento em uma marca.',
            'Por que nem toda empresa precisa estar em todas as redes sociais.',
            'O que analisamos antes de desenvolver uma identidade visual.',
          ],
        },
        {
          nome: 'Reels de transformação',
          exemplos: [
            'Como era a comunicação antes e depois da Lumoo.',
            'O raciocínio por trás de uma identidade que desenvolvemos.',
            'Como transformamos uma ideia em uma experiência de marca.',
          ],
        },
      ],
    },

    funil: {
      etapas: [
        ['Know', 'Conhecer', 'A pessoa descobre a Lumoo por um Reel, anúncio, indicação ou conteúdo compartilhado.'],
        ['Like', 'Gostar', 'Ela se identifica com a personalidade, a visão de mercado e a linguagem da marca.'],
        ['Trust', 'Confiar', 'Ela encontra cases, resultados, depoimentos e demonstrações de competência.'],
        ['Buy', 'Comprar', 'Ela recebe uma oferta, conversa com o comercial e contrata.'],
      ],
      nota:
        'O erro é querer vender em todo conteúdo. É preciso ter conteúdos que atraem pessoas novas, outros que constroem confiança e alguns que levam direto à contratação.',
    },

    alemDoVideo: {
      texto:
        'O vídeo concentra a atenção em geração de demanda e aquisição. Isso é fundamental, mas escalar não é só vender mais. Uma empresa de serviços também precisa dominar:',
      perguntas: [
        'Quanto custa entregar cada serviço?',
        'Quanto sobra de margem em cada contrato?',
        'Quantos clientes a equipe consegue atender?',
        'Quais atividades dependem exclusivamente da Júlia?',
        'O que pode ser padronizado?',
        'Quais serviços são mais rentáveis?',
        'Quanto do faturamento é recorrente?',
      ],
      fecho:
        'Se a Lumoo dobrar os clientes, mas também dobrar o esforço, a estrutura e os custos, cresce em tamanho, não em eficiência. É aí que entram processos, gestão e produtos próprios, como a Luminna.',
    },

    // Métodos para consultar e aplicar na Lumoo e nos clientes.
    metodos: [
      {
        id: 'diagnostico-4-frentes',
        nome: 'Diagnóstico das 4 frentes',
        quando: 'No começo de um planejamento ou consultoria, para saber por onde o negócio deve crescer.',
        passos: [
          'Aquisição: de onde vêm os clientes hoje? Quantas oportunidades qualificadas por mês?',
          'Autoridade: quem chega ao comercial já conhece e valoriza o trabalho?',
          'Base atual: quanto vem de recompra, expansão e reativação?',
          'Operação: qual a margem por cliente e quantas horas cada um consome?',
          'Escolher uma frente para atacar primeiro, com um indicador.',
        ],
      },
      {
        id: 'servico-transformacao',
        nome: 'Do serviço para a transformação',
        quando: 'Quando a comunicação descreve o que a empresa faz, e não o que muda para o cliente.',
        passos: [
          'Listar os serviços como a empresa os vende hoje.',
          'Para cada um, escrever o que o cliente realmente procura.',
          'Reescrever bio, destaques, site e anúncios a partir da segunda coluna.',
          'Trocar descrições de serviço por histórias de antes e depois.',
        ],
      },
      {
        id: 'materia-prima',
        nome: 'Mapa da matéria-prima de conteúdo',
        quando: 'Quando o cliente diz que não sabe o que postar.',
        passos: [
          'Quantas vezes por dia ou semana acontece uma entrega, atendimento ou transformação?',
          'Separar o que dá para registrar em Processos, Transformações, Estratégia e Resultados.',
          'Combinar um jeito simples de registrar na hora (foto, vídeo curto, anotação).',
          'Transformar o registro em pauta: documentar em vez de inventar.',
        ],
      },
      {
        id: '5-referencias',
        nome: 'Estudo de 5 referências',
        quando: 'Antes de definir linha editorial e formatos de um perfil.',
        passos: [
          'Escolher cinco referências do segmento que já têm resultado.',
          'Separar os conteúdos mais vistos de cada uma.',
          'Anotar o gancho e a estrutura de cada um.',
          'Adaptar os formatos à realidade e à voz do cliente.',
          'Testar, medir e repetir o que funcionar.',
        ],
      },
      {
        id: 'funil-kltb',
        nome: 'Funil KLTB no calendário',
        quando: 'Quando o perfil só tenta vender, ou só entretém e não vende.',
        passos: [
          'Classificar os posts do último mês em Conhecer, Gostar, Confiar e Comprar.',
          'Ver qual etapa está vazia ou exagerada.',
          'Montar o próximo calendário com conteúdo para cada etapa.',
          'Deixar a oferta direta para os posts de Comprar.',
        ],
      },
      {
        id: 'expansao-base',
        nome: 'Mapa de expansão da base',
        quando: 'Quando o faturamento depende só de clientes novos.',
        passos: [
          'Listar clientes ativos e antigos, com o que cada um contratou.',
          'Para cada um, apontar o próximo serviço que faz sentido para a necessidade dele.',
          'Montar uma oferta pontual ou um upgrade para os que fizerem sentido.',
          'Criar uma rotina fixa de contato e reativação.',
        ],
      },
      {
        id: 'track-record',
        nome: 'Ficha de case (track record)',
        quando: 'Ao fechar um projeto, para construir autoridade e alimentar conteúdo.',
        passos: [
          'Ponto de partida e problemas identificados.',
          'Estratégias implementadas e decisões que fizeram diferença.',
          'Resultados, com dados e evidências reais.',
          'O que se aprendeu no processo.',
        ],
      },
    ],

    // O que já produzimos a partir deste estudo.
    materiais: [
      {
        titulo: 'Playbook Lumoo: Posts dos clientes',
        tipo: 'Documento Word · Versão 1 · dez/2026',
        resumo:
          'A unidade repetível do serviço de posts: um ciclo completo por cliente, do briefing à publicação, escrito para rodar mesmo quando a Júlia não está em tudo.',
        itens: [
          'Fluxo em 7 etapas: pauta, copy, design, revisão interna, aprovação, agendamento, registro.',
          'Regra "aprovou, agendou": o agendamento não fica para depois.',
          'Os intangíveis da Lumoo escritos: critérios visuais, de texto e de atendimento.',
          'Mensagens-padrão para aprovação, follow-up, ajuste e atraso.',
          'Scorecard de qualidade por post e auditoria mensal.',
          'Ficha do cliente (Laguna Mall, Moriá Saúde, Restaurante Intervalo, BP Centro de Endoscopia).',
          'Treino em 3 passos e preço em camadas.',
        ],
        aviso: 'O documento credita o vídeo a Alex Hormozi, mas ele é do canal Gustavo Private. Corrigir na Versão 2.',
      },
    ],
  },
]
