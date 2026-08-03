import { content } from "../content";
import PhotoCollage from "../components/PhotoCollage";
import PlayfulQuestion from "../components/PlayfulQuestion";
import LetterPage from "../components/LetterPage";

export default function Proposal({ onNext }) {
  return (
    <div className="scroll-view proposal">
      <PhotoCollage />
      {/* OWNER: edit proposalParagraph in src/content.js */}
      <LetterPage
        paragraphs={content.proposalParagraph}
        big
        footer={
          <PlayfulQuestion
            question={content.girlfriendQuestion}
            yesLabel={content.girlfriendYesLabel}
            noLabel={content.girlfriendNoLabel}
            teases={content.girlfriendTeases}
            onYes={onNext}
          />
        }
      />
    </div>
  );
}
