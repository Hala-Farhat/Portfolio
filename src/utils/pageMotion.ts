/** Framer Motion props that work inside page-flip (hidden pages never trigger whileInView). */
type MotionOpts = {
  delay?: number;
};

export function fadeIn(inBook?: boolean, opts?: MotionOpts) {
  if (inBook) {
    return {
      initial: false as const,
      ...(opts?.delay ? { transition: { delay: opts.delay } } : {}),
    };
  }
  return {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    ...(opts?.delay ? { transition: { delay: opts.delay } } : {}),
  };
}

export function fadeInUp(inBook?: boolean, opts?: MotionOpts) {
  if (inBook) {
    return {
      initial: false as const,
      ...(opts?.delay ? { transition: { delay: opts.delay } } : {}),
    };
  }
  return {
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    ...(opts?.delay ? { transition: { delay: opts.delay } } : {}),
  };
}

export function fadeInLeft(inBook?: boolean, opts?: MotionOpts) {
  if (inBook) {
    return {
      initial: false as const,
      ...(opts?.delay ? { transition: { delay: opts.delay } } : {}),
    };
  }
  return {
    initial: { opacity: 0, x: -12 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true },
    ...(opts?.delay ? { transition: { delay: opts.delay } } : {}),
  };
}

export function scaleIn(inBook?: boolean, opts?: MotionOpts) {
  if (inBook) {
    return {
      initial: false as const,
      ...(opts?.delay ? { transition: { delay: opts.delay } } : {}),
    };
  }
  return {
    initial: { opacity: 0, scale: 0.9 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true },
    ...(opts?.delay ? { transition: { delay: opts.delay } } : {}),
  };
}
