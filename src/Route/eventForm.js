import { Form } from "react-router-dom";
import classes from './events.module.css';


function EventForm(props) {

    return (
        <Form method="POST" >
            <div className={classes.event}>
            <div>
                <label htmlFor="title"> title</label>
                <input
                type="text"
                id="title"
                name="title"
                defaultValue={props.title} />
            </div>
            <div>
                <label htmlFor="date">date</label>
                <input
                type="date"
                id="date"
                name="date"
                defaultValue={props.date} />
            </div>
            <div>
                <label htmlFor="description">description</label>
                <textarea
                id="description"
                name="description"
                rows='4'
                cols='30'      
                defaultValue={props.description} />
            </div>
          <button>Save</button>      
        </div>
        
        </Form>
    )
}

export default EventForm;
