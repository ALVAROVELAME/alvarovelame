export function revealResult(findResult: () => Element | null) {
  if (!window.matchMedia('(min-width: 861px)').matches) return;
  requestAnimationFrame(() => {
    const result = findResult();
    if (!result) return;
    const { top } = result.getBoundingClientRect();
    if (top > window.innerHeight - 180 || top < 72) {
      result.scrollIntoView({ block: 'start' });
    }
  });
}
