import React, { useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { quizQuestions } from '../data/quizQuestions';

export default function ChildRightsQuiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = quizQuestions[index];
  const total = quizQuestions.length;

  const chooseOption = (optIndex) => {
    if (selected !== null) return;
    setSelected(optIndex);
    if (optIndex === current.answer) {
      setScore((s) => s + 1);
    }
  };

  const nextQuestion = () => {
    if (index + 1 >= total) {
      const pct = Math.round((score / total) * 100);
      localStorage.setItem('childa_quiz_last', JSON.stringify({ score, total, percent: pct }));
      const prevBest = Number(localStorage.getItem('childa_quiz_best') || 0);
      if (pct > prevBest) localStorage.setItem('childa_quiz_best', String(pct));
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const percent = Math.round((score / total) * 100);

  return (
    <section id="quiz" className="hp-section hp-section-alt">
      <div className="hp-container">
        <div className="hp-section-head">
          <span className="hp-badge">
            <HelpCircle size={14} /> 20-Question Quiz
          </span>
          <h2>Test Your Child Rights Knowledge</h2>
          <p>Answer all 20 multiple-choice questions and see instant explanations.</p>
        </div>

        <div className="card quiz-card">
          {finished ? (
            <div className="quiz-result">
              <div className="quiz-award">
                <Award size={36} />
              </div>
              <h3>Quiz Complete!</h3>
              <p className="quiz-score-big">
                {score} / {total} ({percent}%)
              </p>
              <p style={{ color: 'var(--muted)', maxWidth: 460, margin: '0 auto 1.25rem' }}>
                {percent >= 80
                  ? 'Excellent work! You know your child rights and safety laws very well.'
                  : percent >= 50
                  ? 'Great effort! Review the lessons above to score even higher next time.'
                  : 'Good start! Explore the Child Rights and Laws sections and try again.'}
              </p>
              <button type="button" className="btn btn-primary" onClick={restart}>
                <RotateCcw size={16} />
                <span>Restart Quiz</span>
              </button>
            </div>
          ) : (
            <>
              <div className="quiz-top">
                <span className="badge badge-info">
                  Question {index + 1} of {total}
                </span>
                <span className="badge badge-success">Score: {score}</span>
              </div>

              <div className="lm-bar-track" style={{ marginBottom: '1.1rem' }}>
                <div className="lm-bar-fill" style={{ width: `${((index + 1) / total) * 100}%` }} />
              </div>

              <h3 className="quiz-question">{current.q}</h3>

              <div className="quiz-options">
                {current.options.map((opt, i) => {
                  const isChosen = selected === i;
                  const isCorrect = i === current.answer;
                  let cls = 'quiz-option';
                  if (selected !== null) {
                    if (isCorrect) cls += ' correct';
                    else if (isChosen) cls += ' wrong';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      onClick={() => chooseOption(i)}
                      disabled={selected !== null}
                    >
                      <span>{opt}</span>
                      {selected !== null && isCorrect && <CheckCircle2 size={18} />}
                      {selected !== null && isChosen && !isCorrect && <XCircle size={18} />}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="quiz-explain">
                  <strong>
                    {selected === current.answer ? 'Correct! ' : 'Not quite. '}
                    Correct answer: {current.options[current.answer]}
                  </strong>
                  <p>{current.explanation}</p>
                </div>
              )}

              <div className="quiz-actions">
                <button type="button" className="btn btn-ghost btn-sm" onClick={restart}>
                  <RotateCcw size={14} />
                  <span>Restart</span>
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={nextQuestion}
                  disabled={selected === null}
                >
                  {index + 1 >= total ? 'View Final Score' : 'Next Question'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
