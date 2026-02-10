import styles from "./profile.module.css"
import classNames from "classnames";
import {useAuthStore} from "../../store/loginData.ts";
import {Link, useNavigate} from "react-router";

const ProfilePage = () => {
    const {user} = useAuthStore()
    const {logout} = useAuthStore()
    const navigate =         useNavigate()

    const handleLogout = () => {
        logout()
        navigate("/")
    }
    return (
        <div className={styles.page}>
            <div>

                {user && <h1 className={classNames("title", styles.title)}>    {`Привет, ${user.name}`}</h1>}

                <div className={styles.buttons}>

                    <button onClick={handleLogout} className={"button-reverse"}>
                        Выйти из аккаунта
                    </button>
                    <Link className={"button"} to={"/contacts"}>Перейти в контакты</Link>
                </div>
            </div>
        </div>
    )
}

export default ProfilePage