// A letter whose blanks are the form. Its envelope lies flat on the table; once the laptop
// is put down next to it, it is picked up and opened, and the letter rises out of it. The letter goes back in and
// flies off only after it was really sent. The moves are in letter.css.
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
  {
    name: 'message',
    isFine: Boolean,
    problem: 'Please add what you want to talk about.',
  },
  {
    name: 'email',
    isFine: isEmail,
    problem: 'Please add a full email address, so I can answer.',
  },
];

function mailTo({ name, message }) {
  const subject = encodeURIComponent(`A letter from ${name}`);
  const body = encodeURIComponent(`Hi Akash,\n\n${message}\n\n${name}`);
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

// placed: whether the laptop is on the table, or null when it does not wait for that
function Letter({ placed }) {
  const lying = useRef(null); // where the envelope lies on the table
  const paper = useRef(null);
  const again = useRef(null);
  const [open, setOpen] = useState(false); // picked up from the table and opened
  const [step, setStep] = useState('writing'); // then 'sending', 'leaving' and 'sent'
  const [wrong, setWrong] = useState(null); // the blank that needs attention
  const [unsent, setUnsent] = useState(null); // why it was not sent, and a link to email it

  // It opens when the laptop is put down next to it, and closes when that is lifted again
  useEffect(() => {
    if (placed !== null) setOpen(placed);
  }, [placed]);

  // On phones the laptop comes after the letter: there it opens when it is seen, and is
  // closed again once all of it is below the screen
  useEffect(() => {
    if (placed !== null) return;
    const place = lying.current.parentElement;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting, intersectionRatio, boundingClientRect }) => {
          if (target === lying.current && intersectionRatio >= 0.5) setOpen(true);
          const below = boundingClientRect.top > window.innerHeight / 2;
          if (target === place && !isIntersecting && below) setOpen(false);
        }),
      { threshold: [0, 0.5] }
    );
    observer.observe(lying.current);
    observer.observe(place);
    return () => observer.disconnect();
  }, [placed]);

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
      // On phones the envelope can be below the screen. If it is in view nothing scrolls.
      if (!isStill()) lying.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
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
      className={`mail-place is-${step} ${open ? 'is-open' : ''}`}
      onFocus={() => setOpen(true)}
      onClick={() => setOpen(true)}
    >
      <div ref={lying} className="mail-shadow" />
      <div
        className="mail"
        onAnimationEnd={(event) => event.animationName === 'mail-flies' && setStep('sent')}
      >
        <div className="envelope-back" />
        <div className="envelope-flap" />
        <form ref={paper} className="letter" onSubmit={send} noValidate>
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
      </div>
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
