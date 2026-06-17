import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolio';
import { fadeIn, fadeInUp } from '../../utils/pageMotion';
import { MailMascot } from '../doodles/Mascots';
import { BookPageInner } from '../BookPageInner';

interface ContactPageProps {
  inBook?: boolean;
  part?: 1 | 2;
}

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

export function ContactPage({ inBook, part = 1 }: ContactPageProps) {
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get('name') as string;
    const email = data.get('email') as string;
    const message = data.get('message') as string;

    setSubmitState('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      let result: { error?: string; success?: boolean } = {};
      try {
        result = await response.json();
      } catch {
        throw new Error('Server not available. Restart with: npm run dev');
      }

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }

      setSubmitState('success');
      form.reset();
    } catch (error) {
      setSubmitState('error');
      setErrorMessage(error instanceof Error ? error.message : 'Failed to send message');
    }
  };

  if (part === 2) {
    return (
      <div className="page page--contact page--contact-2">
        <BookPageInner inBook={inBook}>
          <motion.h2 className="page__title" {...fadeIn(inBook)}>
            Send a Letter
          </motion.h2>
          <motion.div {...fadeInUp(inBook, { delay: 0.1 })}>
          <form
            className="contact__form letter-paper"
            onSubmit={handleSubmit}
          >
            <label className="form-label">
              Your name
              <input
                type="text"
                name="name"
                required
                className="form-input form-input--hand"
                placeholder="..."
                disabled={submitState === 'loading'}
              />
            </label>
            <label className="form-label">
              Your email
              <input
                type="email"
                name="email"
                required
                className="form-input form-input--hand"
                placeholder="you@example.com"
                disabled={submitState === 'loading'}
              />
            </label>
            <label className="form-label">
              Your message
              <textarea
                name="message"
                required
                rows={inBook ? 3 : 5}
                className="form-input form-input--hand"
                placeholder="Write your letter here..."
                disabled={submitState === 'loading'}
              />
            </label>
            {submitState === 'error' && (
              <p className="contact__error" role="alert">
                {errorMessage}
              </p>
            )}
            {submitState === 'success' && (
              <p className="contact__success" role="status">
                Your letter was sent! I&apos;ll get back to you soon.
              </p>
            )}
            <motion.button
              type="submit"
              className="btn btn--sketch"
              whileHover={{ scale: submitState === 'loading' ? 1 : 1.03 }}
              whileTap={{ scale: submitState === 'loading' ? 1 : 0.98 }}
              disabled={submitState === 'loading' || submitState === 'success'}
            >
              {submitState === 'loading'
                ? 'Sending...'
                : submitState === 'success'
                  ? 'Sent! ✉️'
                  : 'Send Letter ✉️'}
            </motion.button>
          </form>
          </motion.div>
        </BookPageInner>
      </div>
    );
  }

  return (
    <div className="page page--contact">
      <BookPageInner inBook={inBook}>
        <div className="contact__header">
          <motion.h2 className="page__title" {...fadeIn(inBook)}>
            Contact
          </motion.h2>
          <MailMascot />
        </div>

        <motion.div className="contact__info letter-paper" {...fadeInUp(inBook)}>
          <p className="handwritten contact__greeting">Dear visitor,</p>
          <p>I&apos;d love to hear from you! Reach out anytime:</p>
          <ul className="contact__list">
            <li>
              <span>✉️</span>
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            </li>
            <li>
              <span>🐙</span>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <span>💼</span>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
          <a
            href={personalInfo.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--sketch btn--small contact__cv"
          >
            View CV 📄
          </a>
          <p className="contact__hint handwritten">Flip to the next page to send me a letter ✉️</p>
        </motion.div>
      </BookPageInner>
    </div>
  );
}
