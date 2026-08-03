import { content } from "../content";
import PlayfulQuestion from "../components/PlayfulQuestion";

export default function Question({ onYes }) {
  return (
    <div className="view question">
      <PlayfulQuestion
        question={content.question}
        yesLabel={content.yesLabel}
        noLabel={content.noLabel}
        teases={content.teases}
        onYes={onYes}
      />
    </div>
  );
}
