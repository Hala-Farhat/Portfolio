/// <reference types="vite/client" />

declare module 'page-flip' {
  export class PageFlip {
    constructor(element: HTMLElement, settings?: Record<string, unknown>);
    loadFromHTML(pages: NodeListOf<Element> | Element[]): void;
    flipNext(corner?: string): void;
    flipPrev(corner?: string): void;
    flip(page: number, corner?: string): void;
    turnToPage(page: number): void;
    getPageCount(): number;
    getCurrentPageIndex(): number;
    update(): void;
    destroy(): void;
    on(event: string, callback: (e: { data: number }) => void): void;
  }
}
