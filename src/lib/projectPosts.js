// Each page of the project's PDF, exported as /projects-img/<folder>/01.webp, 02.webp...
function getSlides(folder, count) {
  return Array.from(
    { length: count },
    (_, index) => `/projects-img/${folder}/${String(index + 1).padStart(2, '0')}.webp`,
  )
}

// Projects shown as social-style posts in About me, newest first
export const PROJECT_POSTS = [
  {
    id: 'hoodi',
    title: 'Hoodi',
    slides: getSlides('hoodi', 11),
    pdf: '/projects-docs/hoodi.pdf',
    award: { en: 'Winners at @FIAP CitizenTech', pt: 'Vencedores do @FIAP CitizenTech' },
    intro: {
      en: 'A mobile security app for those walking home at night!',
      pt: 'Um app de segurança para quem volta a pé para casa à noite!',
    },
    detailsTitle: {
      en: 'How Hoodi provides a solution:',
      pt: 'Como o Hoodi resolve isso:',
    },
    details: {
      en: [
        'It cross-references the user’s location with a risk grid based on public records from the SSP-SP (São Paulo State Secretariat of Public Security), with all calculations performed locally on the user’s phone.',
        'When the risk level increases, it sends an alert via a smartwatch or the "Hoodi Pet", a keychain device equipped with an ESP32 chip that vibrates and displays an icon (a "face").',
        'It compares walking routes to identify the one with the lowest recorded risk.',
        'The "Request Help" feature notifies trusted contacts via a push notification, including the user’s approximate location.',
      ],
      pt: [
        'Cruza a localização do usuário com uma grade de risco feita com dados públicos da SSP-SP (Secretaria de Segurança Pública de São Paulo), com todos os cálculos feitos no próprio celular.',
        'Quando o nível de risco sobe, envia um alerta pelo relógio ou pelo "Hoodi Pet", um chaveiro com chip ESP32 que vibra e mostra um ícone (uma "carinha").',
        'Compara rotas a pé para encontrar a de menor risco registrado.',
        'O "Pedir ajuda" avisa contatos de confiança por notificação push, com a localização aproximada do usuário.',
      ],
    },
    skills: ['Mobile Applications', 'Design Thinking', 'C#', 'Software Architecture', 'TypeScript'],
    links: [
      { type: 'site', label: 'Site', url: 'https://hoodi-one.vercel.app/' },
      { type: 'github', label: 'App', url: 'https://github.com/NeugeMa/hoodi' },
      { type: 'github', label: 'API', url: 'https://github.com/APB-Abner/Hoodi' },
    ],
  },
  {
    id: 'sast-platform',
    title: 'SAST Platform: Static Security Analysis for Java Repositories',
    slides: getSlides('sast', 6),
    pdf: '/projects-docs/sast-platform.pdf',
    intro: {
      en: 'Built a SAST platform that analyzes Java code from public GitHub repositories without executing it.',
      pt: 'Desenvolvi uma plataforma SAST que analisa código Java de repositórios públicos do GitHub sem executá-lo.',
    },
    paragraphs: {
      en: [
        'It combines deterministic AST-based rules, taint tracing, and advisory insights from a local LLM (Ollama).',
        'The system uses an asynchronous architecture with RabbitMQ, PostgreSQL (outbox pattern), and background workers, and degrades gracefully if the AI is unavailable.',
        'For more tests: test@gmail.com / 123456',
      ],
      pt: [
        'Ela combina regras determinísticas baseadas em AST, rastreamento de taint e insights consultivos de um LLM local (Ollama).',
        'O sistema usa uma arquitetura assíncrona com RabbitMQ, PostgreSQL (padrão outbox) e workers em segundo plano, e continua funcionando de forma controlada caso a IA esteja indisponível.',
        'Para testar: test@gmail.com / 123456',
      ],
    },
    skills: ['Java', 'Data Analysis', 'DevOps'],
    links: [
      { type: 'site', label: 'Site', url: 'https://plataforma-sast-cyber.vercel.app/login' },
      { type: 'github', label: 'GitHub', url: 'https://github.com/EduDalla/plataforma-sast' },
    ],
  },
]
