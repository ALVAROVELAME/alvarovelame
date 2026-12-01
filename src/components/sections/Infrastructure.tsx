import { infrastructure, pipeline } from '../../data/portfolio/infra';
import { spotlight } from '../../utils/spotlight';
import type { IconName } from '../../types';
import { FlowExplorer } from '../shared/FlowExplorer';
import { Icon } from '../shared/Icons';
import { TechLogo } from '../shared/TechLogo';

const pillars: Array<{ icon: IconName; title: string; text: string }> = [
  {
    icon: 'layers',
    title: 'Aplicação e dados separados',
    text: 'As APIs rodam em uma VM e os bancos em outra, conversando pela rede privada. Cada camada evolui de forma independente.',
  },
  {
    icon: 'box',
    title: 'Containers com limites',
    text: 'As APIs e os bancos usam containers isolados, com limites de memória e políticas de reinício para um ambiente de recursos enxutos.',
  },
  {
    icon: 'lock',
    title: 'Entrada única com HTTPS',
    text: 'O Nginx centraliza o acesso. O Certbot renova os certificados do Let’s Encrypt automaticamente, por um systemd timer.',
  },
  {
    icon: 'rocket',
    title: 'Deploy sem cliques',
    text: 'Push na main, GitHub Actions, runner próprio e Docker Compose. O serviço é reconstruído e reiniciado sozinho.',
  },
];

export function Infrastructure() {
  return (
    <section id="infraestrutura" className="section section-alt" aria-labelledby="infra-titulo">
      <div className="mx-auto w-[min(1160px,calc(100%_-_2.5rem))] max-[600px]:w-[calc(100%_-_2rem)] max-[360px]:w-[calc(100%_-_1.5rem)]">
        <header className="max-w-[44rem] mb-[clamp(2rem,5vw,3.5rem)]" data-reveal>
          <p className="eyebrow">
            <span>02</span> Infraestrutura
          </p>
          <h2 id="infra-titulo">O caminho de uma requisição</h2>
          <p className="section-lead mt-4 text-[1.12rem] text-[var(--ink-soft)]">
            Da entrada segura até o banco de dados: explore como as APIs funcionam na Oracle Cloud.
          </p>
        </header>

        <FlowExplorer nodes={infrastructure} label="Caminho de uma requisição" initialId="cloud" squareCardsOnMobile />

        <details>
        <summary className="subhead">Ver mapa e detalhes da infraestrutura</summary>
        <ol className="infra-flow" aria-label="Mapa da infraestrutura" data-reveal>
          <li className="infra-stage">
            <h3>Frontends</h3>
            <p className="text-[.88rem] text-[var(--muted)]">SPAs publicadas na Vercel</p>
            <ul className="mt-2 grid gap-2">
              <li className="infra-item">
                <TechLogo tech="vercel" size={20} decorative />
                Vercel
              </li>
              <li className="infra-item">
                <TechLogo tech="react" size={20} decorative />
                React + TypeScript
              </li>
            </ul>
          </li>

          <li className="infra-link" aria-hidden="true">
            <span>HTTPS</span>
            <i />
          </li>

          <li className="infra-stage">
            <h3>Nginx</h3>
            <p className="text-[.88rem] text-[var(--muted)]">Reverse proxy e TLS</p>
            <ul className="mt-2 grid gap-2">
              <li className="infra-item">
                <TechLogo tech="nginx" size={20} decorative />
                Ponto único de entrada
              </li>
              <li className="infra-item">
                <TechLogo tech="letsencrypt" size={20} decorative />
                Certbot + Let’s Encrypt
              </li>
            </ul>
          </li>

          <li className="infra-link" aria-hidden="true">
            <span>proxy</span>
            <i />
          </li>

          <li className="infra-stage infra-stage-main">
            <h3>VM de aplicações</h3>
            <p className="text-[.88rem] text-[var(--muted)]">Oracle Cloud · Docker e Compose</p>
            <ul className="mt-2 grid gap-2">
              <li className="infra-item"><TechLogo tech="oraclecloud" size={20} decorative />Oracle Cloud · VM de aplicação</li>
              <li className="infra-item">
                <TechLogo tech="java" size={20} decorative />
                AgroGestor API · 400 MiB RAM / 800 MiB com swap · unless-stopped
              </li>
              <li className="infra-item">
                <TechLogo tech="dotnet" size={20} decorative />
                CtOperacional API · 256 MiB RAM / 512 MiB com swap · unless-stopped
              </li>
              <li className="infra-item">
                <TechLogo tech="nodejs" size={20} decorative />
                Controle de Insumos API · 256 MiB RAM / 512 MiB com swap · always
              </li>
            </ul>
          </li>

          <li className="infra-link" aria-hidden="true">
            <span>rede privada</span>
            <i />
          </li>

          <li className="infra-stage">
            <h3>VM de dados</h3>
            <p className="text-[.88rem] text-[var(--muted)]">Oracle Cloud · Docker e manutenção</p>
            <ul className="mt-2 grid gap-2">
              <li className="infra-item"><TechLogo tech="oraclecloud" size={20} decorative />Oracle Cloud · VM de dados</li>
              <li className="infra-item">
                <TechLogo tech="mariadb" size={20} decorative />
                MariaDB 11 · 450 MiB RAM / ~900 MiB com swap · unless-stopped
              </li>
              <li className="infra-item">
                <TechLogo tech="mongodb" size={20} decorative />
                MongoDB 8 · 400 MiB RAM / 800 MiB com swap · unless-stopped
              </li>
            </ul>
          </li>
        </ol>

        <p className="section-lead mt-4 text-[1.12rem] text-[var(--ink-soft)]">As APIs usam redes bridge e portas 3000, 3001 e 3002 vinculadas a 127.0.0.1. O Nginx recebe conexões nas portas 80 e 443; os bancos comunicam-se internamente com as APIs. A VM de dados registra mais de três meses de atividade contínua e executa rotinas de logs, limpeza e manutenção de disco.</p>

        <ul className="pillars">
          {pillars.map((pillar) => (
            <li key={pillar.title} className="pillar spot" onPointerMove={spotlight} data-reveal>
              <span className="icon-tile">
                <Icon name={pillar.icon} size={22} />
              </span>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </li>
          ))}
        </ul>

        </details>
        <h3 className="subhead">Como uma atualização chega ao ar</h3>
        <FlowExplorer nodes={pipeline} label="Pipeline de deploy" initialId="actions" squareCardsOnMobile />
      </div>
    </section>
  );
}
