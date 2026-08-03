// One long vintage-paper letter that grows to fit all paragraphs. The paper
// itself is as tall as the text needs — you scroll down the sheet, reading
// top to bottom continuously. The paper photo (a CSS background) tiles
// vertically so the texture repeats down the length of the letter.
export default function LetterPage({ paragraphs, big = false, footer }) {
  return (
    <div className={`letter-sheet${big ? " letter-sheet--big" : ""}`}>
      <div className="letter-sheet-stains" aria-hidden="true" />
      <div className="letter-sheet-text">
        {paragraphs.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      {footer && <div className="letter-sheet-footer">{footer}</div>}
    </div>
  );
}
