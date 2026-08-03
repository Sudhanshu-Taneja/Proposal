import { useEffect } from "react";
import confetti from "canvas-confetti";
import { content } from "../content";
import FunkyButton from "../components/FunkyButton";

export default function Celebration({ onReplay }) {
  useEffect(() => {
    const fire = () =>
      confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 } });
    fire();
    const t1 = setTimeout(fire, 500);
    const t2 = setTimeout(fire, 1100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="view celebration">
      <h1 className="celebration-msg">{content.celebration}</h1>
    </div>
  );
}
