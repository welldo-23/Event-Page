// import { Fragment } from "react";
import { createBrowserRouter,RouterProvider } from "react-router-dom";
import FirstSlide from "./FirstSlide";
import SecondSlide from "./SecondSlide";
import FinalResult from "./finalResult";
import NavBar from "./navigationBar";



const router = createBrowserRouter([
    {
        path: '/',
        element: <NavBar />,
        children: [
            { index:true, element: <FirstSlide /> },
            { path: '/secondslide', element: <SecondSlide /> },
            {path:'/finalresult', element:<FinalResult/>}
        ]
        
    }
    
])

function App() {
    
    return (
        <RouterProvider router={router}/>
        
    )
}

export default App;