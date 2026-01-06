import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [scoreData, setScoreData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/questions")
      .then(res => {
        setQuestions(res.data);
        setAnswers(new Array(res.data.length).fill(null));
      });
  }, []);

  const chooseOption = (qIndex, optionIndex) => {
    const newAns = [...answers];
    newAns[qIndex] = optionIndex;
    setAnswers(newAns);
  };

  const submitQuiz = async () => {
    const res = await axios.post("http://localhost:5000/submit", {
      answers
    });
    setScoreData(res.data);
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>MERN Quiz App</h2>

      {!scoreData && questions.map((q, qi) => (
        <div key={qi}>
          <h4>{qi + 1}. {q.question}</h4>

          {q.options.map((op, oi) => (
            <label key={oi} style={{ display: "block" }}>
              <input
                type="radio"
                name={`q${qi}`}
                onChange={() => chooseOption(qi, oi)}
                checked={answers[qi] === oi}
              />
              {op}
            </label>
          ))}
        </div>
      ))}

      {!scoreData && (
        <button onClick={submitQuiz}>
          Submit Quiz
        </button>
      )}

      {scoreData && (
        <h3>
          Score: {scoreData.score} / {scoreData.total}
        </h3>
      )}

    </div>
  );
}

export default App;
