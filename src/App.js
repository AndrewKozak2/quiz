import { useState } from "react";
import "./App.css";

const questions = [
  {
    title: "React - це ... ?",
    variants: ["бібліотека", "фреймворк", "додаток"],
    correct: 0,
  },
  {
    title: "Компонент - це ... ",
    variants: ["додаток", "частина інтерфейсу або функція", "те саме, що HTML"],
    correct: 1,
  },
  {
    title: "Що таке useState?",
    variants: ["функція для зберігання даних", "глобальна змінна", "CSS стиль"],
    correct: 0,
  },
];
function App() {
  const [step, setStep] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [clickedVariant, setClickedVariant] = useState(null);
  const question = questions[step];

  const percentage = Math.round((step / questions.length) * 100);

  if (step === questions.length) {
    return (
      <div className="App">
        <h2>
          Правильних відповідей {correct} із {questions.length}
        </h2>
        <button className="btn-again" onClick={restartGame}>
          Спробувати знову
        </button>
      </div>
    );
  }

  function restartGame() {
    setStep(0);
    setCorrect(0);
    setClickedVariant(null);
  }

  function onClickVariant(index) {
    setClickedVariant(index);
    if (index === question.correct) {
      setCorrect(correct + 1);
    }
    setTimeout(() => {
      setStep(step + 1);
      setClickedVariant(null);
    }, 1000);
  }

  return (
    <div className="App">
      <div className="progress">
        <div
          style={{ width: `${percentage}%` }}
          className="progress__inner"
        ></div>
      </div>
      <h1>{question.title}</h1>
      <ul>
        {question.variants.map((text, index) => {
          let className = "";

          if (index === clickedVariant) {
            if (index === question.correct) {
              className = "correct";
            } else {
              className = "wrong";
            }
          }
          return (
            <li
              key={index}
              onClick={() => {
                onClickVariant(index);
              }}
              className={className}
            >
              {text}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
