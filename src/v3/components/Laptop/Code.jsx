// A small highlighter, enough for the short snippets on the laptop screen.

const KEYWORDS =
  '@\\w+|export|function|const|return|if|else|guard|func|fun|class|def|with|raise|lambda';

const TOKENS = {
  slash: new RegExp(`(//.*)|("[^"]*"|'[^']*')|(${KEYWORDS})\\b|\\b(\\d+|true|false)\\b|([A-Za-z_]\\w*)(?=\\()|(?<=</?)([A-Z]\\w*)`, 'g'),
  hash: new RegExp(`(#.*)|("[^"]*"|'[^']*')|\\b(${KEYWORDS})\\b|\\b(\\d+|True|False)\\b|([A-Za-z_]\\w*)(?=\\()`, 'g'),
};
const TONES = ['comment', 'string', 'keyword', 'number', 'name', 'name'];

function highlight(line, pattern) {
  const parts = [];
  let last = 0;
  for (const match of line.matchAll(pattern)) {
    const tone = TONES[match.slice(1).findIndex((group) => group !== undefined)];
    parts.push(line.slice(last, match.index));
    parts.push(
      <span key={match.index} className={`code-${tone}`}>
        {match[0]}
      </span>
    );
    last = match.index + match[0].length;
  }
  parts.push(line.slice(last));
  return parts;
}

function Code({ children, comment = 'slash' }) {
  return (
    <pre className="code">
      {children.split('\n').map((line, i) => (
        <div key={i} className="code-line">
          {line ? highlight(line, TOKENS[comment]) : '\u00a0'}
        </div>
      ))}
    </pre>
  );
}

export default Code;
