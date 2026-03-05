
import NewEventForm from "./newEventForm";
import { redirect } from "react-router-dom";



function NewEventPage() {


    return (
        <div>
            <h1 style={{
                textAlign: 'center',
                margin: '30px 0',
                fontSize: 'x-large',
                color:'purple'
            }}>
                Add New Event Here👇
            </h1>
            <NewEventForm />
        </div>
    )
};



export async function action({ request }) {
    const data = await request.formData()
    const event = {
        title: data.get('title'),
        date: data.get('date'),
        description: data.get('description')

    }
    if (event.title === 0 || event.date === 0 || event.description === 0) {
        return;
    }
    try {
        const response = await fetch("https://library-managment-system-edde6-default-rtdb.firebaseio.com/library.json", {
            method: 'POST',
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

export default NewEventPage;