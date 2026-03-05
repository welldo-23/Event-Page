
import { Link, useLoaderData, useNavigation } from "react-router-dom";
import classes from './events.module.css';
function EventPage() {

    const navigation = useNavigation();
    // const data = useRouteLoaderData('event-page');
    const data = useLoaderData()
    if (navigation.state === 'loading') {
        return <h2 style={{ textAlign: 'center', color: "green" }}>loading...</h2>
    }
    return (
        <div className={classes.event_list}>
            {data.map(event => <div key={event.id}>
                
                    <Link to={`${event.id}`} >
                         {event.title} 
                    </Link>
                

            </div>)}

        </div>
    )
}

export async function loader() {
    try {
        const response = await fetch("https://library-managment-system-edde6-default-rtdb.firebaseio.com/library.json");
        if (!response.ok) {
            throw new Response(JSON.stringify({ message: "request failed!" }), { status: 500 })
        }
        const data = await response.json();

        const loadedMovies = [];
        for (const key in data) {
            loadedMovies.push({
                id: key,
                title: data[key].title,
                description: data[key].description,
                date: new Date(data[key].date).getFullYear(),
            });
        }
        return loadedMovies;
    } catch (error) {
        throw new Response(
            JSON.stringify({ message: "request failed!" }),
            { status: 500 })
    }
}



export default EventPage;