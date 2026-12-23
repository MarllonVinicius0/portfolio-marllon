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
        "Desenvolvimento de fluxos de autenticação, recuperação de senha e cardápios em uma plataforma multiempresa, com atenção a contratos de API, estados de interface, filtros, paginação e revisão de código.",
      highlights: ["Trabalho em sprints", "Integração com APIs REST", "Melhorias de responsividade e experiência de uso"],
      demoUrl: null,
      tags: ["Next.js", "TypeScript", "React Query", "Chakra UI"],
    },
    {
      title: "Kelly Anne Estética — Agendamento online",
      overline: "Projeto independente • Produto digital",
      type: "Web & Negócios",
      status: "Site publicado · Em evolução",
      description:
        "Site profissional e experiência de agendamento para um negócio de estética. O cliente pode conhecer os serviços, selecionar a data e o horário, informar seus dados e encaminhar a confirmação pelo WhatsApp. O projeto é a base para explorar uma solução de gestão replicável para pequenos negócios.",
      highlights: ["Fluxo de agendamento em quatro etapas", "Experiência web responsiva", "Aplicação para uma necessidade de negócio real"],
      demoUrl: "https://www.kellyanneestetica.com.br",
      tags: ["UX", "Responsividade", "Produto", "Agendamento", "WhatsApp"],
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
  ],
  github: {
    username: "MarllonVinicius0",
    profileUrl: "https://github.com/MarllonVinicius0",
    projects: [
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
      period: "abr — mai 2026",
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
