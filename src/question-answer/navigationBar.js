import { Outlet } from "react-router-dom";
import { Fragment } from "react";
import classes from './question.module.css';



function NavBar() {
    return (
        <Fragment>
             <div className={classes.navbar}>
                <h1>MEKELLE INSTITUTE OF TECHNOLGY</h1>
             </div>
        <Outlet/>
       </Fragment>
    )
}

export default NavBar;