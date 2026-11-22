import type { Project } from '../../types';

// TODO: para usar capturas reais, salve em public/projetos/ e preencha `screenshot` (ex.: '/projetos/agrogestor.png').
export const projects: Project[] = [
  {
    id: 'agrogestor',
    name: 'AgroGestor',
    tagline: 'Gestão moderna de rebanho leiteiro',
    description:
      'Aplicação para organizar o rebanho leiteiro, acompanhar ordenhas e eventos, registrar receitas e despesas e reunir informações em relatórios.',
    status: 'Em produção',
    accent: '#22c55e',
    previewUrl: 'agrogestor-br.vercel.app',
    highlights: [
      'Cadastre animais e acompanhe indicadores e produção do rebanho',
      'Organize ordenhas, tarefas, saúde e reprodução em um só lugar',
      'Registre receitas e despesas e acompanhe o resumo financeiro',
      'Filtre relatórios e baixe uma planilha Excel com dados de gestão',
      'Importe e exporte o rebanho em JSON e acesse sua conta com recuperação de senha',
    ],
    stack: {
      frontend: ['react', 'typescript', 'vite', 'reactrouter', 'axios', 'css3', 'tailwindcss', 'exceljs'],
      backend: ['java', 'springboot', 'springsecurity', 'springmail', 'jwt', 'bcrypt', 'swagger'],
      data: ['mariadb', 'springdata', 'hibernate'],
      infra: ['oraclecloud', 'docker', 'nginx', 'letsencrypt', 'githubactions', 'vercel', 'maven'],
      quality: ['eslint', 'vitest', 'testinglibrary', 'jsdom', 'junit', 'mockito', 'mockmvc', 'testcontainers', 'jacoco'],
    },
    featuredNodeId: 'api',
    architecture: [
      {
        id: 'usuario',
        name: 'Usuário',
        role: 'Navegador, tablet ou celular',
        icon: 'globe',
        tech: [],
        title: 'Interface responsiva e acessível',
        description:
          'O produtor acessa o painel pelo computador, tablet ou celular, com recursos de navegação por teclado e preferência de tema.',
        points: [
          'Tema claro e escuro',
          'Controles identificados e navegação por teclado',
          'Suporte à preferência por movimento reduzido',
        ],
      },
      {
        id: 'frontend',
        name: 'Frontend',
        role: 'React + Vite na Vercel',
        icon: 'code',
        tech: ['react', 'typescript', 'vite'],
        title: 'SPA em React 19 + TypeScript',
        description:
          'Aplicação de página única publicada na Vercel. O Axios envia o token JWT em todas as chamadas e, ao receber um 401, limpa a sessão e leva o usuário ao login.',
        points: [
          'React Router com guards de rota pública e protegida',
          'Dados de gestão carregados e salvos pela API',
          'Backup de animais em JSON e relatórios em Excel com ExcelJS',
          'Testes com Vitest e Testing Library usando respostas simuladas',
        ],
      },
      {
        id: 'proxy',
        name: 'Nginx',
        role: 'Proxy reverso + HTTPS',
        icon: 'lock',
        tech: ['nginx', 'letsencrypt'],
        title: 'Ponto único de entrada',
        description:
          'Todo o tráfego chega por HTTPS ao Nginx, que encaminha as requisições ao container da API. Os certificados vêm do Let’s Encrypt e são renovados automaticamente pelo Certbot.',
        points: [
          'Renovação agendada por systemd timer',
          'Aplicações desacopladas da camada pública',
          'Facilita organizar endpoints e expandir a infraestrutura',
        ],
      },
      {
        id: 'api',
        name: 'AgroGestor API',
        role: 'Spring Boot 4 em Docker',
        icon: 'api',
        tech: ['java', 'springboot', 'docker'],
        title: 'API REST em camadas',
        description:
          'API em Java 17 e Spring Boot 4, organizada em controllers, services e repositories. Um filtro JWT autentica as requisições e os dados são associados a cada usuário.',
        points: [
          'Cadastro com confirmação de e-mail e recuperação de senha por token de uso único',
          'Rebanho, ordenhas, tarefas, eventos, financeiro e relatórios',
          'JUnit, Mockito e MockMvc; integração com MariaDB em Testcontainers e cobertura JaCoCo',
          'Swagger/OpenAPI, Bean Validation e tratamento global de exceções',
        ],
      },
      {
        id: 'dados',
        name: 'MariaDB',
        role: 'VM de dados · rede privada',
        icon: 'database',
        tech: ['mariadb'],
        title: 'Persistência separada da aplicação',
        description:
          'O banco roda em uma VM própria, e a API conversa com ele pela rede privada da infraestrutura. Separar aplicação e dados permite evoluir e administrar cada camada de forma independente.',
        points: [
          'Persistência relacional via JPA/Hibernate',
          'Comunicação pela rede privada entre as VMs',
          'A mesma VM de dados também hospeda o MongoDB de outros serviços',
        ],
      },
    ],
    links: [
      { label: 'Ver online', href: 'https://agrogestor-br.vercel.app', icon: 'external' },
      { label: 'Swagger da API', href: 'https://agrogestor-api.duckdns.org/swagger-ui.html', icon: 'docs' },
      { label: 'Código da API', href: 'https://github.com/ALVAROVELAME/agrogestor-api', icon: 'api' },
      { label: 'Frontend no GitHub', href: 'https://github.com/ALVAROVELAME/agrogestor-frontend', icon: 'github' },
    ],
  },
  {
    id: 'ctoperacional',
    name: 'CtOperacional',
    tagline: 'Kanban e Pomodoro para equipes com foco',
    description:
      'Controle operacional com quadro Kanban, lista detalhada, relatórios e um Pomodoro integrado que se vincula às tarefas e registra o histórico de foco.',
    status: 'Em produção',
    accent: '#8b5cf6',
    previewUrl: 'ctoperacional.vercel.app',
    highlights: [
      'Kanban com drag & drop, criação inline por coluna e painel lateral de foco',
      'Pomodoro com notificação, som (Web Audio) e contador diário',
      'Atalhos de teclado (N, /, P), Command Palette e toasts com desfazer',
      'Frontend testado com Vitest, React Testing Library, jsdom e mocks de Axios',
      'API testada com xUnit, WebApplicationFactory, SQLite em memória, FluentAssertions e cobertura Coverlet',
    ],
    stack: {
      frontend: ['react', 'typescript', 'vite', 'reactrouter', 'axios', 'css3', 'tailwindcss'],
      backend: ['csharp', 'dotnet', 'efcore', 'jwt', 'swagger', 'mailkit', 'bcrypt'],
      data: ['mysql', 'mariadb'],
      infra: ['oraclecloud', 'docker', 'nginx', 'letsencrypt', 'githubactions', 'vercel'],
      quality: ['eslint', 'vitest', 'testinglibrary', 'xunit', 'sqlite', 'fluentassertions', 'coverlet'],
    },
    featuredNodeId: 'api',
    architecture: [
      {
        id: 'usuario',
        name: 'Equipe',
        role: 'Navegador',
        icon: 'globe',
        tech: [],
        title: 'Quadro de tarefas no navegador',
        description:
          'A equipe organiza o trabalho em colunas, arrasta cards entre etapas e usa o Pomodoro sem sair da tela.',
        points: ['Kanban com drag & drop', 'Atalhos de teclado (N, /, P) e Ctrl+K', 'Notificação do navegador e som ao fim do ciclo'],
      },
      {
        id: 'frontend',
        name: 'Frontend',
        role: 'React + Vite na Vercel',
        icon: 'code',
        tech: ['react', 'typescript', 'vite'],
        title: 'SPA com React 19, TypeScript e Tailwind CSS 4',
        description:
          'Contextos gerenciam autenticação, tarefas e notificações. A aplicação oferece cadastro, confirmação de e-mail e recuperação de senha; o dashboard é carregado sob demanda.',
        points: [
          'AuthContext, TarefasContext e ToastContext',
          'Atualizações otimistas com reversão em caso de erro e cache de leitura por conta',
          'Histórico diário de foco e backup de tarefas em JSON',
        ],
      },
      {
        id: 'proxy',
        name: 'Nginx',
        role: 'Proxy da VM compartilhada',
        icon: 'lock',
        tech: ['nginx'],
        title: 'Entrada compartilhada com as outras APIs',
        description:
          'O Nginx da VM recebe as requisições do frontend e as encaminha para a porta local do container da API, que fica acessível só pelo loopback da máquina.',
        points: ['Container publicado em 127.0.0.1', 'Proxy compartilhado entre os serviços da VM', 'Serviços independentes, cada um em seu container'],
      },
      {
        id: 'api',
        name: 'CtOperacional API',
        role: 'ASP.NET Core 8 em Docker',
        icon: 'api',
        tech: ['csharp', 'dotnet', 'docker'],
        title: 'API em camadas com testes',
        description:
          'API REST em camadas para autenticação, tarefas e eventos Pomodoro, com JWT, senhas protegidas por BCrypt e documentação Swagger.',
        points: [
          'EF Core 8 com migrations aplicadas na inicialização por padrão',
          'Confirmação de cadastro e recuperação de senha via MailKit/SMTP com STARTTLS',
          'Testes unitários e de integração HTTP com banco isolado por caso',
          'Recuperação de senha com token de uso único, expiração e limite de requisições',
        ],
      },
      {
        id: 'dados',
        name: 'MySQL / MariaDB',
        role: 'Banco relacional',
        icon: 'database',
        tech: ['mysql', 'mariadb'],
        title: 'Persistência com EF Core',
        description:
          'Usuários, tarefas e eventos Pomodoro ficam em MySQL/MariaDB, acessados pelo EF Core com o provider Pomelo. O banco é externo ao Compose da API.',
        points: [
          'Tarefas associadas ao usuário autenticado',
          'Prioridade, prazo, status e contador de Pomodoros',
          'Migrations versionam o esquema, incluindo a recuperação de senha',
        ],
      },
    ],
    links: [
      { label: 'Ver online', href: 'https://ctoperacional.vercel.app/', icon: 'external' },
      { label: 'Swagger da API', href: 'https://controle-operacional-api.duckdns.org/swagger/index.html', icon: 'docs' },
      { label: 'Frontend no GitHub', href: 'https://github.com/ALVAROVELAME/controleoperacional-frontend', icon: 'github' },
      { label: 'Código da API', href: 'https://github.com/ALVAROVELAME/sistema-controle-operacional-api', icon: 'api' },
    ],
  },
  {
    id: 'controle-de-insumos',
    name: 'Controle de Insumos',
    tagline: 'Estoque, fornecedores e movimentações',
    description:
      'Sistema para organizar insumos e fornecedores e registrar compras, vendas e ajustes de estoque, com cálculo automático de estoque e total por usuário.',
    status: 'Em produção',
    accent: '#f59e0b',
    previewUrl: 'ctinsumos.vercel.app',
    highlights: [
      'Cadastre insumos e fornecedores e acompanhe compras, vendas e ajustes em um só lugar',
      'Visualize indicadores e gráficos de estoque, compras, vendas, lucro e margem',
      'Identifique itens que precisam de reposição com alertas de estoque',
      'Filtre movimentações, exporte em CSV e baixe um backup em JSON',
      'Acesse seus dados com uma conta pessoal e recupere a senha por e-mail',
    ],
    stack: {
      frontend: ['react', 'typescript', 'vite', 'reactrouter', 'axios', 'css3', 'tailwindcss'],
      backend: ['nodejs', 'typescript', 'fastify', 'zod', 'jwt', 'bcrypt', 'swagger'],
      data: ['mongodb', 'mongoose'],
      infra: ['oraclecloud', 'docker', 'nginx', 'letsencrypt', 'githubactions', 'vercel'],
      quality: ['jest', 'vitest', 'testinglibrary', 'eslint'],
    },
    featuredNodeId: 'api',
    architecture: [
      {
        id: 'usuario',
        name: 'Usuário',
        role: 'Navegador',
        icon: 'globe',
        tech: [],
        title: 'Gestão de estoque no navegador',
        description:
          'A pessoa cadastra insumos e fornecedores e lança compras, vendas e ajustes, vendo o estoque atualizado.',
        points: ['Movimentações de compra, venda e ajuste', 'Cadastro de insumos e fornecedores', 'Foco em UX e acessibilidade'],
      },
      {
        id: 'frontend',
        name: 'Painel',
        role: 'React + Vite na Vercel',
        icon: 'code',
        tech: ['react', 'typescript', 'vite'],
        title: 'Painel integrado à API',
        description:
          'Aplicação React com rotas protegidas e serviços para consultar e gerenciar insumos, fornecedores e movimentações na API configurada.',
        points: ['Indicadores, gráficos e alertas de reposição', 'Filtros, ordenação, exportação CSV e backup JSON', 'Cadastro, confirmação de e-mail e recuperação de senha', 'Tema claro/escuro, paleta de comandos e carregamento sob demanda'],
      },
      {
        id: 'proxy',
        name: 'Nginx + HTTPS',
        role: 'Oracle Cloud · proxy reverso',
        icon: 'lock',
        tech: ['oraclecloud', 'nginx', 'letsencrypt'],
        title: 'Acesso seguro à API',
        description: 'O Nginx recebe as requisições HTTPS e encaminha para o container da API na VM de aplicação. O Certbot renova os certificados automaticamente.',
        points: ['Portas públicas 80 e 443', 'API vinculada à interface local da VM', 'Certificados HTTPS com renovação automática'],
      },
      {
        id: 'api',
        name: 'Controle de Insumos API',
        role: 'Fastify em Docker',
        icon: 'api',
        tech: ['nodejs', 'typescript', 'fastify', 'docker'],
        title: 'API em Node.js + TypeScript',
        description:
          'O fluxo é rotas → controllers → services → repositories → models. O Zod valida as entradas e um middleware protege as rotas com JWT.',
        points: [
          'Confirmação de cadastro e recuperação de senha por e-mail com Nodemailer',
          'JWT, hash de senhas com bcryptjs e validação de entradas com Zod',
          'Compra, venda e ajuste atualizam o estoque; operações que deixariam saldo negativo são rejeitadas',
          'Jest + Supertest e Node.js Test Runner com dependências simuladas',
          'Docker em duas etapas (Node 22 Alpine), 256 MiB de RAM e 512 MiB com swap; reinício always',
        ],
      },
      {
        id: 'dados',
        name: 'MongoDB',
        role: 'VM de dados · rede privada',
        icon: 'database',
        tech: ['mongodb', 'mongoose'],
        title: 'Persistência com Mongoose',
        description:
          'Fornecedores, insumos e movimentações são modelados com Mongoose, e cada registro pertence ao usuário autenticado.',
        points: [
          'Acesso pela rede privada da infraestrutura',
          'Exclusão individual ou em lote',
          'Dados isolados por usuário',
        ],
      },
    ],
    links: [
      { label: 'Ver online', href: 'https://ctinsumos.vercel.app/', icon: 'external' },
      { label: 'Swagger da API', href: 'https://controle-insumos-api.duckdns.org/docs', icon: 'docs' },
      { label: 'Código da API', href: 'https://github.com/ALVAROVELAME/controle-de-insumos-api', icon: 'api' },
      { label: 'Frontend no GitHub', href: 'https://github.com/ALVAROVELAME/controledeinsumos-frontend', icon: 'github' },
    ],
  },
];
