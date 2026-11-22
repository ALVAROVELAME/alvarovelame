import type { NavItem, Profile } from '../../types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'infraestrutura', label: 'Infraestrutura' },
  { id: 'tecnologias', label: 'Tecnologias' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'contato', label: 'Contato' },
];

export const profile: Profile = {
  name: 'Alvaro Velame',
  role: 'Desenvolvedor Full Stack',
  headline:
    'Transformo necessidades reais em aplicações web: da interface e das regras de negócio à API, aos dados e ao deploy.',
  summary:
    'Desenvolvo com React, Java, C# e Node.js, cuidando da integração entre as camadas, dos testes e da infraestrutura que mantém cada serviço no ar.',
  rotatingWords: ['aplicações completas', 'APIs e integrações', 'interfaces acessíveis', 'soluções para problemas reais'],
  github: 'https://github.com/ALVAROVELAME',
  linkedin: 'https://www.linkedin.com/in/alvaro-velame/',
  stats: [
    { value: 3, label: 'projetos de aplicações' },
    { value: 6, label: 'repositórios' },
    { value: 3, label: 'stacks de backend' },
  ],
  principles: [
    {
      title: 'Experiência para pessoas',
      description:
        'Contraste forte, navegação por teclado, ARIA, suporte a leitores de tela e respeito às preferências do sistema.',
      icon: 'accessibility',
    },
    {
      title: 'Cuidado com os dados',
      description:
        'JWT, senhas com hash, validação de entrada, dados isolados por usuário e documentos de privacidade alinhados à LGPD.',
      icon: 'shield',
    },
    {
      title: 'Entrega contínua',
      description:
        'Containers com Docker, proxy com Nginx, HTTPS e deploy automatizado com GitHub Actions.',
      icon: 'zap',
    },
    {
      title: 'Qualidade na prática',
      description:
        'TypeScript estrito, ESLint, documentação com Swagger e testes automatizados nas APIs em .NET e Node.js.',
      icon: 'check',
    },
  ],
};
