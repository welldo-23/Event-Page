import React from "react";
import { motion } from "motion/react";
import classes from './style.module.css';

function Education() {
    return (
         <div className={classes.background}>
                <div className={classes.education}>
                    <h2>EDUCATION</h2>
                    
                <motion.ul
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{duration:1, ease:'easeOut'}}
                >
                        <li>Mekelle Institute of Technology</li>
                    </motion.ul>
                </div>
                <div className={classes.skills}>
                    <h2>SKILLS</h2>
                    
                <motion.ul
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{duration:1, ease:'easeOut'}}
                >
                        <li>Creativity</li>
                        <li>Management</li>
                        <li>Team work</li>
                        <li>Leader Ship</li>
                        </motion.ul>
                    
                </div>
            </div>
    )
}

export default Education;