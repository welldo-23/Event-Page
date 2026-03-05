import { Form, useNavigation } from 'react-router-dom';
import classes from './events.module.css';


function NewEventForm() {
    const navigation = useNavigation()
    const isSubmiting = navigation.state === 'submitting'
    if (isSubmiting) {
        return <h2 style={{ textAlign: 'center', color: 'green' }}>submitting...</h2>
    }
    return (
        <Form method='post'>
        <div className={classes.event}>
            <div>
            <label htmlFor='title'>Title</label>
            <input
                type='text'
                name='title'
                id='title'
                required />
            </div>
            <div>
            <label htmlFor='date'>Date</label>
            <input
                type='date'
                name='date'
                id='date'
                required />
            </div>
            <div>
            <label htmlFor='description'>Description</label>
            <textarea
                id="description"
                name="description"
                rows='4'
                cols='30'
            />
            </div>
            <button disabled={isSubmiting}>submit</button>
        </div>
        </Form>
    )
}

export default NewEventForm;