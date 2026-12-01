import { profile } from '../../data/portfolio/profile';
import { useCountUp } from '../../hooks/animation/useCountUp';
import { useTypewriter } from '../../hooks/animation/useTypewriter';
import type { CSSVars, Stat, TechKey } from '../../types';
import { Icon } from '../shared/Icons';
import { TechLogo } from '../shared/TechLogo';

const innerRing: TechKey[] = ['react', 'typescript', 'vite', 'springboot'];
const outerRing: TechKey[] = ['java', 'dotnet', 'fastify', 'docker', 'mariadb'];

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSVars;

function StatItem({ stat }: { stat: Stat }) {
  const value = useCountUp(stat.value);
  return (
    <div className="stat flex flex-col-reverse max-[600px]:pl-[.65rem] border-l-2 border-[var(--accent)] pl-4">
      <dt>{stat.label}</dt>
      <dd>
        <span aria-hidden="true">{value}</span>
        <span className="sr-only">{stat.value}</span>
      </dd>
    </div>
  );
}

interface OrbitRingProps {
  items: TechKey[];
  radius: string;
  duration: string;
  reverse?: boolean;
}

function OrbitRing({ items, radius, duration, reverse = false }: OrbitRingProps) {
  return (
    <div className={`orbit-ring${reverse ? ' is-reverse' : ''}`} style={{ '--r': radius, '--dur': duration } as CSSVars}>
      {items.map((tech, index) => (
        <div className="orbit-item" key={tech} style={{ '--a': `${(360 / items.length) * index}deg` } as CSSVars}>
            <div className={`orbit-tile orbit-tile-${tech}`}>
            <TechLogo tech={tech} size={30} decorative />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  const typed = useTypewriter(profile.rotatingWords);
  const [firstName, ...rest] = profile.name.split(' ');
  const fullPhrase = `Eu construo ${profile.rotatingWords.join(', ')}.`;

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-titulo">
      <div className="mx-auto w-[min(1160px,calc(100%_-_2.5rem))] max-[600px]:w-[calc(100%_-_2rem)] max-[360px]:w-[calc(100%_-_1.5rem)] hero-grid">
        <div className="hero-copy">
          <p className="hero-tag rise" style={delay(0)}>
            <span className="pulse-dot" aria-hidden="true" />
            {profile.role}
          </p>

          <h1 id="hero-titulo" className="hero-title rise" style={delay(100)}>
            <span>{firstName}</span> <span className="grad">{rest.join(' ')}</span>
          </h1>

          <p className="hero-line rise" style={delay(200)}>
            <span aria-hidden="true">
              <span className="mobile-intro">Eu construo {profile.rotatingWords[0]}.</span>
              <span className="animated-intro">Eu construo <span className="typed">{typed}</span>
              <span className="caret" /></span>
            </span>
            <span className="sr-only">{fullPhrase}</span>
          </p>

          <p className="mt-4 max-w-[36rem] text-[1.15rem] max-[600px]:text-[1.05rem] text-[var(--ink-soft)] rise" style={delay(300)}>
            {profile.headline}
          </p>
          <p className="mt-3 max-w-[36rem] text-[var(--muted)] rise" style={delay(380)}>
            {profile.summary}
          </p>

          <div className="hero-actions mt-8 flex flex-wrap gap-3 max-[600px]:grid max-[600px]:grid-cols-2 rise" style={delay(460)}>
            <a className="btn btn-primary" href="#projetos">
              Ver projetos
              <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn-ghost max-[600px]:col-span-2" href={`${import.meta.env.BASE_URL}curriculos/alvaro-velame-curriculo.pdf`} download>
              Baixar currículo (PDF)
            </a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={18} />
              GitHub
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" size={18} />
              LinkedIn
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>

          <dl className="mt-10 grid max-w-[34rem] grid-cols-3 gap-4 max-[600px]:mt-8 max-[600px]:gap-2 rise" style={delay(560)}>
            {profile.stats.map((stat) => (
              <StatItem key={stat.label} stat={stat} />
            ))}
          </dl>
        </div>

        <div className="orbit rise" style={delay(250)} aria-hidden="true">
          <div className="orbit-glow" />
          <OrbitRing items={innerRing} radius="22cqw" duration="38s" />
          <OrbitRing items={outerRing} radius="39cqw" duration="60s" reverse />
          <div className="orbit-core">
            <span>AV</span>
          </div>
        </div>
      </div>
    </section>
  );
}
