import type { ReactNode } from 'react';

interface BookPageInnerProps {
  inBook?: boolean;
  children: ReactNode;
  className?: string;
}

export function BookPageInner({ inBook, children, className = '' }: BookPageInnerProps) {
  const innerClass = ['page__inner', inBook && 'page__inner--book', className].filter(Boolean).join(' ');

  return (
    <div className={innerClass}>
      {inBook ? <div className="page__book-body">{children}</div> : children}
    </div>
  );
}
