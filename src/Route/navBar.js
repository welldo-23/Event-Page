import { NavLink, Outlet } from "react-router-dom";
import classes from './events.module.css'


function NavBar() {

    return (
        <div>

            <ul className={classes.navbar}>
                <li>
                    <NavLink to="/"
                        className={({ isActive }) =>
                            isActive ? classes.active : undefined
                        }
                        end
                    >
                        home</NavLink>
                </li>
                <li>
                    <NavLink to="/events"
                        className={({ isActive }) =>
                            isActive ? classes.active : undefined
                        }
                        end
                    >event</NavLink>

                </li>
                <li>
                    <NavLink to="/events/new"
                        className={({ isActive }) =>
                            isActive ? classes.active : undefined
                        }
                        end>new event</NavLink>
                </li>
            </ul>
            <Outlet />
        </div>
    )
}
export default NavBar;