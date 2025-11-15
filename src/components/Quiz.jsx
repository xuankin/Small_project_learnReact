import { useEffect, useState } from "react";
import Results from "./Results";

const quizData = [
  {
    question: "Biến nào sau đây là hợp lệ trong JavaScript?",
    options: ["1variable", "_variable", "var-name", "var name"],
    answer: "_variable",
  },
  {
    question:
      "Trong JavaScript, kiểu dữ liệu nào sau đây là kiểu dữ liệu nguyên thủy (primitive)?",
    options: ["object", "array", "string", "function"],
    answer: "string",
  },
  {
    question:
      "Thuật toán sắp xếp nào sau đây có độ phức tạp trung bình là O(n log n)?",
    options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Linear Sort"],
    answer: "Merge Sort",
  },
  {
    question: "Kết quả của `typeof null` trong JavaScript là gì?",
    options: ["'null'", "'undefined'", "'object'", "'number'"],
    answer: "'object'",
  },
  {
    question: "Bộ nhớ Stack dùng để làm gì?",
    options: [
      "Lưu trữ dữ liệu dạng hàng đợi",
      "Lưu trữ các lời gọi hàm (function calls)",
      "Lưu ảnh",
      "Lưu video",
    ],
    answer: "Lưu trữ các lời gọi hàm (function calls)",
  },
  {
    question: "Toán tử nào so sánh nghiêm ngặt giá trị và kiểu dữ liệu?",
    options: ["==", "===", "!=", "="],
    answer: "===",
  },
  {
    question: "JSON là viết tắt của gì?",
    options: [
      "Java Syntax Object Notation",
      "JavaScript Object Notation",
      "JavaScript Online Network",
      "Java Server Object Notation",
    ],
    answer: "JavaScript Object Notation",
  },
  {
    question:
      "Cấu trúc dữ liệu nào hoạt động theo nguyên tắc FIFO (First In First Out)?",
    options: ["Stack", "Queue", "Array", "Linked List"],
    answer: "Queue",
  },
  {
    question: "Câu lệnh nào in ra nội dung trong console trình duyệt?",
    options: ["print()", "console.log()", "echo()", "show()"],
    answer: "console.log()",
  },
  {
    question:
      "Khi bạn viết `let x;` trong JavaScript, giá trị ban đầu của x là gì?",
    options: ["null", "0", "undefined", "false"],
    answer: "undefined",
  },
  {
    question: "HTML là gì?",
    options: [
      "Ngôn ngữ lập trình để xử lý logic",
      "Ngôn ngữ đánh dấu để tạo cấu trúc website",
      "Framework của JavaScript",
      "Trình duyệt web",
    ],
    answer: "Ngôn ngữ đánh dấu để tạo cấu trúc website",
  },
  {
    question: "Trong thuật toán, Big O dùng để đo gì?",
    options: [
      "Tốc độ mạng",
      "Thời gian load ảnh",
      "Độ phức tạp của thuật toán",
      "Dung lượng RAM máy tính",
    ],
    answer: "Độ phức tạp của thuật toán",
  },
];

function Quiz() {
  const [optionSelected, setOptionSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState(
    Array.from({ length: quizData.length })
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const handleSelectOption = (option, index) => {
    setOptionSelected(option);
    const updatedAnswers = [...userAnswers];
    updatedAnswers[currentQuestionIndex] = index;
    setUserAnswers(updatedAnswers);
  };
  const [isQuizEnded, setIsQuizEnded] = useState(false);
  useEffect(() => {
    const answer = userAnswers[currentQuestionIndex];

    if (answer !== undefined) {
      const pastQuestion = quizData[currentQuestionIndex].options[answer];
      setOptionSelected(pastQuestion);
    } else {
      setOptionSelected(null);
    }
  }, [currentQuestionIndex, userAnswers]);

  const goNextQuestion = () => {
    if (currentQuestionIndex === quizData.length - 1) {
      setIsQuizEnded(true);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const goPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };
  useEffect(() => {
    if (optionSelected === quizData[currentQuestionIndex].answer) {
      setScore((prev) => prev + 1);
    }
  }, [optionSelected]);
  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setIsQuizEnded(false);
    setOptionSelected("");
    setScore(0);
    setUserAnswers(Array.from({ length: quizData.length }));
  };
  const replayQuiz = () => {
    setCurrentQuestionIndex(0);
    setIsQuizEnded(false);
    setOptionSelected("");
  };
  if (isQuizEnded) {
    return (
      <Results
        score={score}
        totalQuestion={quizData.length}
        restartQuiz={restartQuiz}
        replayQuiz={replayQuiz}
      />
    );
  }
  return (
    <>
      <h2>Cau {currentQuestionIndex + 1}</h2>
      <p className="question">{quizData[currentQuestionIndex].question}</p>
      {quizData[currentQuestionIndex].options.map((option, index) => {
        return (
          <button
            key={index}
            className={`option ${
              userAnswers[currentQuestionIndex] === index ? "selected" : ""
            }`}
            disabled={!!optionSelected && optionSelected !== option}
            onClick={() => handleSelectOption(option, index)}
          >
            {option}
          </button>
        );
      })}
      {optionSelected === quizData[currentQuestionIndex].answer ? (
        <p className="correct-answer">Dap an dung!</p>
      ) : optionSelected ? (
        <p className="incorrect-answer">Dap an sai!</p>
      ) : null}
      <div className="nav-buttons">
        <button
          className="nav-button"
          disabled={currentQuestionIndex === 0}
          onClick={goPreviousQuestion}
        >
          Previous
        </button>
        <button
          className="nav-button"
          disabled={!optionSelected}
          onClick={goNextQuestion}
        >
          {currentQuestionIndex === quizData.length - 1
            ? "Hoan thanh ket qua"
            : "Next"}
        </button>
      </div>
    </>
  );
}

export default Quiz;
