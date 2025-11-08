function Options({ questionItem, dispatch, answer }) {
  const hasAnswered = answer !== null;

  return (
    <div className="options">
      {questionItem.options.map((option, index) => (
        <button
          className={`btn btn-option ${index === answer ? "answer" : ""} ${
            hasAnswered &&
            (index === questionItem.correctOption ? "correct" : "wrong")
          }`}
          onClick={() => dispatch({ type: "newAnswer", payload: index })}
          key={`${questionItem.id}${option}`}
          disabled={hasAnswered}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Options;
