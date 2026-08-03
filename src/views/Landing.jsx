import { content } from "../content";
import FunkyButton from "../components/FunkyButton";
import LetterPage from "../components/LetterPage";

export default function Landing({ onNext }) {
  return (
    <div className="scroll-view landing">
      {/* OWNER: edit friendshipParagraph in src/content.js */}
      <LetterPage
        paragraphs={content.friendshipParagraph}
        footer={<FunkyButton onClick={onNext}>take my hand →</FunkyButton>}
      />
    </div>
  );
}
