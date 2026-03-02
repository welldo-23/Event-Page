import React, {useContext,useState } from "react";
import { Link } from "react-router-dom";
import SecondSlideDiaplay from "./secondSlideDisplay";
import classes from './question.module.css';
import CountContext from "./context";



const questions = [
    {
     n:6,
    q: "Who is known as the Father of Computers?",
    ans: "Charles Babbage",
    b: "Alan Turing",
    a: "Bill Gates"
  },
    {
      n:7,
    q: "Which continent is the Sahara Desert located in?",
    ans: "Africa",
    b: "Asia",
    a: "South America"
  },
    {
      n:8,
    q: "What is the smallest prime number?",
    a: "1",
    b: "3",
    ans: "2"
  },
    {
      n:9,
    q: "Which gas do plants absorb from the atmosphere?",
    a: "Oxygen",
    ans: "Carbon Dioxide",
    b: "Nitrogen"
  },
    {
    n:10,
    q: "In which year did World War II end?",
    a: "1939",
    b: "1918",
    ans: "1945"
  }
];

const back='< Back'

function SecondSlide() {

  const ctx = useContext(CountContext);
  const [isClicked, setClicked] = useState(false);

  function submitHandler() {
    setClicked(true);
  };

    return (
        <div >
            {questions.map(q =>
              <SecondSlideDiaplay
                key={q.q}
                q={q.q}
                n={q.n}
                a={q.a}
                b={q.b}
                ans={ q.ans} />    
        )}
        {isClicked && ctx.visited<10 && <h2 style={{textAlign:'center',color:'red'}}>your are requested to finish all questions!</h2>}
        <div className={classes.submit}>
          <div>
            <Link to='/'><button >{back}</button></Link>
          </div>
          <div>
            <Link to={ctx.visited === 10 ? '/finalresult' : '/secondslide'}><button onClick={submitHandler}>submit</button></Link>
          </div>
        </div>
        <h1 style={{marginLeft:"50px", color:'white'}}>{ctx.visited}</h1>
     </div>
    )
};

export default SecondSlide;