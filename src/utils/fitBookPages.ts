const MIN_SCALE = 0.3;

function measureContentHeight(target: HTMLElement): number {
  target.style.transform = 'none';
  target.style.width = '100%';
  target.style.height = 'auto';

  return Math.ceil(Math.max(target.scrollHeight, target.getBoundingClientRect().height));
}

function fitPageInner(inner: HTMLElement, fallbackHeight?: number) {
  const body = inner.querySelector<HTMLElement>('.page__book-body');
  const target = body ?? inner;

  target.style.removeProperty('transform');
  target.style.removeProperty('transform-origin');
  target.style.removeProperty('width');
  target.style.removeProperty('height');

  const available = inner.clientHeight > 0 ? inner.clientHeight : fallbackHeight ?? 0;
  if (available <= 0) return;

  const needed = measureContentHeight(target);
  if (needed <= available + 1) return;

  const scale = Math.max(MIN_SCALE, Math.min(1, available / needed));
  target.style.transform = `scale(${scale})`;
  target.style.transformOrigin = 'top center';
}

/** Scale book page content to fit fixed page height — no scroll needed. */
function fitBookPages(bookRoot: HTMLElement | null, fallbackHeight?: number) {
  if (!bookRoot) return;

  bookRoot.querySelectorAll<HTMLElement>('.page__inner--book').forEach((inner) => {
    if (inner.closest('.page--contact-2')) return;
    fitPageInner(inner, fallbackHeight);
  });
}

export function scheduleFitBookPages(
  bookRoot: HTMLElement | null,
  fallbackHeight?: number,
  delayMs = 0,
) {
  const run = () => {
    fitBookPages(bookRoot, fallbackHeight);
    requestAnimationFrame(() => fitBookPages(bookRoot, fallbackHeight));
  };

  if (delayMs <= 0) {
    requestAnimationFrame(run);
    return () => undefined;
  }

  const id = window.setTimeout(() => requestAnimationFrame(run), delayMs);
  return () => window.clearTimeout(id);
}
