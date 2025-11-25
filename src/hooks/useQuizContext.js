import { useContext } from "react";
import { QuizContext } from "../context/QuizProvider";

function useQuizContext() {
  const context = useContext(QuizContext);
  if (context === undefined)
    throw new Error("QuizContext used outside of QuizProvider...");
  return context;
}

export { useQuizContext };
