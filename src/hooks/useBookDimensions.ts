import { useLayoutEffect, useState } from 'react';

export interface BookDimensions {
  width: number;
  height: number;
}

const BASE_WIDTH = 520;
const BASE_HEIGHT = 680;
const ASPECT = BASE_HEIGHT / BASE_WIDTH;

export function getBookDimensions(): BookDimensions {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const horizontalPadding = vw < 480 ? 20 : 32;
  const verticalReserved = Math.min(vw < 480 ? 180 : 210, Math.round(vh * 0.26));

  let width = Math.min(BASE_WIDTH, vw - horizontalPadding);
  let height = Math.round(width * ASPECT);

  const maxHeight = Math.min(BASE_HEIGHT, vh - verticalReserved);
  if (height > maxHeight) {
    height = Math.max(320, maxHeight);
    width = Math.round(height / ASPECT);
  }

  width = Math.max(260, Math.min(800, width));
  height = Math.max(320, Math.min(1200, height));

  return { width, height };
}

export function useBookDimensions(): BookDimensions {
  const [dimensions, setDimensions] = useState(getBookDimensions);

  useLayoutEffect(() => {
    const onResize = () => setDimensions(getBookDimensions());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return dimensions;
}
