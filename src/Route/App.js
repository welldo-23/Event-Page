import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./homepage";
import NavBar from "./navBar";
import NewEventPage, { action as newEventAction } from "./newEventPage";
import EventDetail, { loader as eventDetailLoader, action as eventDetailAction } from "./eventDetail";
import EditEventPage, { action as editEventAction } from "./editEventPage";
import EventPage, { loader as dataEventLoader } from "./eventPage";
import ErrorPage from "./errorPage";

const router = createBrowserRouter([
    {
        path: '/', element: <NavBar />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <HomePage /> },
            {
                path: 'events', element: <EventPage />,
                loader: dataEventLoader,
            },
            {
                path: 'events/:eventId',
                id: 'event-detail',
                loader: eventDetailLoader,
                action: eventDetailAction,
                children: [
                    { path: '', element: <EventDetail />, },
                    {
                        path: 'edit', element: <EditEventPage />,
                        action: editEventAction
                    },

                ]
            },


            {
                path: 'events/new', element: <NewEventPage />,
                action: newEventAction
            },

        ]
    }


])




function App() {
    return (
        <RouterProvider router={router} />

    )
}
export default App;