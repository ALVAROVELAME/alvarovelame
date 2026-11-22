import { skillGroups } from '../../data/technology/skills';
import { Icon } from '../shared/Icons';
import { TechLogo } from '../shared/TechLogo';

export function Skills() {
  return (
    <section id="tecnologias" className="section section-alt" aria-labelledby="tecnologias-titulo">
      <div className="mx-auto w-[min(1160px,calc(100%_-_2.5rem))] max-[600px]:w-[calc(100%_-_2rem)] max-[360px]:w-[calc(100%_-_1.5rem)]">
        <header className="max-w-[44rem] mb-[clamp(2rem,5vw,3.5rem)]" data-reveal>
          <p className="eyebrow">Tecnologias</p>
          <h2 id="tecnologias-titulo">O que uso para construir</h2>
          <p className="section-lead mt-4 text-[1.12rem] text-[var(--ink-soft)]">Tudo aqui aparece nos meus projetos, em código real e rodando.</p>
        </header>

        <ul className="skills-grid">
          {skillGroups.map((group) => (
            <li key={group.title} className="skill-card" data-reveal>
              <div className="skill-head">
                <span className="skill-icon">
                  <Icon name={group.icon} size={22} />
                </span>
                <h3>{group.title}</h3>
              </div>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item.startsWith('Oracle Cloud') && <TechLogo tech="oraclecloud" size={20} decorative />}
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
