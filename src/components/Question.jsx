import { useQuizContext } from "../hooks/useQuizContext";
import Options from "./Options";

function Question() {
  const {
    state: { questionIndex, questions, answer },
    dispatch,
  } = useQuizContext();
  const questionItem = questions[questionIndex];

  return (
    <div>
      <h4>{questionItem.question}</h4>

      <Options
        questionItem={questionItem}
        dispatch={dispatch}
        answer={answer}
      />
    </div>
  );
}

export default Question;
