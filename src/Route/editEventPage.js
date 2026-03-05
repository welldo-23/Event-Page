import { useRouteLoaderData, redirect, useNavigation } from "react-router-dom";
import EventForm from "./eventForm";
import classes from './events.module.css'

function EditEventPage() {
    const navigation = useNavigation();
    const data = useRouteLoaderData('event-detail');
    if (navigation.state === 'submitting') {
        return <h3 style={{ textAlign: "center", color: "green" }}>submitting...</h3>
    }
    return (
        <>
            <h1 className={classes.edit_page}> Edited The Page Here.</h1>
            <EventForm
                title={data.title}
                date={data.date}
                description={data.description}
            />
        </>
    )
}

export async function action({ request, params }) {
    const data = await request.formData()
    const id = params.eventId;
    const event = {
        title: data.get('title'),
        date: data.get('date'),
        description: data.get('description')
    }
    try {
        const response = await fetch(`https://library-managment-system-edde6-default-rtdb.firebaseio.com/library/${id}.json`, {
            method: 'PATCH',
            body: JSON.stringify(event),
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) {
            throw new Response(JSON.stringify({ message: 'request failed' }), { status: response.status })
        };
    } catch {
        throw new Response(
            JSON.stringify({ message: 'request failed, please try again' }),
            { status: 500 })
    }
    return redirect('/events')


}

export default EditEventPage;