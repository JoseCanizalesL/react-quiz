import { createContext } from "react";
import { useQuiz } from "../hooks/useQuiz";

const QuizContext = createContext();

function QuizProvider({ children }) {
  const [state, dispatch] = useQuiz();

  return (
    <QuizContext.Provider
      value={{
        state: state,
        dispatch: dispatch,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export { QuizProvider, QuizContext };
