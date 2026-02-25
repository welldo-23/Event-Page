import React, { Fragment } from "react";
import NavBar from "./navigation";
import Profile from "./propfile";
import Education from "./education";
import Contact from "./contact";




function App() {
    return (
        <Fragment>
            <NavBar />
            <Profile />
            <Education />
            <Contact/> 
        </Fragment>
    )
}

export default App;