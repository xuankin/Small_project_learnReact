function Results({ score, totalQuestion, restartQuiz, replayQuiz }) {
  return (
    <div>
      <h2>Ket qua</h2>
      <p className="result">
        Ban Tra loi dung {score}/{totalQuestion} cau
      </p>
      <div className="resultButtonsContainer">
        <button className="result-button" onClick={replayQuiz}>
          Xem lai
        </button>
        <button className="result-button" onClick={restartQuiz}>
          Lam lai
        </button>
      </div>
    </div>
  );
}

export default Results;
