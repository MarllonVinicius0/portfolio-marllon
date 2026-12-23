// Edite este arquivo para atualizar os textos e itens do portfólio.
// A interface em app/page.tsx renderiza automaticamente estes dados.

export const portfolio = {
  profile: {
    name: "Marllon Vinícius",
    role: "Desenvolvedor de Software",
    photo: "/marllon-profile.png",
    availability: "Disponível para oportunidades em tecnologia",
    introduction:
      "Desenvolvedor de software com formação em Engenharia de Software pela UFC e experiência profissional em React, TypeScript e Next.js. Transformo problemas reais em produtos digitais, combinando desenvolvimento web, organização de processos e uma abordagem centrada nas pessoas.",
    quickFacts: [
      { value: "UFC", label: "Engenharia de Software" },
      { value: "10/10", label: "TCC aprovado" },
      { value: "Brasil", label: "Remoto ou mudança a combinar" },
    ],
  },
  focus: [
    { title: "Desenvolvimento de software", description: "Experiência com interfaces responsivas, integração de APIs e desenvolvimento de aplicações web. Interesse em crescer em full-stack e engenharia de produtos digitais.", tags: ["React", "Next.js", "TypeScript", "APIs"] },
    { title: "Dados e automação", description: "Experimentos com análise de dados, SQL e fluxos automatizados com IA para organizar informações e apoiar decisões.", tags: ["SQL", "Python", "IA aplicada", "Automação"] },
    { title: "Produto e colaboração", description: "Pesquisa com usuários, documentação, ensino e comunicação para entender necessidades e entregar soluções úteis.", tags: ["Design Thinking", "UX", "Comunicação", "Git"] },
  ],
  projects: [
    {
      title: "Kelly Anne Estética — Agendamento online",
      overline: "Projeto principal • Produto digital",
      type: "Web & Negócios",
      status: "Site publicado · Em evolução",
      description:
        "Desenvolvi um site para digitalizar o agendamento de um negócio de estética real. As clientes podem explorar os serviços, escolher data e horário, informar seus dados e encaminhar a confirmação pelo WhatsApp. A solução publicada é a base para uma futura plataforma replicável de gestão e agendamento para pequenos negócios.",
      highlights: ["Fluxo de agendamento em quatro etapas", "Experiência web responsiva para clientes", "Próximos passos: arquitetura multiempresa, automações e indicadores de gestão"],
      demoUrl: "https://www.kellyanneestetica.com.br",
      tags: ["UX", "Responsividade", "Produto", "Agendamento", "WhatsApp"],
    },
    {
      title: "Aplicação gamificada para pessoas com Parkinson",
      overline: "TCC • Saúde digital",
      type: "Pesquisa & Produto",
      status: "TCC aprovado · Nota 10",
      description:
        "Concepção e prototipação de uma aplicação móvel para apoiar a rotina terapêutica de pessoas com Doença de Parkinson, reunindo adesão medicamentosa, exercícios, acessibilidade e acompanhamento do cuidador. A pesquisa contou com 41 participações elegíveis (38 pacientes e 3 cuidadores), que orientaram as decisões de prototipação.",
      highlights: ["Pesquisa com usuários reais", "Requisitos fundamentados nos resultados", "Prototipação centrada na acessibilidade"],
      demoUrl: null,
      tags: ["Design Thinking", "Gamificação", "Acessibilidade", "UX Research"],
    },
    {
      title: "MENNU — gestão de unidades alimentares",
      overline: "BMO • Experiência de estágio",
      type: "Desenvolvimento Web",
      status: "Projeto em equipe",
      description:
        "Atuação como desenvolvedor front-end na equipe do MENNU, uma plataforma de gestão de unidades alimentares. Contribuí com fluxos de autenticação, recuperação de senha, cardápios e melhorias de interface, incluindo integração com APIs, filtros, paginação e tratamento de estados.",
      highlights: ["Trabalho em sprints", "Integração com APIs REST", "Melhorias de responsividade e experiência de uso"],
      demoUrl: null,
      tags: ["Next.js", "TypeScript", "React Query", "Chakra UI"],
      gallery: [
        {
          "title": "Visão geral",
          "description": "Navegação e módulos disponíveis",
          "shots": [
            {
              "src": "/projects/mennu-dashboard.png",
              "width": 1510,
              "height": 317,
              "alt": "Cartões de navegação dos módulos do MENNU",
              "caption": "Visão dos módulos do produto.",
              "source": "Sistema local"
            }
          ]
        },
        {
          "title": "Autenticação",
          "description": "Login e recuperação de senha",
          "shots": [
            {
              "src": "/projects/mennu-login.png",
              "width": 1600,
              "height": 900,
              "alt": "Tela de login do MENNU com campos de e-mail e senha",
              "caption": "Acesso à plataforma.",
              "source": "Protótipo Figma"
            },
            {
              "src": "/projects/mennu-recuperar-senha.png",
              "width": 1600,
              "height": 900,
              "alt": "Tela de recuperação de senha por e-mail",
              "caption": "Solicitação de link de recuperação de senha.",
              "source": "Protótipo Figma"
            }
          ]
        },
        {
          "title": "Cardápios",
          "description": "Listagem, filtros e criação de cardápios",
          "shots": [
            {
              "src": "/projects/mennu-cardapios-figma.png",
              "width": 1600,
              "height": 900,
              "alt": "Protótipo do módulo de cardápios com filtros, cartões e tabela",
              "caption": "Listagem e filtros de cardápios.",
              "source": "Protótipo Figma"
            },
            {
              "src": "/projects/mennu-novo-cardapio.png",
              "width": 1600,
              "height": 900,
              "alt": "Formulário de novo cardápio com data, unidade, tipo e horários",
              "caption": "Informações básicas para cadastrar um cardápio.",
              "source": "Protótipo Figma"
            }
          ]
        },
        {
          "title": "Estoque",
          "description": "Itens, busca e gestão de insumos",
          "shots": [
            {
              "src": "/projects/mennu-estoque-figma.png",
              "width": 1600,
              "height": 900,
              "alt": "Protótipo de estoque com indicadores, pesquisa e lista de itens",
              "caption": "Visão de estoque com dados ilustrativos.",
              "source": "Protótipo Figma"
            },
            {
              "src": "/projects/mennu-estoque.png",
              "width": 1502,
              "height": 375,
              "alt": "Interface de estoque com campo de busca, tabela vazia e paginação",
              "caption": "Busca, listagem e paginação, sem registros reais.",
              "source": "Sistema local"
            }
          ]
        },
        {
          "title": "Relatórios",
          "description": "Indicadores de consumo e visualização de dados",
          "shots": [
            {
              "src": "/projects/mennu-relatorios-graficos.png",
              "width": 1600,
              "height": 901,
              "alt": "Protótipo de relatórios de cardápios com filtros e gráfico de consumo",
              "caption": "Gráficos de consumo por tipo de refeição (dados ilustrativos).",
              "source": "Protótipo Figma"
            }
          ]
        }
      ],
    },
    {
      title: "Automação editorial com inteligência artificial",
      overline: "Café em Prod • Fluxo de conteúdo",
      type: "Automação & IA",
      status: "Projeto aplicado",
      description: "Automação criada para apoiar a produção de um podcast diário de notícias de tecnologia: coleta informações de newsletters recebidas por e-mail e organiza um roteiro de gravação no Notion com apoio do ChatGPT.",
      highlights: ["Organização de informações", "Automação de um processo recorrente", "Integração de ferramentas de produtividade"],
      demoUrl: null,
      tags: ["ChatGPT", "Notion", "Automação", "Produção de conteúdo"],
    },
    {
      title: "Hoje no RU — cardápio universitário",
      overline: "Projeto independente • Automação",
      type: "Full-stack & Automação",
      status: "Site publicado · Em evolução",
      description: "Aplicação publicada para facilitar a consulta ao cardápio diário do Restaurante Universitário da UFC Russas. Integra coleta automatizada na fonte oficial, uma API FastAPI e uma interface Next.js, com cache e tratamento de falhas. A integração com Telegram está preparada para ativação futura.",
      highlights: ["Coleta automatizada na fonte oficial da UFC", "API no Render e frontend na Vercel", "Cache por data e tratamento de cardápios não publicados"],
      demoUrl: "https://hoje-no-ru.vercel.app",
      tags: ["Python", "FastAPI", "BeautifulSoup", "Next.js", "Telegram"],
    },
  ],
  github: {
    username: "MarllonVinicius0",
    profileUrl: "https://github.com/MarllonVinicius0",
    projects: [
      {
        repository: "kellyanneestetica.com.br",
        title: "Kelly Anne Estética — Agendamento online",
        type: "Produto em produção • Projeto independente",
        description: "Explore o site real de um negócio de estética e o fluxo de escolha de serviço, data e horário. Este é o principal produto independente que estou evoluindo.",
        tags: ["Agendamento", "UX", "Web", "WhatsApp"],
        repositoryUrl: null,
        demoUrl: "https://www.kellyanneestetica.com.br",
      },
      {
        repository: "hoje-no-ru.vercel.app",
        title: "Hoje no RU — Cardápio universitário",
        type: "Aplicação publicada • Full-stack & Automação",
        description: "Consulte o almoço e o jantar do Restaurante Universitário da UFC Russas, coletados automaticamente da fonte oficial. A aplicação trata dias sem cardápio publicado e oferece atualização sob demanda.",
        tags: ["Next.js", "FastAPI", "Python", "BeautifulSoup"],
        repositoryUrl: null,
        demoUrl: "https://hoje-no-ru.vercel.app",
      },
      {
        repository: "tokhistory",
        title: "TokHistory",
        type: "Aplicação web • Privacidade",
        description:
          "Aplicação que organiza o histórico de vídeos curtidos do TikTok a partir do JSON oficial. Todo o processamento acontece no navegador, com filtros, ordenação, paginação e player incorporado.",
        tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
        repositoryUrl: "https://github.com/MarllonVinicius0/tokhistory",
        demoUrl: "https://tokhistory.vercel.app",
      },
      {
        repository: "to_do_api",
        title: "API de gerenciamento de tarefas",
        type: "Back-end • API REST",
        description:
          "API documentada para criar, listar, atualizar e remover tarefas, com persistência no MongoDB Atlas, validação de status e deploy no Render.",
        tags: ["Python", "Flask", "MongoDB", "Swagger"],
        repositoryUrl: "https://github.com/MarllonVinicius0/to_do_api",
        demoUrl: "https://to-do-api-fi7j.onrender.com",
      },
      {
        repository: "frotend-grupo02",
        title: "Portal de inscrição em eventos",
        type: "Trainee • Projeto em equipe",
        description:
          "Aplicação web construída durante o programa de trainee, com navegação entre telas, integração HTTP e componentes reutilizáveis para uma experiência de inscrição em eventos.",
        tags: ["React", "Ant Design", "Axios", "Styled Components"],
        repositoryUrl: "https://github.com/MarllonVinicius0/frotend-grupo02",
        demoUrl: null,
      },
      {
        repository: "Projeto-01",
        title: "Saúde Mental Importa",
        type: "Front-end • Experiência web",
        description:
          "Site responsivo de conscientização sobre saúde mental com tema claro e escuro persistido, menu mobile, validação de formulário e conteúdo semântico.",
        tags: ["HTML", "CSS", "JavaScript", "Responsividade"],
        repositoryUrl: "https://github.com/MarllonVinicius0/Projeto-01",
        demoUrl: "https://projeto-03-eight.vercel.app",
      },
    ],
  },
  experience: [
    {
      period: "nov 2026",
      role: "Ministrante • Desenvolvimento Web",
      organization: "UFC Campus Russas / PET",
      description: "Minicurso introdutório de HTML e CSS para ingressantes de Engenharia de Software e Ciência da Computação, ministrado em colaboração nos dias 5 e 6 de novembro.",
      skills: ["HTML", "CSS", "Didática", "Comunicação"],
    },
    {
      period: "abr 2026 — atual",
      role: "Desenvolvedor Front-end • Estágio",
      organization: "BMO",
      description:
        "Atuação no MENNU em sprints, pull requests e revisão de código, implementando autenticação, recuperação de senha, cardápios, filtros e tratamento de erros.",
      skills: ["Next.js", "React", "TypeScript", "APIs REST"],
    },
    {
      period: "jun 2025 — jan 2026",
      role: "Desenvolvedor de Software",
      organization: "Include Jr.",
      description:
        "Experiência prática em back-end com Flask e MongoDB e em front-end com React, Ant Design e Styled Components, trabalhando em equipe e documentando entregas.",
      skills: ["React", "Python", "Flask", "MongoDB"],
    },
    {
      period: "2025 — mar 2026",
      role: "Bolsista",
      organization: "PET Tecnologia da Informação",
      description:
        "Participação em projetos de ensino, comunicação e produção de conteúdo, aproximando tecnologia, universidade e comunidade.",
      skills: ["Comunicação", "Conteúdo", "Colaboração", "Ensino"],
    },
    {
      period: "nov 2023 — atual",
      role: "Host",
      organization: "Podcast Quarta Dimensão",
      description:
        "Condução de entrevistas com profissionais de tecnologia sobre inteligência artificial, visão computacional, software e mercado, fortalecendo comunicação, liderança e networking.",
      skills: ["Comunicação", "Liderança", "Entrevistas", "Networking"],
    },
    {
      period: "set — dez 2023",
      role: "Professor voluntário de Matemática",
      organization: "Aprova UFC",
      description:
        "Aulas de matemática para estudantes da rede pública com foco na preparação para o ENEM, desenvolvendo didática e trabalho em equipe.",
      skills: ["Ensino", "Didática", "Comunicação", "Matemática"],
    },
    {
      period: "nov 2021 — jan 2022",
      role: "Estagiário de suporte técnico",
      organization: "Instituto Federal do Pará",
      description:
        "Manutenção, formatação e limpeza de computadores e notebooks, instalação de software e suporte técnico básico.",
      skills: ["Suporte técnico", "Manutenção", "Hardware", "Software"],
    },
  ],
  strengths: [
    "Desenvolvimento front-end",
    "Integração com APIs",
    "Experiência do usuário",
    "Documentação técnica",
    "Trabalho em equipe",
    "Aprendizado contínuo",
    "Organização de processos",
    "Comunicação e colaboração",
    "Pesquisa com usuários",
  ],
  technologies: [
    "React",
    "TypeScript",
    "Next.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Styled Components",
    "Ant Design",
    "React Query",
    "Python",
    "Flask",
    "Node.js",
    "C#",
    ".NET",
    "MongoDB",
    "PostgreSQL",
    "SQL",
    "Prisma",
    "APIs REST",
    "Git",
    "GitHub",
    "Vite",
    "Expo Go",
  ],
  education: [
    {
      institution: "Universidade Federal do Ceará (UFC)",
      course: "Bacharelado em Engenharia de Software",
      period: "2022 — jan 2027 (previsão de conclusão formal)",
    },
    {
      institution: "Instituto Federal do Pará (IFPA)",
      course: "Técnico Integrado em Eletroeletrônica",
      period: "2019 — 2022",
    },
  ],
  learning: ["Arquitetura SaaS multiempresa", "IA e agentes", "Dashboards e análise de dados", "Segurança e infraestrutura"],
  languages: ["Inglês intermediário", "Espanhol intermediário"],
  contact: {
    email: "marllonvinicius.dev@gmail.com",
    whatsapp:
      "https://wa.me/5594991742970?text=Ol%C3%A1%20Marllon!%20Gostei%20do%20seu%20portif%C3%B3lio.",
    linkedin:
      "https://www.linkedin.com/in/marllon-vin%C3%ADcius-de-sousa-pinheiro-240588191/",
    resume: "/cv-marllon-vinicius.pdf",
  },
};
