import { createContext,useState } from "react";


const CountContext = createContext({
    visited:0,
    count: 0,
    answer: [],
    visitedQuestion: [],
    answerHandler: () => { },
    visitedQuestionHandler: ()=>{},
    countHandler: () => { },
    visitedHandler: () => { },
    decreaseCountHAndler: ()=>{}
})


    
    

export function Provider(props) {
    const [count, setCount] = useState(0);
    const [visited, setVisited] = useState(0);
    const [answer, setAnswers] = useState([]);
    const [visitedQuestion,setVisitedQuestion]=useState([])
    
    function answerHandler(answerdata) {
        setAnswers(prev => {
            return [...prev,answerdata]
        })
    }

    function visitedQuestionHandler(question) {
        setVisitedQuestion(prev => {
            return [...prev,question]
        })
    }

    function counterHandler() {
        setCount(prev => prev + 1);
        
    };

    function decreaseCountHAndler(data) {
        setCount(prev => prev - 1)
        setAnswers(answer.filter(item =>item !==data))
    }

    function visitedHandler() {
        setVisited(prev => prev + 1);
    };

    const value = {
        visited:visited,
        count: count,
        answer: answer,
        visitedQuestion: visitedQuestion,
        visitedQuestionHandler: visitedQuestionHandler,
        answerHandler:answerHandler,
        countHandler: counterHandler,
        visitedHandler: visitedHandler,
        decreaseCountHAndler:decreaseCountHAndler
    };

    return (
        <CountContext.Provider value={value}>
            {props.children}
        </CountContext.Provider>
    )
}

export default CountContext;