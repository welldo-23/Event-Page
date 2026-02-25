import React, { Fragment } from "react";
import myImage from '../assets/mypicture.jpg'
import classes from './style.module.css';



function Profile() {
    return (
    <Fragment>
        <div className={classes.profile}>
            <div className={classes.description}>
                    <div><img src={myImage} alt="my profile" /></div>
                    <div><h1>BERHE WELDU</h1> </div>
            </div>

            <div className={classes.exprience}>
                <p> IT student, specializing in
                    front-end development using React and modern JavaScript.
                    Skilled in building scalable, responsive user interfaces and
                    implementing efficient state management.
                </p>
            </div>           
        </div>                     
     </Fragment>
    )
}

export default Profile;