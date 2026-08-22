import React, { useRef, useState, useEffect } from 'react'
import './Quiz.css'
import { data } from '../../assets/data';

const TIME_PER_QUESTION = 15; // seconds

const Quiz = ({ subject, onBack }) => {
  const questions = data[subject];

  let [index, setIndex] = useState(0);
  let [question, setQuestion] = useState(questions[0]);
  let [lock, setLock] = useState(false);
  let [score, setScore] = useState(0);
  let [result, setResult] = useState(false);
  let [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);

  let Option1 = useRef(null);
  let Option2 = useRef(null);
  let Option3 = useRef(null);
  let Option4 = useRef(null);

  let option_array = [Option1, Option2, Option3, Option4];

  useEffect(() => {
    if (lock || result) return;

    if (timeLeft === 0) {
      handleTimeout();
      return;
    }

    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, lock, result]);

  const handleTimeout = () => {
    setLock(true);
    option_array[question.ans - 1].current.classList.add("correct");
  };

  const checkAns = (e, ans) => {
    if (lock === false) {
      if (question.ans === ans) {
        e.target.classList.add("correct");
        setScore((prev) => prev + 1);
      } else {
        e.target.classList.add("wrong");
        option_array[question.ans - 1].current.classList.add("correct");
      }
      setLock(true);
    }
  };

  const next = () => {
    if (lock === true) {
      if (index === questions.length - 1) {
        setResult(true);
        return;
      }
      const nextIndex = index + 1;
      setIndex(nextIndex);
      setQuestion(questions[nextIndex]);
      setLock(false);
      setTimeLeft(TIME_PER_QUESTION);
      option_array.forEach((option) => {
        option.current.classList.remove("wrong");
        option.current.classList.remove("correct");
      });
    }
  };

  const reset = () => {
    setIndex(0);
    setQuestion(questions[0]);
    setScore(0);
    setLock(false);
    setResult(false);
    setTimeLeft(TIME_PER_QUESTION);
  };

  return (
    <div className="container">
      <h1>{subject} Quiz</h1>
      <hr />
      {result ? (
        <div className="result">
          <h2 className="result-title">Quiz Completed!</h2>
          <div className="score-display">
            <span className="score-number">{score}</span>
            <span className="score-divider">/</span>
            <span className="score-total">{questions.length}</span>
          </div>
          <p className="score-label">
            {score / questions.length >= 0.7
              ? "Excellent work!"
              : score / questions.length >= 0.4
              ? "Good effort, keep practicing!"
              : "Keep learning, you'll get there!"}
          </p>
          <div className="result-buttons">
            <button className="btn-secondary" onClick={reset}>Restart Quiz</button>
            <button className="btn-primary" onClick={onBack}>Change Subject</button>
          </div>
        </div>
      ) : (
        <>
          <div className="timer-bar">
            <div
              className="timer-fill"
              style={{ width: `${(timeLeft / TIME_PER_QUESTION) * 100}%` }}
            ></div>
          </div>
          <div className="timer-text">⏱ {timeLeft}s</div>

          <h2>{index + 1}. {question.question}</h2>
          <ul>
            <li ref={Option1} onClick={(e) => checkAns(e, 1)}>{question.option1}</li>
            <li ref={Option2} onClick={(e) => checkAns(e, 2)}>{question.option2}</li>
            <li ref={Option3} onClick={(e) => checkAns(e, 3)}>{question.option3}</li>
            <li ref={Option4} onClick={(e) => checkAns(e, 4)}>{question.option4}</li>
          </ul>
          <button onClick={next}>Next</button>
          <div className="index">{index + 1} of {questions.length} questions</div>
        </>
      )}
    </div>
  )
}

export default Quiz