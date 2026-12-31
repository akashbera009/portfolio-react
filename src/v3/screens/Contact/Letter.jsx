// A letter whose blanks are the form. Its envelope leans on the phone stand; once the laptop
// is put down next to it, it is picked up and opened, and the letter rises out of it. The
// letter goes back in and flies off only after it was really sent. The moves are in
// envelopeMoves.js.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { track } from '../../analytics/track';
import { formKey } from '../../data/contact';
import { profile } from '../../data/profile';
import { EnvelopeBack, EnvelopeFlap, EnvelopeFront } from './Envelope';
import { moveEnvelope } from './envelopeMoves';
import { sendLetter } from './sendLetter';
import './letter.css';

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

// placed: whether the laptop is on the table, or null when it does not wait for that.
// open: whether the envelope is picked up and opened. spot: where it leans on the stand.
function Letter({ placed, open, setOpen, spot }) {
  const place = useRef(null);
  const mail = useRef(null);
  const lying = useRef(null); // the shadow under the envelope
  const restShadow = useRef(null); // the same while it leans on the stand
  const flap = useRef(null);
  const paper = useRef(null);
  const again = useRef(null);
  const typedIn = useRef(new Set()); // the blanks, for the analytics. Never what was typed
  const moves = useRef(null); // see envelopeMoves.js. None with reduced motion
  const [step, setStep] = useState('writing'); // then 'sending', 'leaving' and 'sent'
  const [wrong, setWrong] = useState(null); // the blank that needs attention
  const [unsent, setUnsent] = useState(null); // why it was not sent, and a link to email it

  // It opens when the laptop is put down next to it, and closes when that is lifted again
  useEffect(() => {
    if (placed !== null) setOpen(placed);
  }, [placed, setOpen]);

  // On phones the laptop comes after the letter: there it opens when it is seen, and is
  // closed again once all of it is below the screen
  useEffect(() => {
    if (placed !== null) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting, intersectionRatio, boundingClientRect }) => {
          if (target === lying.current && intersectionRatio >= 0.5) setOpen(true);
          const below = boundingClientRect.top > window.innerHeight / 2;
          if (target === place.current && !isIntersecting && below) setOpen(false);
        }),
      { threshold: [0, 0.5] }
    );
    observer.observe(lying.current);
    observer.observe(place.current);
    return () => observer.disconnect();
  }, [placed, setOpen]);

  useLayoutEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const parts = {
      mail: mail.current,
      shadow: lying.current,
      restShadow: restShadow.current,
      flap: flap.current,
      letter: paper.current,
    };
    function begin() {
      moves.current?.stop();
      moves.current = still.matches ? null : moveEnvelope(place.current, parts, spot.current);
    }
    begin();
    const sizes = new ResizeObserver(() => moves.current?.measure());
    [place.current, spot.current.closest('.contact')].forEach((element) => sizes.observe(element));
    still.addEventListener('change', begin);
    return () => {
      sizes.disconnect();
      still.removeEventListener('change', begin);
      moves.current?.stop();
      moves.current = null;
    };
  }, [spot]);

  // Sent and out of sight, a new one leans on the stand at once, for "Write another"
  useEffect(() => {
    if (step === 'sent') moves.current?.jump(false);
    else moves.current?.play(open);
  }, [open, step]);

  useEffect(() => {
    if (step !== 'sent') return;
    paper.current.reset();
    again.current.focus({ preventScroll: true });
  }, [step]);

  async function send(event) {
    event.preventDefault();
    if (step !== 'writing') return;
    track('letter_send_click');
    const form = paper.current;
    const letter = {};
    BLANKS.forEach(({ name }) => (letter[name] = form.elements[name].value.trim()));

    const missing = BLANKS.find(({ name, isFine }) => !isFine(letter[name]));
    setWrong(missing ?? null);
    setUnsent(null);
    if (missing) {
      track('letter_incomplete', { item: missing.name });
      form.elements[missing.name].focus();
      return;
    }

    setStep('sending');
    try {
      await sendLetter(form);
    } catch (error) {
      track('letter_failed');
      setUnsent({ reason: error.message, email: mailTo(letter) });
      setStep('writing');
      return;
    }
    track('letter_sent');
    if (moves.current) {
      setStep('leaving');
      // On phones the envelope can be below the screen. If it is in view nothing scrolls.
      lying.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      await moves.current.leave().catch(() => {}); // stopped halfway: it was sent all the same
    }
    setStep('sent');
  }

  function writeAnother() {
    setStep('writing');
    // Once it is visible again
    requestAnimationFrame(() => paper.current?.elements.name.focus({ preventScroll: true }));
  }

  function typed(name) {
    if (wrong?.name === name) setWrong(null);
    if (typedIn.current.has(name)) return;
    typedIn.current.add(name);
    track('letter_typed', { item: name });
  }

  const blank = (name) => ({
    name,
    required: true,
    readOnly: step !== 'writing',
    'aria-invalid': wrong?.name === name,
    'aria-describedby': wrong?.name === name ? 'letter-note' : undefined,
    onChange: () => typed(name),
  });

  return (
    <div
      ref={place}
      className={`mail-place is-${step}`}
      onFocus={() => setOpen(true)}
      onClick={() => setOpen(true)}
    >
      <div ref={lying} className="mail-shadow" />
      <div className="rest-shadow">
        <div ref={restShadow} />
      </div>
      <div ref={mail} className="mail">
        <EnvelopeBack />
        <EnvelopeFlap ref={flap} />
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
                  {unsent.reason} Or{' '}
                  <a
                    href={unsent.email}
                    onClick={() => track('email_click', { place: 'letter' })}
                  >
                    email it to me
                  </a>
                  .
                </>
              )}
            </p>
          </div>
        </form>
        <EnvelopeFront />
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
