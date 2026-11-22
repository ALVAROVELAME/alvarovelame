import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useCountUp } from '../src/hooks/animation/useCountUp';
import { useTypewriter } from '../src/hooks/animation/useTypewriter';
import { useReveal } from '../src/hooks/animation/useReveal';
import { useScrollProgress } from '../src/hooks/navigation/useScrollProgress';
import { useScrollSpy } from '../src/hooks/navigation/useScrollSpy';
import { useTheme } from '../src/hooks/useTheme';

const media = (matches: boolean) => vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
  matches, media: query, onchange: null, addListener: vi.fn(), removeListener: vi.fn(),
  addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
}));

describe('hooks', () => {
  it('respeita a preferência de movimento reduzido', () => {
    const count = renderHook(() => useCountUp(42));
    const typewriter = renderHook(() => useTypewriter(['React']));
    expect(count.result.current).toBe(42);
    expect(typewriter.result.current).toBe('React');
  });

  it('conta até o valor final quando a animação está ativa', () => {
    media(false);
    let step: FrameRequestCallback = () => {};
    const cancel = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => { step = callback; return 1; });
    const start = performance.now();
    const { result, unmount } = renderHook(() => useCountUp(100, 1000));
    act(() => step(start + 500));
    expect(result.current).toBeGreaterThan(0);
    expect(result.current).toBeLessThan(100);
    act(() => step(start + 1100));
    expect(result.current).toBe(100);
    unmount();
    expect(cancel).toHaveBeenCalled();
  });

  it('revela elementos quando entram na tela', () => {
    media(false);
    const el = document.createElement('div');
    el.dataset.reveal = '';
    document.body.append(el);
    let callback: IntersectionObserverCallback = () => {};
    const unobserve = vi.fn();
    const disconnect = vi.fn();
    class TestObserver {
      constructor(cb: IntersectionObserverCallback) { callback = cb; }
      observe() {} unobserve = unobserve; disconnect = disconnect;
    }
    vi.stubGlobal('IntersectionObserver', TestObserver);
    const { unmount } = renderHook(() => useReveal());
    act(() => callback([{ target: el, isIntersecting: true }] as unknown as IntersectionObserverEntry[], { unobserve } as unknown as IntersectionObserver));
    expect(el).toHaveClass('is-visible');
    expect(unobserve).toHaveBeenCalledWith(el);
    unmount();
    expect(disconnect).toHaveBeenCalled();
    el.remove(); vi.unstubAllGlobals();
  });

  it('anima, apaga e passa para a próxima palavra', () => {
    media(false);
    vi.useFakeTimers();
    const words = ['AB', 'C'];
    const { result, unmount } = renderHook(() => useTypewriter(words, 10, 10, 20));
    act(() => vi.advanceTimersByTime(510));
    expect(result.current).toBe('AB');
    act(() => vi.advanceTimersByTime(40));
    expect(result.current).toBe('');
    act(() => vi.advanceTimersByTime(350));
    expect(result.current).toBe('C');
    unmount();
    vi.useRealTimers();
  });

  it('revela conteúdo imediatamente quando o movimento é reduzido', () => {
    media(true);
    const el = document.createElement('div');
    el.dataset.reveal = '';
    document.body.append(el);
    renderHook(() => useReveal());
    expect(el).toHaveClass('is-visible');
    el.remove();
  });

  it('atualiza o progresso da página ao rolar', async () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 2000 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 1000 });
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 500 });
    const { result } = renderHook(() => useScrollProgress());
    expect(result.current).toBe(0.5);
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 1000 });
    act(() => window.dispatchEvent(new Event('scroll')));
    await act(async () => { await new Promise((resolve) => setTimeout(resolve, 50)); });
    expect(result.current).toBe(1);
  });

  it('seleciona a seção mais visível', () => {
    const a = document.createElement('section'); a.id = 'a';
    const b = document.createElement('section'); b.id = 'b';
    document.body.append(a, b);
    let callback: IntersectionObserverCallback = () => {};
    class TestObserver {
      constructor(cb: IntersectionObserverCallback) { callback = cb; }
      observe() {} disconnect() {} unobserve() {}
    }
    vi.stubGlobal('IntersectionObserver', TestObserver);
    const ids = ['a', 'b'];
    const { result, unmount } = renderHook(() => useScrollSpy(ids));
    act(() => callback([
      { target: a, isIntersecting: true, intersectionRatio: 0.2 },
      { target: b, isIntersecting: true, intersectionRatio: 0.8 },
    ] as unknown as IntersectionObserverEntry[], {} as IntersectionObserver));
    expect(result.current).toBe('b');
    unmount(); a.remove(); b.remove(); vi.unstubAllGlobals();
  });

  it('restaura o tema salvo e alterna entre claro e escuro', () => {
    localStorage.setItem('portfolio:tema', 'dark');
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe('dark');
    act(() => result.current.toggle());
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(localStorage.getItem('portfolio:tema')).toBe('light');
  });
});
