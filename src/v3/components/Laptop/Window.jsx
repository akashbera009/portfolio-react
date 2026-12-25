// Shared pieces of the windows shown on the laptop.
import Code from './Code';

const Dots = () => (
  <>
    <i />
    <i />
    <i />
  </>
);

export const TitleBar = ({ title }) => (
  <div className="title-bar">
    <Dots />
    <span>{title}</span>
  </div>
);

export const Browser = ({ title, children }) => (
  <div className="browser">
    <div className="browser-bar">
      <Dots />
      <span>{title}</span>
    </div>
    {children}
  </div>
);

/** Fades in after its screen has arrived; `order` sets the turn. */
export const Reveal = ({ order = 0, children }) => (
  <div className="reveal" style={{ '--order': order }}>
    {children}
  </div>
);

/** Terminal output: rows of [label, text, tone]. */
export const Output = ({ title, rows }) => (
  <pre className="code output">
    {title && (
      <Reveal>
        <span className="code-comment">{title}</span>
      </Reveal>
    )}
    {rows.map(([label, text, tone], i) => (
      <Reveal key={text} order={title ? i + 1 : i}>
        <span className={`output-label tone-${tone ?? 'plain'}`}>{label}</span>
        {text}
      </Reveal>
    ))}
  </pre>
);

/** `files` starts with a space when nested; `open` is the highlighted file. */
export const Editor = ({ files, open, code, comment, children }) => (
  <div className="editor">
    <TitleBar title={open} />
    <div className="editor-files">
      {files.map((file) => (
        <div
          key={file}
          className={`${file.startsWith(' ') ? 'nested' : ''} ${file.trim() === open ? 'open' : ''}`}
        >
          {file.trim()}
        </div>
      ))}
    </div>
    <div className="editor-main">
      <Code comment={comment}>{code}</Code>
      {children}
    </div>
  </div>
);
