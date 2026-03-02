import { useContext } from "react";
import CountContext from "./context";
import classes from './question.module.css';




function FinalResult() {

    const ctx = useContext(CountContext);

    return (
        <div className={classes.result}>
            {ctx.count <= 5 && ctx.visited ===10 && <h2>you have got {ctx.count}/10 , keep try again. </h2>}
            {ctx.count > 5 && ctx.visited === 10 && <h2>conguradulation!!! you have got {ctx.count}/10. keep it up. </h2>}
            {ctx.visited<10 &&<h2>you have to finish all the questions.</h2>}
        </div>
    )
}

export default FinalResult;