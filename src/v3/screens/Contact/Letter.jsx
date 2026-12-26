// A letter whose blanks are the form. It rises out of its envelope when first seen, and
// goes back in and flies off only after it was really sent. The moves are in letter.css.
import { useEffect, useRef, useState } from 'react';
import { formKey } from '../../data/contact';
import { profile } from '../../data/profile';
import { sendLetter } from './sendLetter';
import './letter.css';

const isStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isEmail = (text) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

// In the order they are in the letter
const BLANKS = [
  { name: 'name', isFine: Boolean, problem: 'Please add your name.' },
  { name: 'message', isFine: Boolean, problem: 'Please add what you want to talk about.' },
  { name: 'email', isFine: isEmail, problem: 'Please add a full email address, so I can answer.' },
];

function mailTo({ name, message }) {
  const subject = encodeURIComponent(`A letter from ${name}`);
  const body = encodeURIComponent(`Hi Akash,\n\n${message}\n\n${name}`);
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

function Letter() {
  const mail = useRef(null);
  const paper = useRef(null);
  const again = useRef(null);
  const [seen, setSeen] = useState(false);
  const [step, setStep] = useState('writing'); // then 'sending', 'leaving' and 'sent'
  const [wrong, setWrong] = useState(null); // the blank that needs attention
  const [unsent, setUnsent] = useState(null); // why it was not sent, and a link to email it

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );
    observer.observe(mail.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (step !== 'sent') return;
    paper.current.reset();
    again.current.focus({ preventScroll: true });
  }, [step]);

  async function send(event) {
    event.preventDefault();
    if (step !== 'writing') return;
    const form = paper.current;
    const letter = {};
    BLANKS.forEach(({ name }) => (letter[name] = form.elements[name].value.trim()));

    const missing = BLANKS.find(({ name, isFine }) => !isFine(letter[name]));
    setWrong(missing ?? null);
    setUnsent(null);
    if (missing) {
      form.elements[missing.name].focus();
      return;
    }

    setStep('sending');
    try {
      await sendLetter(form);
      setStep(isStill() ? 'sent' : 'leaving');
    } catch (error) {
      setUnsent({ reason: error.message, email: mailTo(letter) });
      setStep('writing');
    }
  }

  function writeAnother() {
    setStep('writing');
    // Once it is visible again
    requestAnimationFrame(() => paper.current?.elements.name.focus({ preventScroll: true }));
  }

  const blank = (name) => ({
    name,
    required: true,
    readOnly: step !== 'writing',
    'aria-invalid': wrong?.name === name,
    'aria-describedby': wrong?.name === name ? 'letter-note' : undefined,
    onChange: () => wrong?.name === name && setWrong(null),
  });

  return (
    <div
      ref={mail}
      className={`mail is-${step} ${seen ? 'is-seen' : ''}`}
      onAnimationEnd={(event) => event.animationName === 'mail-flies' && setStep('sent')}
    >
      <div className="envelope-back" />
      <div className="envelope-flap" />
      <form ref={paper} className="letter" onSubmit={send} noValidate>
        <div className="letter-stamp" aria-hidden="true">
          <span>AB</span>
        </div>
        <p>Hi Akash,</p>
        <p>
          I&apos;m{' '}
          <input
            {...blank('name')}
            aria-label="Your name"
            placeholder="your name"
            autoComplete="name"
            maxLength={80}
          />{' '}
          and I&apos;d like to talk about
        </p>
        <textarea
          {...blank('message')}
          aria-label="What you want to talk about"
          placeholder="an app, a job, an idea"
          rows={3}
          maxLength={3000}
        />
        <p>
          Write back to me at{' '}
          <input
            {...blank('email')}
            type="email"
            aria-label="Your email address"
            placeholder="your email"
            autoComplete="email"
            maxLength={200}
          />
        </p>
        <input type="hidden" name="access_key" value={formKey} />
        {/* People never see this one. Bots tick it, and splitforms puts their letters in Spam. */}
        <input
          type="checkbox"
          name="botcheck"
          className="letter-trap"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <div className="letter-end">
          <button type="submit" aria-disabled={step !== 'writing'}>
            {step === 'writing' ? 'Send the letter' : 'Sending'}
          </button>
          <p id="letter-note" className="letter-note" role="alert">
            {wrong?.problem}
            {unsent && (
              <>
                {unsent.reason} Or <a href={unsent.email}>email it to me</a>.
              </>
            )}
          </p>
        </div>
      </form>
      <div className="envelope-front" />
      <div className="mail-sent" role="status">
        {step === 'sent' && (
          <>
            <strong>On its way.</strong>
            <button ref={again} type="button" onClick={writeAnother}>
              Write another
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Letter;
