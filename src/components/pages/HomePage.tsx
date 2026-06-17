import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolio';
import { useTypewriter } from '../../hooks/useTypewriter';
import { WelcomeMascot } from '../doodles/Mascots';

interface HomePageProps {
  onOpen?: () => void;
  inBook?: boolean;
}

export function HomePage({ onOpen, inBook }: HomePageProps) {
  const typed = useTypewriter(personalInfo.typingLines);

  return (
    <div className="page page--home">
      <div className="page__inner page__inner--fit">
        <motion.div
          {...(inBook
            ? { initial: false as const }
            : {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5 },
              })}
          className="home__content"
        >
          <WelcomeMascot />
          <h2 className="page__title home__greeting">Hey, I'm Hala! 👋</h2>
          <p className="home__intro handwritten">{personalInfo.homeIntro}</p>
          <div className="home__typewriter" aria-live="polite">
            <span className="home__typewriter-text handwritten">{typed}</span>
            <span className="home__cursor" aria-hidden>|</span>
          </div>
          {onOpen && (
            <motion.button
              type="button"
              className="btn btn--sketch home__cta"
              onClick={onOpen}
              whileHover={{ scale: 1.04, rotate: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              Open My Book 📖
            </motion.button>
          )}
        </motion.div>
        <div className="home__doodles" aria-hidden>
          <motion.span
            className="home__doodle home__doodle--1"
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            ✨
          </motion.span>
          <motion.span
            className="home__doodle home__doodle--2"
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            💻
          </motion.span>
        </div>
      </div>
    </div>
  );
}
