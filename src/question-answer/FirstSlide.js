// import React from "react";
import { Link } from "react-router-dom";
import FirstSlideDiaplay from "./firstSlideDisplay";
import classes from './question.module.css';
// import CountContext from "./context";




const questions = [
    {
        n: 1,
        q: "Which planet is known as the Red Planet?",
        a: "Earth",
        ans: "Mars",
        b: "Jupiter"
    },
    {
        n:2,
        q: "Who wrote the play 'Romeo and Juliet'?",
        ans: "William Shakespeare",
        a: "Charles Dickens",
        b: "Mark Twain"
    },
    {
        n:3,
        q: "What is the largest ocean on Earth?",
        a: "Indian Ocean",
        b: "Atlantic Ocean",
        ans: "Pacific Ocean"
    },
    {
        n: 4,
        q: "Which country is home to the Great Wall?",
        a: "India",
        ans: "China",
        b: "Japan"
    },
    {
        n:5,
        q: "What is the chemical symbol for Gold?",
        a: "Ag",
        b: "Gd",
        ans: "Au"
    },
];

const next='Next >'

function FirstSlide() {
    
    
    return (
        <div >
            {questions.map(q => <FirstSlideDiaplay key={q.q}
                q={q.q}
                n={q.n}
                a={q.a}
                b={q.b}
                ans={ q.ans} />
                               
            )}
            <Link to='/secondslide'><button className={classes.next} > {next} </button></Link>
            
        </div>
    )
};


export default FirstSlide;