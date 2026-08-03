import { useRef, useState } from "react";

const MAX_DODGES = 7;

// Growing "yes" + a "no" that orbits around the "yes" button on hover/touch,
// then hides behind it once she's tried to click it 5 times.
export default function PlayfulQuestion({ question, yesLabel, noLabel, teases, onYes }) {
  const [dodges, setDodges] = useState(0);
  const [noPos, setNoPos] = useState(null);
  const [hidden, setHidden] = useState(false);
  const angleRef = useRef(Math.random() * Math.PI * 2);
  const yesBtnRef = useRef(null);
  const noBtnRef = useRef(null);

  const dodge = () => {
    if (hidden) return;
    const yesBtn = yesBtnRef.current;
    const noBtn = noBtnRef.current;
    if (!yesBtn || !noBtn) return;

    const yesRect = yesBtn.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();
    const yesCenterTop = yesRect.top + yesRect.height / 2;
    const yesCenterLeft = yesRect.left + yesRect.width / 2;

    const nextDodges = dodges + 1;

    if (nextDodges >= MAX_DODGES) {
      // Snap behind the Yes button so it's fully covered.
      setNoPos({
        top: `${yesCenterTop - noRect.height / 2}px`,
        left: `${yesCenterLeft - noRect.width / 2}px`,
      });
      setHidden(true);
      setDodges(nextDodges);
      return;
    }

    // Step around the yes button by a random 90-180deg turn each dodge.
    angleRef.current += Math.PI / 2 + Math.random() * (Math.PI / 2);
    const radius = Math.max(yesRect.width, yesRect.height) / 2 + 80;

    const rawTop = yesCenterTop + Math.sin(angleRef.current) * radius - noRect.height / 2;
    const rawLeft = yesCenterLeft + Math.cos(angleRef.current) * radius - noRect.width / 2;
    const newTop = Math.min(Math.max(rawTop, 8), window.innerHeight - noRect.height - 8);
    const newLeft = Math.min(Math.max(rawLeft, 8), window.innerWidth - noRect.width - 8);

    setNoPos({ top: `${newTop}px`, left: `${newLeft}px` });
    setDodges(nextDodges);
  };

  const yesScale = Math.min(1 + dodges * 0.08, 2.2);
  const tease = dodges > 0 ? teases[(dodges - 1) % teases.length] : "";

  return (
    <div className="playful-question">
      <h1>{question}</h1>

      {tease && <p className="tease">{tease}</p>}

      <div className="question-buttons">
        <button
          ref={yesBtnRef}
          className="yes-btn"
          style={{ transform: `scale(${yesScale})`, transformOrigin: "center" }}
          onClick={onYes}
        >
          {yesLabel}
        </button>

        <button
          ref={noBtnRef}
          className={`no-btn${hidden ? " no-btn--hidden" : ""}`}
          style={noPos ? { position: "fixed", ...noPos } : undefined}
          onMouseEnter={dodge}
          onTouchStart={(e) => {
            e.preventDefault();
            dodge();
          }}
          onClick={(e) => e.preventDefault()}
        >
          {noLabel}
        </button>
      </div>
    </div>
  );
}
