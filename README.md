# Portfólio de Alvaro Velame

Aplicação web que apresenta projetos, tecnologias e decisões de infraestrutura de Alvaro Velame, desenvolvedor full stack. O site reúne descrições, links e mapas interativos de três aplicações, com navegação responsiva e temas claro e escuro.

- **GitHub:** [ALVAROVELAME](https://github.com/ALVAROVELAME)
- **LinkedIn:** [Alvaro Velame](https://www.linkedin.com/in/alvaro-velame/)
- **Repositório:** [alvarovelame](https://github.com/ALVAROVELAME/alvarovelame)

## Visão geral

O portfólio é uma aplicação React de página única. Seu conteúdo é mantido em arquivos TypeScript neste repositório: não há backend próprio para carregar os dados do site. Os diagramas e descrições de infraestrutura representam os projetos apresentados, cujas APIs e repositórios são independentes deste frontend.

Entre as funcionalidades estão:

- Abas de projetos com navegação por teclado e detalhes de arquitetura e stack.
- Exploradores interativos para etapas de arquitetura e de deploy.
- Filtro de tecnologias por categoria, com indicação dos projetos em que são utilizadas.
- Download do currículo em PDF pela apresentação e em PDF ou Word compatível com ATS pela seção de contato.
- Indicadores de posição das abas de projetos em telas menores e apresentação dos resultados selecionados em telas maiores.
- Tema claro ou escuro, salvo no navegador, e preferência por movimento reduzido.
- Menu responsivo, link para saltar ao conteúdo, indicadores de foco e nomes acessíveis para controles.
- Animações, indicadores de rolagem e alternativas textuais para logos e imagens indisponíveis.

## Projetos apresentados

| Projeto | Descrição | Aplicação | Código |
| --- | --- | --- | --- |
| AgroGestor | Gestão de rebanho leiteiro | [Acessar](https://agrogestor-br.vercel.app) | [Frontend](https://github.com/ALVAROVELAME/agrogestor-frontend) · [API](https://github.com/ALVAROVELAME/agrogestor-api) |
| CtOperacional | Kanban e Pomodoro para equipes | [Acessar](https://ctoperacional.vercel.app/) | [Frontend](https://github.com/ALVAROVELAME/controleoperacional-frontend) · [API](https://github.com/ALVAROVELAME/sistema-controle-operacional-api) |
| Controle de Insumos | Estoque, fornecedores e movimentações | [Acessar](https://ctinsumos.vercel.app/) | [Frontend](https://github.com/ALVAROVELAME/controledeinsumos-frontend) · [API](https://github.com/ALVAROVELAME/controle-de-insumos-api) |

O status e os links exibidos no site são definidos em `src/data/portfolio/projects.ts` e devem ser mantidos atualizados conforme a situação real de cada aplicação.

## Tecnologias deste repositório

| Área | Tecnologias |
| --- | --- |
| Interface | React, TypeScript |
| Desenvolvimento e build | Vite, plugin React para Vite |
| Estilos | Tailwind CSS e CSS global com propriedades personalizadas |
| Testes | Vitest, React Testing Library, user-event, jest-dom e jsdom |
| Cobertura | V8, por meio de `@vitest/coverage-v8` |

Java, Spring Boot, C#, .NET, Node.js, bancos de dados e outras tecnologias exibidas no portfólio fazem parte dos projetos apresentados; elas não são dependências necessárias para executar este site.

## Como executar

### Pré-requisitos

- Node.js **22.13 ou superior na linha 22**, ou uma versão compatível com as dependências instaladas. O projeto foi verificado com Node.js 22.20.0.
- npm e acesso à internet para instalar os pacotes.

### Instalação e desenvolvimento

```bash
git clone https://github.com/ALVAROVELAME/alvarovelame.git
cd alvarovelame
npm ci
npm run dev
```

Abra no navegador o endereço informado pelo Vite no terminal. Para esta aplicação, não há variáveis de ambiente obrigatórias configuradas no código.

## Comandos

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite. |
| `npm run build` | Verifica os tipos da aplicação e gera a versão de produção em `dist/`. |
| `npm run preview` | Serve localmente a versão gerada em `dist/`; execute o build antes. |
| `npm test` | Executa a suíte automatizada uma vez. |
| `npm run test:watch` | Executa os testes em modo de observação. |
| `npm run test:coverage` | Executa os testes e gera o relatório de cobertura no terminal e em `coverage/`. |
| `npm run typecheck` | Verifica os tipos da aplicação, da configuração e dos testes. |

Para uma validação local antes de publicar:

```bash
npm run typecheck
npm run test:coverage
npm run build
```

## Organização do projeto

```text
src/
├── components/
│   ├── layout/       # Cabeçalho e rodapé
│   ├── projects/     # Abas, painel e prévias dos projetos
│   ├── sections/     # Seções da página
│   └── shared/       # Ícones, logos e explorador de fluxo
├── data/
│   ├── portfolio/    # Perfil, projetos e infraestrutura
│   └── technology/   # Catálogo e grupos de tecnologias
├── hooks/
│   ├── animation/    # Contador, texto animado e revelação
│   ├── navigation/   # Seção ativa e progresso de rolagem
│   └── useTheme.ts   # Tema e persistência
├── styles/           # CSS global, tokens e regras especiais
├── types/            # Tipos de domínio e compartilhados
├── utils/            # Funções utilitárias
├── App.tsx           # Composição da página
└── main.tsx          # Ponto de entrada React
tests/                # Configuração e testes automatizados
public/
├── curriculos/       # Currículos disponíveis para download em PDF e Word
└── favicon.svg       # Ícone do site
```

## Manutenção do conteúdo

- **Perfil, navegação e contato:** edite `src/data/portfolio/profile.ts`.
- **Projetos, links, status, stack e arquitetura:** edite `src/data/portfolio/projects.ts`. Os tipos correspondentes estão em `src/types/projects.ts`.
- **Mapa de infraestrutura e pipeline apresentados:** edite `src/data/portfolio/infra.ts`.
- **Catálogo de tecnologias:** edite `src/data/technology/tech.ts` e, para novas chaves ou categorias, `src/types/technology.ts`. O filtro exibe tecnologias que aparecem na stack dos projetos.
- **Textos e composição das seções:** consulte `src/components/sections/` e `src/App.tsx`.
- **Tema e estilos:** os tokens de cores, animações e regras globais ficam em `src/styles/global.css`; classes utilitárias Tailwind também são usadas diretamente nos componentes. O Preflight do Tailwind não é importado, pois o projeto mantém seu próprio CSS de base.
- **Metadados, favicon e fontes:** consulte `index.html` e `public/favicon.svg`.
- **Currículos:** substitua `public/curriculos/alvaro-velame-curriculo.pdf` e `public/curriculos/alvaro-velame-curriculo.docx` para atualizar os downloads. Se os nomes mudarem, atualize também os links em `src/components/sections/Hero.tsx` e `src/components/sections/Contact.tsx`. Os links usam a URL base configurada pelo Vite.

O tema é armazenado na chave `portfolio:tema` do `localStorage`. Se não houver preferência salva, o site usa a preferência de cores do sistema quando disponível.

## Testes e acessibilidade

Os testes em `tests/` cobrem os principais fluxos de interação, como troca de tema, menu, abas de projetos, filtros, explorador de arquitetura, falha de imagens e comportamento dos hooks. O relatório de cobertura inclui arquivos TypeScript de `src`, exceto o ponto de entrada `main.tsx` e declarações de tipos.

A suíte usa jsdom, uma simulação do ambiente DOM: ela não valida visualmente o layout, a rolagem ou o contraste em navegadores reais. Para alterações de interface, complemente os testes com uma revisão em diferentes larguras de tela, navegação por teclado e preferência de movimento reduzido.

As fontes são carregadas pelo Google Fonts e os logos de tecnologias usam serviços externos. A interface fornece fontes alternativas e substitutos textuais para logos que não carregarem.

## Build e publicação

`npm run build` gera arquivos estáticos em `dist/`, que podem ser publicados em um serviço de hospedagem estática. `npm run preview` serve essa saída localmente para conferência. A configuração específica de domínio, hospedagem e deploy depende do serviço utilizado; este repositório não contém configuração de pipeline de publicação para o próprio portfólio.

## Licença

O campo `license` de `package.json` está definido como `ISC`. Este repositório ainda não contém um arquivo de licença separado.
