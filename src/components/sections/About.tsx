import { profile } from '../../data/portfolio/profile';
import { spotlight } from '../../utils/spotlight';
import { Icon } from '../shared/Icons';

export function About() {
  return (
    <section id="sobre" className="section section-alt" aria-labelledby="sobre-titulo">
      <div className="mx-auto w-[min(1160px,calc(100%_-_2.5rem))] max-[600px]:w-[calc(100%_-_2rem)] max-[360px]:w-[calc(100%_-_1.5rem)] about-grid">
        <div data-reveal>
          <p className="eyebrow">
            <span>04</span> Sobre
          </p>
          <h2 id="sobre-titulo">Visão completa, da ideia à entrega</h2>
          <p className="mt-[1.1rem] text-[1.08rem] text-[var(--ink-soft)]">
            Sou desenvolvedor full stack e trabalho conectando as peças de uma aplicação: entendo o problema, construo
            a interface e a API, organizo os dados e preparo a publicação. Essa visão ajuda a tomar decisões considerando o produto inteiro.
          </p>
          <p className="mt-[1.1rem] text-[1.08rem] text-[var(--ink-soft)]">
            Meus projetos partem de necessidades concretas: gestão de rebanho leiteiro, controle de estoque e organização
            de tarefas. Neles, aplico React e TypeScript ao lado de APIs em Java com Spring Boot, C# com .NET e Node.js com Fastify.
          </p>
          <p className="mt-[1.1rem] text-[1.08rem] text-[var(--ink-soft)]">
            Também cuido de testes, acessibilidade e automação de deploy para que a solução seja mais fácil de usar,
            manter e evoluir. Gosto de aprender, investigar problemas e transformar esse aprendizado em entregas úteis.
          </p>
        </div>

        <ul className="grid gap-4">
          {profile.principles.map((principle) => (
            <li key={principle.title} className="principle spot" onPointerMove={spotlight} data-reveal>
              <span className="icon-tile">
                <Icon name={principle.icon} size={22} />
              </span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
