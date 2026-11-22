import { profile } from '../../data/portfolio/profile';

export function Footer() {
  return (
    <footer className="footer border-t border-solid border-[var(--line)] py-8 text-[var(--muted)]">
      <div className="mx-auto w-[min(1160px,calc(100%_-_2.5rem))] max-[600px]:w-[calc(100%_-_2rem)] max-[360px]:w-[calc(100%_-_1.5rem)] flex flex-wrap items-center justify-between gap-4">
        <p>
          © {new Date().getFullYear()} {profile.name}. Feito com React + TypeScript.
        </p>
        <a href="#inicio">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}