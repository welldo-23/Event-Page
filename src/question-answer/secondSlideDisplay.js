import React from "react";

import QuestionDisplay from "./questionDisplay";

function SecondSlideDiaplay(props) {
   
    
    
    const question = {
        n: props.n,
        q: props.q,
        a: props.a,
        b: props.b,
        ans:props.ans

    }
   

    return (
        <div  key={props.q}>
            <QuestionDisplay question= {question} />
            
        </div>
    )
};

export default SecondSlideDiaplay;