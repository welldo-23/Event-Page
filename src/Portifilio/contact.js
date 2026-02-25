import classes from './style.module.css';



function Contact() {
    return (
        <div className={classes.contactinfo}>
                <h1> contact me</h1>
                <div className={classes.contact}>
                    <div>
                        <p>email: berheweldu6@gmail.com</p>
                    </div>
                    <div>                       
                        <p>tel(Whatsup):+251977490039</p>
                    </div>
                </div>
            </div>
    )
}

export default Contact;