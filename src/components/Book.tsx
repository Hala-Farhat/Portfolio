import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { PageFlip } from 'page-flip';
import type { Project } from '../data/portfolio';
import { getTotalBookPages } from '../data/bookLayout';
import { useBookDimensions } from '../hooks/useBookDimensions';
import { scheduleFitBookPages } from '../utils/fitBookPages';
import { attachBookFormGuards } from '../utils/bookFormGuard';
import { TableOfContents } from './TableOfContents';
import { BookPages, type BookActionHandlers } from './BookPages';

interface BookProps {
  projects: Project[];
}

export function Book({ projects }: BookProps) {
  const { width: bookWidth, height: bookHeight } = useBookDimensions();
  const bookRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<PageFlip | null>(null);
  const dimensionsRef = useRef({ width: bookWidth, height: bookHeight });
  dimensionsRef.current = { width: bookWidth, height: bookHeight };

  const handlersRef = useRef<BookActionHandlers>({
    openCover: () => undefined,
  });
  const [pageIndex, setPageIndex] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const flipNext = useCallback(() => {
    const flip = flipRef.current;
    if (!flip) return;
    if (flip.getCurrentPageIndex() >= flip.getPageCount() - 1) return;
    flip.flipNext();
  }, []);

  const flipPrev = useCallback(() => {
    const flip = flipRef.current;
    if (!flip) return;
    if (flip.getCurrentPageIndex() <= 0) return;
    flip.flipPrev();
  }, []);

  handlersRef.current = {
    openCover: flipNext,
  };

  const flipTo = useCallback((index: number) => {
    const flip = flipRef.current;
    if (!flip) return;
    if (index === flip.getCurrentPageIndex()) return;
    flip.turnToPage(index);
  }, []);

  const projectKey = projects.map((p) => p.id).join('|');

  // Init PageFlip once per project set. Page-flip moves DOM nodes — never re-append them for React.
  useLayoutEffect(() => {
    const el = bookRef.current;
    if (!el) return;

    const pages = el.querySelectorAll('.book-page');
    if (pages.length === 0) return;

    const { width, height } = dimensionsRef.current;
    const flip = new PageFlip(el, {
      width,
      height,
      size: 'stretch',
      minWidth: 260,
      maxWidth: 800,
      minHeight: 360,
      maxHeight: 1200,
      maxShadowOpacity: 0.45,
      showCover: true,
      mobileScrollSupport: false,
      swipeDistance: 20,
      drawShadow: true,
      flippingTime: 900,
      usePortrait: true,
      startPage: 0,
      autoSize: true,
      clickEventForward: true,
      useMouseEvents: true,
      showPageCorners: true,
    });

    flip.loadFromHTML(pages);
    flipRef.current = flip;
    const removeFormGuards = attachBookFormGuards(el);
    setTotalPages(flip.getPageCount());
    setPageIndex(flip.getCurrentPageIndex());

    const onFlip = (e: { data: number }) => {
      setPageIndex(e.data);
      scheduleFitBookPages(el, dimensionsRef.current.height, 950);
    };
    flip.on('flip', onFlip);

    const onContentLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) {
        scheduleFitBookPages(el, dimensionsRef.current.height, 0);
      }
    };
    el.addEventListener('load', onContentLoad, true);

    const resizeObserver = new ResizeObserver(() => {
      flip.update();
      scheduleFitBookPages(el, dimensionsRef.current.height, 0);
    });
    resizeObserver.observe(el);

    scheduleFitBookPages(el, height, 100);
    scheduleFitBookPages(el, height, 500);

    return () => {
      removeFormGuards();
      el.removeEventListener('load', onContentLoad, true);
      resizeObserver.disconnect();
      flip.destroy();
      flipRef.current = null;
    };
  }, [projectKey]);

  // Resize reflow only — do not destroy/recreate PageFlip (that breaks React's DOM tree).
  useLayoutEffect(() => {
    const flip = flipRef.current;
    const el = bookRef.current;
    if (!flip || !el) return;

    flip.update();
    scheduleFitBookPages(el, bookHeight, 50);
  }, [bookWidth, bookHeight]);

  const expectedPages = getTotalBookPages(projects.length);

  return (
    <div className="book-shell">
      <div className="book-controls">
        <TableOfContents
          currentPage={pageIndex}
          onNavigate={flipTo}
          projectCount={projects.length}
        />
        <button
          type="button"
          className="btn btn--nav"
          onClick={(e) => {
            e.stopPropagation();
            flipPrev();
          }}
          disabled={pageIndex <= 0}
          aria-label="Previous page"
        >
          ← Prev
        </button>
        <span className="book-controls__indicator">
          Page {pageIndex + 1} / {totalPages || expectedPages}
        </span>
        <button
          type="button"
          className="btn btn--nav"
          onClick={(e) => {
            e.stopPropagation();
            flipNext();
          }}
          disabled={totalPages > 0 && pageIndex >= totalPages - 1}
          aria-label="Next page"
        >
          Next →
        </button>
      </div>

      <div className="book-wrapper">
        <BookPages key={projectKey} ref={bookRef} projects={projects} handlersRef={handlersRef} />
      </div>

      <p className="book-hint handwritten">
        Swipe to flip pages — or tap <strong>Scroll</strong> above for classic scrolling ✨
      </p>
    </div>
  );
}
