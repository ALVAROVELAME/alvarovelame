import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App';
import { Projects } from '../src/components/projects/Projects';
import { ProjectPreview } from '../src/components/projects/ProjectMockups';
import { TechStack } from '../src/components/sections/TechStack';
import { Skills } from '../src/components/sections/Skills';
import { FlowExplorer } from '../src/components/shared/FlowExplorer';
import { TechLogo } from '../src/components/shared/TechLogo';
import { projects } from '../src/data/portfolio/projects';
import { infrastructure } from '../src/data/portfolio/infra';
import { Header } from '../src/components/layout/Header';

describe('portfólio', () => {
  it('apresenta as seções, links e permite alternar e salvar o tema', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /aplicações que resolvem/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /o caminho de uma requisição/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /pular para o conteúdo/i })).toHaveAttribute('href', '#conteudo');
    await user.click(screen.getByRole('button', { name: /ativar tema escuro/i }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('portfolio:tema')).toBe('dark');
    await user.click(screen.getByRole('button', { name: /abrir menu/i }));
    expect(screen.getByRole('button', { name: /fechar menu/i })).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: /abrir menu/i })).toHaveFocus();
  }, 15000);

  it('fecha o menu ao voltar ao início pela marca', async () => {
    const user = userEvent.setup();
    render(<Header theme="light" onToggleTheme={() => {}} />);
    await user.click(screen.getByRole('button', { name: /abrir menu/i }));
    await user.click(screen.getByRole('link', { name: /alvaro velame — ir para o início/i }));
    expect(screen.getByRole('button', { name: /abrir menu/i })).toHaveAttribute('aria-expanded', 'false');
  });

  it('alterna projetos por clique e teclado, mantendo status e painel acessíveis', async () => {
    const user = userEvent.setup();
    render(<Projects />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(3);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    await user.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Em produção');
    await user.keyboard('{ArrowRight}');
    expect(tabs[2]).toHaveFocus();
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Em produção');
    await user.keyboard('{Home}');
    expect(tabs[0]).toHaveFocus();
    await user.keyboard('{End}');
    expect(tabs[2]).toHaveFocus();
  });

  it('filtra tecnologias e informa quantidade ao leitor de tela', async () => {
    const user = userEvent.setup();
    render(<TechStack />);
    await user.click(screen.getByRole('button', { name: 'Frontend' }));
    expect(screen.getByRole('button', { name: 'Frontend' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/tecnologias exibidas/)).toHaveTextContent(/\d+ tecnologias exibidas/);
    expect(screen.getByRole('heading', { name: 'React' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Dados' }));
    expect(screen.queryByRole('heading', { name: 'React' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Todas' }));
    expect(screen.getByRole('heading', { name: 'React' })).toBeInTheDocument();
  });

  it('mostra detalhes da etapa selecionada e lida com lista vazia', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<FlowExplorer nodes={infrastructure} label="Fluxo" />);
    const list = screen.getByRole('list', { name: 'Fluxo' });
    const buttons = within(list).getAllByRole('button');
    await user.click(buttons[1]);
    expect(buttons[1]).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(infrastructure[1].title)).toBeInTheDocument();
    rerender(<FlowExplorer nodes={[]} label="Vazio" />);
    expect(screen.queryByRole('list', { name: 'Vazio' })).not.toBeInTheDocument();
  });

  it('exibe alternativa quando uma imagem falha', () => {
    render(<TechLogo tech="react" />);
    const logo = screen.getByRole('img', { name: 'React' });
    fireEvent.error(within(logo).getByRole('presentation'));
    expect(within(logo).getByText('Re')).toBeInTheDocument();
  });

  it('exibe capturas e ilustrações alternativas dos projetos', () => {
    for (const project of projects) {
      const { unmount } = render(<ProjectPreview project={{ ...project, screenshot: undefined }} />);
      expect(screen.getByRole('img', { name: `Ilustração da interface do ${project.name}` })).toBeInTheDocument();
      unmount();
    }
    render(<ProjectPreview project={{ ...projects[0], screenshot: '/captura.png' }} />);
    expect(screen.getByRole('img', { name: /captura de tela/i })).toHaveAttribute('src', '/captura.png');
  });

  it('renderiza a seção alternativa de habilidades', () => {
    render(<Skills />);
    expect(screen.getByRole('heading', { name: /o que uso para construir/i })).toBeInTheDocument();
  });
});
