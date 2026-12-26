// Sends the letter with splitforms. Resolves only when it was accepted. In every other
// case it throws an error whose message can be shown to the visitor.
const PATIENCE = 15000; // milliseconds to wait for an answer

export async function sendLetter(form) {
  const letter = new FormData(form);
  letter.set('subject', `A letter from ${letter.get('name').trim()}`); // of the email to Akash

  let answer;
  try {
    const response = await fetch('https://splitforms.com/api/submit', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: letter,
      signal: AbortSignal.timeout(PATIENCE),
    });
    answer = await response.json();
  } catch {
    throw new Error("Couldn't send. Please try again.");
  }
  if (!answer.success) throw new Error(answer.message || "Couldn't send. Please try again.");
  window.splitforms?.done(form);
}

// The script of splitforms: shows in the dashboard at which blank visitors stop. It adds
// a hidden sf_sid blank to the letter. Loaded here and not in index.html, because v1 and
// v2 do not use it.
export function loadSplitforms() {
  const src = 'https://splitforms.com/embed.js';
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement('script');
  script.src = src;
  script.async = true;
  document.body.append(script);
}
