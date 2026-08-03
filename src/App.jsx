import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "@fontsource/caveat/400.css";
import Landing from "./views/Landing";
import Question from "./views/Question";
import Proposal from "./views/Proposal";
import Celebration from "./views/Celebration";
import "./styles/global.css";

export default function App() {
  const [view, setView] = useState("landing");

  const render = () => {
    switch (view) {
      case "landing":
        return <Landing onNext={() => setView("question")} />;
      case "question":
        return <Question onYes={() => setView("proposal")} />;
      case "proposal":
        return <Proposal onNext={() => setView("celebration")} />;
      case "celebration":
        return <Celebration onReplay={() => setView("landing")} />;
      default:
        return null;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        style={{ minHeight: "100vh" }}
      >
        {render()}
      </motion.div>
    </AnimatePresence>
  );
}
