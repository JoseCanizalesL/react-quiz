import Options from "./Options";

function Question({ questionItem, dispatch, answer }) {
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
