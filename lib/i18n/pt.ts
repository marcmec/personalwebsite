import type { Dictionary } from './types'

export const pt: Dictionary = {
  meta: {
    title: 'Marcos Vinícius Bento, engenheiro de software e professor',
    description:
      'Engenheiro de software fullstack, criador do Nosso Chef e do Divisus, líder técnico de frontend e professor universitário em Maceió.',
  },
  skipToContent: 'Pular para o conteúdo',
  nav: {
    label: 'Seções',
    products: 'Produtos',
    experience: 'Experiência',
    quests: 'Quest log',
    skills: 'Skills',
  },
  otherLanguage: { short: 'EN', label: 'View this site in English' },
  hero: {
    modeLabel: 'Escolha o modo',
    modes: {
      dev: {
        label: 'Dev',
        headline: 'Construo produtos web e mobile, da ideia ao deploy.',
        text: 'Sou engenheiro de software há mais de 6 anos, com foco em TypeScript, React e Next.js. Lidero o frontend da Impulsa Educacional e criei o Nosso Chef e o Divisus.',
        sceneLabel: 'Modelo 3D de um computador de ficção científica',
      },
      professor: {
        label: 'Professor',
        headline: 'Ensino quem vai construir o próximo software.',
        text: 'Sou professor na UNIMA/AFYA desde 2024, com aulas de engenharia de software, inteligência artificial e estruturas de dados. Faço doutorado em Ciência da Computação na UFPE.',
        sceneLabel: 'Modelo 3D de uma sala de aula',
      },
    },
    sceneError: 'Não foi possível carregar a cena 3D neste navegador.',
    sceneHint: 'Arraste para girar',
  },
  products: {
    title: 'Produtos',
    intro: 'Dois produtos que criei e mantenho, do código às decisões de negócio.',
    roleLabel: 'Meu papel',
    items: [
      {
        id: 'nosso-chef',
        name: 'Nosso Chef',
        tagline: 'O que cozinhar com o que já tem em casa',
        description:
          'Assistente de cozinha que parte da sua despensa e das pessoas que vão comer para sugerir receitas, montar o cardápio e preparar a lista de compras.',
        highlights: [
          'Alergias, intolerâncias e dietas são conferidas em cada receita por regras em código. A IA propõe trocas e o domínio decide o que é permitido.',
          'O mesmo pacote de regras em TypeScript roda no app e na API.',
          'Preparo guiado com timers e funcionamento offline com sincronização.',
        ],
        role: 'Criador e desenvolvedor',
        stack: ['TypeScript', 'React Native', 'Expo', 'Node.js', 'Hono', 'PostgreSQL', 'Claude API'],
        links: [{ label: 'Abrir o Nosso Chef', href: 'https://nossochef.com.br' }],
      },
      {
        id: 'divisus',
        name: 'Divisus',
        tagline: 'A conta da mesa dividida sem discussão',
        description:
          'Plataforma em tempo real para bares e restaurantes gerenciarem mesas e pedidos, e para grupos de amigos dividirem a conta.',
        highlights: [
          'Mesas, pedidos e contas atualizados em tempo real para todos na mesa.',
          'Funciona para o estabelecimento e também no modo pessoal, sem depender de um restaurante parceiro.',
          'Venceu um programa local de aceleração de startups.',
        ],
        role: 'Fundador, CEO e desenvolvedor líder',
        stack: ['TypeScript', 'Next.js', 'React Native', 'Firebase', 'WebSockets', 'Vercel'],
        links: [
          { label: 'Visitar o site', href: 'https://www.divisus.com.br' },
          { label: 'Ver na Google Play', href: 'https://play.google.com/store/apps/details?id=com.billController' },
        ],
      },
    ],
    othersTitle: 'Projetos anteriores',
    others: [
      {
        name: 'PianoGo',
        description: 'Aplicativo de música para a masterclass do professor Waldenberg. O endereço hoje leva ao Pianisy.',
        href: 'https://pianogo.app',
        linkLabel: 'Visitar',
      },
      {
        name: 'Smzinho',
        description:
          'Meu primeiro app Android, com mais de mil downloads. Aproximava um streamer do público com playlists e avisos de vídeos novos. Descontinuado.',
        href: 'https://github.com/marcmec/Smzinho',
        linkLabel: 'Ver o código',
      },
    ],
  },
  experience: {
    title: 'Experiência',
    jobs: [
      {
        period: 'Dez 2024 até hoje',
        role: 'Desenvolvedor e líder técnico de frontend',
        company: 'Impulsa Educacional',
        points: [
          'Lidero a arquitetura do frontend e a implementação de UI/UX.',
          'Cuido de code review, testes e mentoria de desenvolvedores juniores.',
          'Defini o GitFlow da equipe, aplico Extreme Programming e gerencio os deploys no AWS Amplify.',
        ],
      },
      {
        period: 'Jan 2024 até hoje',
        role: 'Professor universitário',
        company: 'UNIMA / AFYA',
        points: [
          'Leciono Engenharia de Software, Inteligência Artificial, Estrutura de Dados Avançada, Análise de Algoritmos, Organização de Computadores e Fundamentos da Programação.',
          'Oriento trabalhos de conclusão de curso em Ciência da Computação.',
        ],
      },
      {
        period: 'Set 2023 até hoje',
        role: 'Fundador, CEO e desenvolvedor líder',
        company: 'Divisus',
        points: ['Respondo pela visão do produto, pela arquitetura fullstack e pelos deploys em produção.'],
      },
      {
        period: 'Dez 2020 a jan 2023',
        role: 'Desenvolvedor frontend',
        company: 'Next Opinion',
        points: [
          'Desenvolvi plataformas educacionais web e mobile, entre elas Stepforma e NextHome, com React, React Native e TypeScript.',
        ],
      },
    ],
    educationTitle: 'Formação',
    education: [
      {
        period: '2026 até hoje',
        role: 'Doutorado em Ciência da Computação',
        company: 'Centro de Informática da Universidade Federal de Pernambuco (CIn/UFPE)',
        points: [
          'Pesquiso a avaliação de sistemas críticos por meio de modelagem, com foco em confiabilidade, disponibilidade e dependabilidade.',
          'Faço parte do grupo MoDCS, com orientação do professor Dr. Paulo Maciel.',
        ],
      },
      {
        period: '2020 a 2022',
        role: 'Mestrado em Informática',
        company: 'Universidade Federal de Alagoas (UFAL)',
        points: ['Pesquisa em aprendizagem de máquina para o prognóstico de pacientes com septicemia.'],
      },
      {
        period: '2014 a 2019',
        role: 'Engenharia Mecatrônica',
        company: 'Centro Universitário Tiradentes (UNIT)',
        points: ['Trabalho final sobre monitoramento remoto de temperatura com ESP8266 e IIoT.'],
      },
    ],
  },
  quests: {
    title: 'Quest log',
    intro: 'As missões que me trouxeram até aqui.',
    inProgressLabel: 'em andamento',
    items: [
      { year: '2013', text: 'Primeiro contato com programação, usando Lego Mindstorms' },
      { year: '2017', text: 'Primeiro app Android publicado, o Smzinho' },
      { year: '2019', text: 'Formado em Engenharia Mecatrônica' },
      { year: '2020', text: 'Início no desenvolvimento web' },
      { year: '2022', text: 'Mestre em Informática pela UFAL' },
      { year: '2024', text: 'Professor de computação na UNIMA' },
      { year: '2025', text: 'Primeiro SaaS publicado, o Divisus, e vitória em um programa local de aceleração' },
      { year: '2026', text: 'Nosso Chef no ar' },
      { year: '2026', text: 'Doutorado em Ciência da Computação no CIn/UFPE', inProgress: true },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { name: 'Linguagens', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'Kotlin'] },
      { name: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Chakra UI', 'Ant Design', 'Three.js'] },
      { name: 'Mobile', items: ['React Native', 'Expo', 'Android nativo'] },
      { name: 'Backend e dados', items: ['Node.js', 'Hono', 'Express', 'Firebase', 'WebSockets', 'PostgreSQL', 'MySQL', 'MongoDB'] },
      {
        name: 'Engenharia de IA',
        items: [
          'Claude API',
          'Saída estruturada com Zod',
          'Validação das respostas por regras em código',
          'Cache de prompts',
          'Controle de custo',
          'Machine learning em Python',
        ],
      },
      { name: 'Entrega', items: ['Git', 'CI/CD', 'Docker', 'Vercel', 'AWS Amplify', 'Scrum e XP'] },
    ],
  },
  about: {
    title: 'Fora do código',
    text: 'Nasci em Maceió, Alagoas. Gosto de pizza, café, música, filmes, jogos, futebol, academia e desenho. Treino jiu-jítsu desde março de 2025 e sou faixa branca com 2 graus.',
    photoAlt: 'Marcos Vinícius sorrindo com uma bebida azul iluminada',
  },
  footer: {
    title: 'Vamos conversar?',
    text: 'O LinkedIn é o melhor caminho para falar comigo.',
    credits: 'Modelos 3D',
    by: 'por',
    newTab: 'abre em nova aba',
  },
}
