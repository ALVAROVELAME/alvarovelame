import { revealResult } from '../../utils/revealResult';
import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { projects } from '../../data/portfolio/projects';
import { spotlight } from '../../utils/spotlight';
import type { CSSVars, Project, ProjectStack } from '../../types';
import { FlowExplorer } from '../shared/FlowExplorer';
import { Icon } from '../shared/Icons';
import { ProjectPreview } from './ProjectMockups';
import { TechLogo } from '../shared/TechLogo';

const stackGroups: Array<[keyof ProjectStack, string]> = [
  ['backend', 'Backend e API'],
  ['data', 'Dados'],
  ['infra', 'Infra e deploy'],
  ['quality', 'Qualidade'],
  ['frontend', 'Frontend'],
];

function ProjectPanel({ project }: { project: Project }) {
  return (
    <div
      role="tabpanel"
      id={`painel-${project.id}`}
      aria-labelledby={`aba-${project.id}`}
      tabIndex={0}
      className="panel"
      style={{ '--p-accent': project.accent } as CSSVars}
    >
      <div className="panel-top">
        <ProjectPreview project={project} />

        <div className="panel-info">
          <span className={`status ${project.status === 'Em produção' ? 'status-live' : 'status-dev'}`}>
            <span className="status-dot" aria-hidden="true" />
            {project.status}
          </span>
          <h3>{project.name}</h3>
          <p className="mt-[.4rem] text-[1.1rem] font-semibold text-[var(--ink)]">{project.tagline}</p>
          <p className="mt-3 text-[var(--ink-soft)]">{project.description}</p>

          <ul className="highlights">
            {project.highlights.map((item) => (
              <li key={item}>
                <Icon name="check" size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <ul className="panel-links">
            {project.links.map((link) => (
              <li key={link.label}>
                <a className="btn btn-ghost btn-sm" href={link.href} target="_blank" rel="noopener noreferrer">
                  <Icon name={link.icon} size={16} />
                  {link.label}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-[clamp(2rem,4vw,3rem)]">
        <h4 className="panel-subtitle">Arquitetura</h4>
        <FlowExplorer
          key={project.id}
          nodes={project.architecture}
          squareCardsOnMobile
          initialId={project.featuredNodeId}
          label={`Arquitetura do ${project.name}`}
        />
      </div>

      <div className="mt-[clamp(2rem,4vw,3rem)]">
        <h4 className="panel-subtitle">Stack</h4>
        <dl className="grid gap-[.9rem]">
          {stackGroups.map(([key, label]) => {
            const list = project.stack[key];
            if (list.length === 0) return null;
            return (
              <div className="stack-row" key={key}>
                <dt>{label}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {list.map((tech) => (
                      <li key={tech}>
                        <TechLogo tech={tech} size={22} label />
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeId, setActiveId] = useState<string>(projects[0]?.id ?? '');
  const [position, setPosition] = useState(0);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = projects.find((project) => project.id === activeId) ?? projects[0];

  if (!active) return null;

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % projects.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + projects.length) % projects.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = projects.length - 1;

    if (next >= 0) {
      event.preventDefault();
      const target = projects[next];
      if (target) {
        setActiveId(target.id);
        setPosition(next);
        tabRefs.current[target.id]?.focus();
      }
    }
  };

  return (
    <section id="projetos" className="section" aria-labelledby="projetos-titulo">
      <div className="mx-auto w-[min(1160px,calc(100%_-_2.5rem))] max-[600px]:w-[calc(100%_-_2rem)] max-[360px]:w-[calc(100%_-_1.5rem)]">
        <header className="max-w-[44rem] mb-[clamp(2rem,5vw,3.5rem)]" data-reveal>
          <p className="eyebrow">
            <span>01</span> Projetos
          </p>
          <h2 id="projetos-titulo">Aplicações que resolvem problemas reais</h2>
          <p className="section-lead mt-4 text-[1.12rem] text-[var(--ink-soft)]">
            Explore como cada projeto conecta interface, API, dados e infraestrutura — e conheça as decisões por trás de cada camada.
          </p>
        </header>

        <div className="project-dots" aria-hidden="true">
          {projects.map((project, index) => (
            <span key={project.id} data-current={index === position} />
          ))}
        </div>
        <div className="tabs" role="tablist" aria-label="Projetos" data-reveal
          onScroll={({ currentTarget: track }) => {
            const travel = track.scrollWidth - track.clientWidth;
            if (travel > 0) {
              const progress = Math.max(0, Math.min(1, track.scrollLeft / travel));
              setPosition(Math.round(progress * (projects.length - 1)));
            }
          }}
        >
          {projects.map((project, index) => {
            const selected = project.id === active.id;
            const logos = [project.stack.frontend[0], project.stack.backend[0], project.stack.data[0]].filter(
              (tech): tech is NonNullable<typeof tech> => tech !== undefined,
            );
            return (
              <button
                key={project.id}
                ref={(el) => {
                  tabRefs.current[project.id] = el;
                }}
                type="button"
                role="tab"
                id={`aba-${project.id}`}
                aria-selected={selected}
                aria-controls={`painel-${project.id}`}
                tabIndex={selected ? 0 : -1}
                className="tab spot"
                style={{ '--p-accent': project.accent } as CSSVars}
                onClick={() => {
                  setPosition(index);
                  setActiveId(project.id);
                  revealResult(() => document.getElementById(`painel-${project.id}`));
                }}
                onKeyDown={(event) => onKeyDown(event, index)}
                onPointerMove={spotlight}
              >
                <span className="flex items-center justify-between">
                  <span className="tab-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex gap-[.3rem]" aria-hidden="true">
                    {logos.map((tech) => (
                      <TechLogo key={tech} tech={tech} size={18} decorative />
                    ))}
                  </span>
                </span>
                <span className="tab-name">{project.name}</span>
                <span className="text-[.92rem] leading-[1.35] text-[var(--muted)]">{project.tagline}</span>
              </button>
            );
          })}
        </div>

        <ProjectPanel project={active} />
      </div>
    </section>
  );
}
