import styles from "./contacts.module.css"
import classNames from "classnames";
const ContactsPage = () => {
    return (
        <div className={styles.page}>

        <h1 className={classNames("title", styles.title)}>Контакты</h1>
        </div>
    )
}

export default ContactsPage