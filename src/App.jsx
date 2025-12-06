import { useEffect, useReducer } from "react";
import Header from "./Header";
import Mains from "./Mains";
import Loader from "./Loader";
import Error from "./Error";
import Ready from "./Ready";
import Questions from "./Questions";
import NextButton from "./componentns/NextButton";
import Progress from "./componentns/Progress";
import Finish from "./componentns/Finish";
import Timer from "./componentns/Timer";
//'loading','success','error',finish',active,'ready'
const SECS_PER_QUESTION = 420; // 7 minutes = 420 seconds

const initialState = {
  questions: [],
  status: 'loading',
  index: 0,
  answer: null,
  points: 0,
  secondsRemaining: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'datarecived':
      return {
        ...state,
        questions: action.payload,
        status: 'ready'
      }
    case 'active':
      return {
        ...state,
        status: 'active',
        secondsRemaining: SECS_PER_QUESTION
      }
    case 'loading':
      return {
        ...state,
        status: 'loading'
      }
    case 'finish':
      return {
        ...state,
        status: 'finish'
      }
    case 'error':
      return {
        ...state,
        status: 'error'
      }
    case 'newAnswer': {
      const question = state.questions.at(state.index);
      return {
        ...state,
        answer: action.payload,
        points: question.correctOption === action.payload ? state.points + question.points : state.points,
      }
    }
    case 'next':
      return {
        ...state,
        index: state.index + 1, answer: null

      }
    case 'tick':
      return {
        ...state,
        secondsRemaining: state.secondsRemaining === 0 ? state.secondsRemaining : state.secondsRemaining - 1,
        status: state.secondsRemaining === 0 ? 'finish' : state.status
      }
    case 'restart':
      return {
        ...initialState,
        questions: state.questions,
        status: 'ready'
      }
    default:
      throw new Error("Action Unknown")

  }
}


function App() {
  const [{ questions, status, index, answer, points, secondsRemaining }, dispatch] = useReducer(reducer, initialState);


  const n_Of_Questions = questions.length;

  const Max_Points = questions.reduce((prev, curr) => prev + curr.points, 0)



  useEffect(() => {
    fetch('http://localhost:8000/questions')
      .then(res => res.json())
      .then(data => dispatch({ type: 'datarecived', payload: data })).catch(() => dispatch({ type: 'error' }))
  }, [])

  // Timer effect
  useEffect(() => {
    if (status !== 'active' || secondsRemaining === null) return;

    const timer = setInterval(() => {
      dispatch({ type: 'tick' });
    }, 1000);

    return () => clearInterval(timer);
  }, [status, secondsRemaining])

  return (

    <div className="app">
      <Header />


      <Mains>
        {status === 'loading' && <p><Loader /></p>}
        {status === 'error' && <p><Error /></p>}
        {status === 'ready' && <p><Ready n_Of_Questions={n_Of_Questions} dispatch={dispatch} /></p>}
        {status === 'active' && (
          <>
            <Progress
              index={index}
              n_Of_Questions={n_Of_Questions}
              points={points}
              Max_Points={Max_Points}
              answer={answer}
            />
            <Questions
              questions={questions[index]}
              dispatch={dispatch}
              answer={answer}

            />
            <Timer secondsRemaining={secondsRemaining} />
            <NextButton dispatch={dispatch} answer={answer} index={index} n_Of_Questions={n_Of_Questions} />
          </>
        )}
        {status === 'finish' && (
          <>
            <Finish points={points} Max_Points={Max_Points} dispatch={dispatch} />

          </>
        )}
      </Mains>
    </div>

  );
}

export default App;
