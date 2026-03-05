import { Link, redirect, useRouteLoaderData, useSubmit } from "react-router-dom";
import classes from './events.module.css';


function EventDetail() {
    const data = useRouteLoaderData('event-detail')
    const submit = useSubmit()
    function deleteHandler() {
        const proceed = window.confirm('are you sure you want delete this item.')
        if (proceed) {
            submit(null, { method: 'delete' })
        }
    }
    return (
        <div className={classes.event_detail}>
           
            <div>
                <h1>{data.title}</h1>
                <p><strong>Date:</strong>{data.date}</p>
                <p>{data.description}</p>
            </div>
            <div className={classes.btn_detail}>
                <button><Link to='edit'>edit</Link></button>
                <button onClick={deleteHandler}>delete</button>
            </div>


        </div>

    )
}
export async function loader({ params }) {
    const id = params.eventId;
    const response = await fetch(`https://library-managment-system-edde6-default-rtdb.firebaseio.com/library/${id}.json`);
    if (!response.ok) {
        throw new Response(JSON.stringify({ message: "request failed!" }), { status: 500 })
    }
    const data = await response.json();
    // const event = data[id]

    return {
        id: id,
        title: data.title,
        description: data.description,
        date: data.date,
    };
}

export async function action({ params }) {
    const id = params.eventId;

    const response = await fetch(
        `https://library-managment-system-edde6-default-rtdb.firebaseio.com/library/${id}.json`,
        {
            method: 'DELETE',
        }
    );

    if (!response.ok) {
        throw new Response(
            JSON.stringify({ message: "request failed!" }),
            { status: 500 }
        );
    }

    return redirect('/events');
}


export default EventDetail;