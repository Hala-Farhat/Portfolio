import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { PageFlip } from 'page-flip';
import type { Project } from '../data/portfolio';
import { getTotalBookPages } from '../data/bookLayout';
import { useBookDimensions } from '../hooks/useBookDimensions';
import { scheduleFitBookPages } from '../utils/fitBookPages';
import { TableOfContents } from './TableOfContents';
import { BookPages, type BookActionHandlers } from './BookPages';

interface BookProps {
  projects: Project[];
}

export function Book({ projects }: BookProps) {
  const { width: bookWidth, height: bookHeight } = useBookDimensions();
  const bookRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<PageFlip | null>(null);
  const handlersRef = useRef<BookActionHandlers>({
    openCover: () => undefined,
  });
  const [pageIndex, setPageIndex] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const flipNext = useCallback(() => {
    flipRef.current?.flipNext();
  }, []);

  const flipPrev = useCallback(() => {
    flipRef.current?.flipPrev();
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

  useLayoutEffect(() => {
    const el = bookRef.current;
    if (!el) return;

    const pages = el.querySelectorAll('.book-page');
    if (pages.length === 0) return;

    const flip = new PageFlip(el, {
      width: bookWidth,
      height: bookHeight,
      size: 'stretch',
      minWidth: 260,
      maxWidth: 800,
      minHeight: 360,
      maxHeight: 1200,
      maxShadowOpacity: 0.45,
      showCover: true,
      mobileScrollSupport: true,
      swipeDistance: 30,
      drawShadow: true,
      flippingTime: 900,
      usePortrait: true,
      startPage: 0,
      autoSize: true,
    });

    flip.loadFromHTML(pages);
    flipRef.current = flip;
    setTotalPages(flip.getPageCount());
    setPageIndex(flip.getCurrentPageIndex());

    const onFlip = (e: { data: number }) => {
      setPageIndex(e.data);
      scheduleFitBookPages(el, bookHeight, 950);
    };
    flip.on('flip', onFlip);

    const refit = () => {
      flip.update();
      scheduleFitBookPages(el, bookHeight, 50);
    };
    window.addEventListener('resize', refit);

    const onContentLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) {
        scheduleFitBookPages(el, bookHeight, 0);
      }
    };
    el.addEventListener('load', onContentLoad, true);

    const resizeObserver = new ResizeObserver(() => {
      scheduleFitBookPages(el, bookHeight, 0);
    });
    resizeObserver.observe(el);

    scheduleFitBookPages(el, bookHeight, 100);
    scheduleFitBookPages(el, bookHeight, 500);

    return () => {
      window.removeEventListener('resize', refit);
      el.removeEventListener('load', onContentLoad, true);
      resizeObserver.disconnect();
      flip.destroy();
      pages.forEach((page) => el.appendChild(page));
      flipRef.current = null;
      setTotalPages(0);
      setPageIndex(0);
    };
  }, [projectKey, bookWidth, bookHeight]);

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
          onClick={flipPrev}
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
          onClick={flipNext}
          disabled={totalPages > 0 && pageIndex >= totalPages - 1}
          aria-label="Next page"
        >
          Next →
        </button>
      </div>

      <div className="book-wrapper">
        <BookPages ref={bookRef} projects={projects} handlersRef={handlersRef} />
      </div>

      <p className="book-hint handwritten">Swipe or use arrows to flip pages ✨</p>
    </div>
  );
}
