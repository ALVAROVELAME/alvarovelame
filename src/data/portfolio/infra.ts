import type { FlowNode } from '../../types';

export const infrastructure: FlowNode[] = [
  { id: 'entrada', name: 'Entrada', role: 'HTTPS', icon: 'lock', tech: ['nginx', 'letsencrypt'], title: 'Uma entrada segura para as APIs', description: 'O Nginx recebe a requisição e a encaminha para a API certa. O Certbot renova os certificados HTTPS automaticamente.', points: ['Portas públicas 80 e 443', 'Certificados renovados automaticamente', 'Interfaces hospedadas na Vercel a partir do GitHub'] },
  { id: 'apis', name: 'APIs', role: 'VM de aplicação', icon: 'api', tech: ['docker'], title: 'Três APIs em containers separados', description: 'Na primeira VM, cada API recebe tráfego pelo Nginx e tem seus próprios limites de memória.', points: ['AgroGestor: 400 MiB RAM / 800 MiB com swap', 'CtOperacional e Insumos: 256 MiB RAM / 512 MiB com swap cada', 'Portas 3000–3002 ligadas a 127.0.0.1 em redes bridge', 'Reinício unless-stopped; Insumos usa always'] },
  { id: 'dados', name: 'Dados', role: 'VM separada', icon: 'database', tech: ['mariadb', 'mongodb'], title: 'Os dados ficam em outra máquina', description: 'As APIs acessam os bancos pela rede interna. Cada banco roda em seu próprio container.', points: ['MariaDB 11: 450 MiB RAM / ~900 MiB com swap', 'MongoDB 8: 400 MiB RAM / 800 MiB com swap', 'Ambos usam reinício unless-stopped', 'systemd e cron cuidam de logs, temporários e disco'] },
  { id: 'cloud', name: 'Oracle Cloud', role: 'Duas VMs Linux', icon: 'server', tech: ['oraclecloud'], title: 'APIs e bancos hospedados na Oracle Cloud', description: 'Duas VMs Ubuntu na Oracle Cloud separam a aplicação dos dados e se comunicam internamente.', points: ['Ubuntu 22.04 LTS em KVM', 'Cada VM: 2 vCPUs, 956 MiB RAM, 2 GiB swap e 45 GB de disco', 'Mais de três meses de atividade contínua registrados na VM de dados'] },
];

export const pipeline: FlowNode[] = [
  {
    id: 'push',
    name: 'Push',
    role: 'Branch main',
    icon: 'git',
    tech: ['github'],
    title: 'Tudo começa no Git',
    description:
      'Cada alteração é enviada ao GitHub. Um push na branch main dispara o workflow de deploy da API, e os frontends são publicados pela Vercel.',
    points: [
      'Commits atômicos seguindo Conventional Commits',
      'Um repositório para cada frontend e cada API',
      'Segredos mantidos fora do código-fonte',
    ],
  },
  {
    id: 'actions',
    name: 'GitHub Actions',
    role: 'Workflow automatizado',
    icon: 'zap',
    tech: ['githubactions'],
    title: 'Pipeline que roda sozinho',
    description:
      'O workflow é acionado pelo push. Nas APIs AgroGestor e CtOperacional, o deploy depende da aprovação dos testes.',
    points: [
      'xUnit com banco SQLite isolado por teste (.NET)',
      'JUnit e Testcontainers com MariaDB para a API Java',
      'Jest + Supertest e Node.js Test Runner (Node.js)',
      'Cobertura gerada com Coverlet na API em .NET',
    ],
  },
  {
    id: 'runner',
    name: 'Runner próprio',
    role: 'Self-hosted na infraestrutura',
    icon: 'server',
    tech: ['githubactions'],
    title: 'Deploy dentro do ambiente',
    description:
      'Um runner self-hosted, instalado na própria infraestrutura, executa o deploy direto no servidor, sem etapas manuais.',
    points: [
      'Atualiza o código no diretório do serviço',
      'O arquivo .env com as credenciais fica só no servidor',
      'Nenhum segredo vai para o repositório',
    ],
  },
  {
    id: 'compose',
    name: 'Docker Compose',
    role: 'Build e reinício',
    icon: 'box',
    tech: ['docker'],
    title: 'Imagem nova, serviço novo',
    description:
      'O runner reconstrói a imagem e reinicia o serviço com Docker Compose. Ao final, imagens sem uso são removidas.',
    points: [
      'Dockerfile em duas etapas na API de Insumos (Node 22 Alpine)',
      'Variáveis de ambiente lidas do .env do servidor',
      'Limpeza de imagens antigas com docker image prune',
    ],
  },
  {
    id: 'container',
    name: 'Container',
    role: 'Serviço em execução',
    icon: 'rocket',
    tech: ['docker'],
    title: 'Cada API isolada e controlada',
    description:
      'Cada API roda em seu próprio container, com limite de memória, política de reinício e portas vinculadas à interface local da VM.',
    points: [
      'AgroGestor: 400 MiB de RAM e 800 MiB com swap',
      'CtOperacional e Insumos: 256 MiB de RAM e 512 MiB com swap cada',
      'AgroGestor e CtOperacional: unless-stopped; Insumos: always',
      'Portas 3000, 3001 e 3002 publicadas apenas em 127.0.0.1',
    ],
  },
  {
    id: 'https',
    name: 'Nginx + HTTPS',
    role: 'Entrada pública',
    icon: 'lock',
    tech: ['nginx', 'letsencrypt'],
    title: 'Chega ao usuário com HTTPS',
    description:
      'O Nginx recebe as requisições e as encaminha ao container certo. Os certificados do Let’s Encrypt são renovados automaticamente.',
    points: [
      'Certbot gerencia os certificados TLS',
      'A renovação roda por um systemd timer',
      'Detalhes internos (endereços e credenciais) não são publicados',
    ],
  },
];
