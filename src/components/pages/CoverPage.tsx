import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolio';
import { useTypewriter } from '../../hooks/useTypewriter';
import { fadeIn, fadeInUp, scaleIn } from '../../utils/pageMotion';
import { WelcomeMascot } from '../doodles/Mascots';
import { BookPageInner } from '../BookPageInner';

interface CoverPageProps {
  onOpen?: () => void;
  inBook?: boolean;
}

export function CoverPage({ onOpen, inBook }: CoverPageProps) {
  const typed = useTypewriter(personalInfo.typingLines);

  return (
    <div className="page page--cover">
      <BookPageInner inBook={inBook}>
        <motion.div
          className="cover__ribbon"
          {...(inBook
            ? { initial: false as const, style: { rotate: 8 } }
            : {
                initial: { rotate: 20, opacity: 0 },
                animate: { rotate: 8, opacity: 1 },
                transition: { type: 'spring', stiffness: 200 },
              })}
        >
          Portfolio 2026
        </motion.div>

        <motion.div {...scaleIn(inBook, { delay: 0.2 })}>
          <WelcomeMascot />
        </motion.div>

        <motion.h1 className="cover__title" {...fadeInUp(inBook, { delay: 0.35 })}>
          Hey, I&apos;m {personalInfo.name.split(' ')[0]}! 👋
        </motion.h1>

        <motion.p className="cover__subtitle" {...fadeIn(inBook, { delay: 0.45 })}>
          {personalInfo.title}
        </motion.p>
        <motion.p
          className="cover__subtitle cover__subtitle--small"
          {...fadeIn(inBook, { delay: 0.5 })}
        >
          {personalInfo.subtitle}
        </motion.p>

        <motion.p className="cover__tagline handwritten" {...fadeIn(inBook, { delay: 0.55 })}>
          {personalInfo.homeIntro}
        </motion.p>

        <motion.div className="cover__typewriter" aria-live="polite" {...fadeIn(inBook, { delay: 0.6 })}>
          <span className="handwritten">{typed}</span>
          <span className="typewriter-cursor" aria-hidden>
            |
          </span>
        </motion.div>

        {onOpen && (
          <motion.button
            type="button"
            className="btn btn--sketch cover__btn"
            onClick={onOpen}
            {...fadeInUp(inBook, { delay: 0.7 })}
            whileHover={{ scale: 1.05, rotate: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Open Book 📖
          </motion.button>
        )}

        <motion.div
          className="cover__doodle cover__doodle--star"
          animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          ★
        </motion.div>
        <motion.div
          className="cover__doodle cover__doodle--heart"
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
        >
          ♥
        </motion.div>
      </BookPageInner>
    </div>
  );
}
