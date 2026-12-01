import { profile } from '../../data/portfolio/profile';
import { Icon } from '../shared/Icons';

export function Contact() {
  return (
    <section id="contato" className="section" aria-labelledby="contato-titulo">
      <div className="mx-auto w-[min(1160px,calc(100%_-_2.5rem))] max-[600px]:w-[calc(100%_-_2rem)] max-[360px]:w-[calc(100%_-_1.5rem)]">
        <div className="cta" data-reveal>
          <p className="eyebrow">
            <span>05</span> Contato
          </p>
          <h2 id="contato-titulo">Vamos construir algo útil?</h2>
          <p className="section-lead mt-4 text-[1.12rem] text-[var(--ink-soft)]">
            Procura alguém que enxergue o produto como um todo? Conheça meus projetos no GitHub ou vamos conversar pelo LinkedIn.
          </p>

          <div className="cta-actions">
            <a className="btn btn-primary" href={profile.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={20} />
              github.com/ALVAROVELAME
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" size={20} />
              linkedin.com/in/alvaro-velame
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <a className="btn btn-ghost" href={`${import.meta.env.BASE_URL}curriculos/alvaro-velame-curriculo.pdf`} download>
              Baixar currículo (PDF)
            </a>
            <a className="btn btn-ghost" href={`${import.meta.env.BASE_URL}curriculos/alvaro-velame-curriculo.docx`} download>
              Baixar currículo (Word)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
