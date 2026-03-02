import React, { useContext} from "react";
import CountContext from "./context";
import classes from './question.module.css';

function QuestionDisplay(props) {
   
    const ctx=useContext(CountContext) 

                
            function valueChangeHandler(event) {
                const value = event.target.value;
                const filtered = ctx.answer.find(item => value === item)
                 const filteredQuestion = ctx.visitedQuestion.find(item => item === props.question.q);
                if (filtered) {
                    return
                } else {
                    if (value === props.question.ans) {
                        ctx.answerHandler(value)
                        
                        ctx.countHandler()
                    }
                }
                if (ctx.answer.includes(props.question.ans) && value !== props.question.ans) {
                    ctx.decreaseCountHAndler(props.question.ans);
                    
                        
                }
                 if(filteredQuestion ){
                return;
                 } else {
                     ctx.visitedQuestionHandler(props.question.q)
            
            ctx.visitedHandler() 
                }
                
    }
    
   
   

    return (
        <div className={classes.slide} key={props.question.q}>
            <h3>{props.question.n },{ props.question.q}</h3>
            <input type="radio" id={props.question.a} value={props.question.a} name={props.question.q} onChange={valueChangeHandler} />
            <label htmlFor={props.question.a}>{props.question.a}</label>
            
            <input type="radio" id={props.question.b} value={props.question.b} name={props.question.q} onChange={valueChangeHandler}/>
            <label htmlFor={props.question.b}>{props.question.b}</label>
            
            <input type="radio" id={props.question.ans} value={props.question.ans} name={props.question.q} onChange={valueChangeHandler} />
            <label htmlFor={props.question.ans}>{props.question.ans}</label>
            
        </div>
    )
};

export default QuestionDisplay;