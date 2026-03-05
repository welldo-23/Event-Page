import { useRouteError } from "react-router-dom";
import NavBar from "./navBar";


function ErrorPage() {
    const error = useRouteError();
    let title = "something went wrong";
    if (error.status === 500) {
        title = JSON.parse(error.data).message
    }
    if (error.status === 404) {
        title = "resourse couldn't found!"
    }


    return (
        <div>
            <NavBar />
            <h1>an error has been occured!</h1>
            <h3>{title}</h3>

        </div>
    )
}
export default ErrorPage;