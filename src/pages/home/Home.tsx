import styles from "./home.module.css"
import classNames from "classnames";
import {HOME_DATA} from "../../constants/home-data.ts";
import {Link} from "react-router";
import {useLoginModal} from "../../hooks/useLoginModal.ts";
import {useAuthStore} from "../../store/authStore.ts";

const HomePage = () => {
    const {open} = useLoginModal()
    const {isAuthenticated} = useAuthStore()
    return (<div>
        <div className={styles.title__wrapper}>

            <h1 className={classNames( styles.title, "title")}>
                Место для получения медицинской помощи
            </h1>
            <div className={styles.buttonContainer}>
                {isAuthenticated ? <Link className={"button"} to={"/profile"}>Перейти в профиль</Link> :<button onClick={open} className={"button-reverse"}>Войти</button>}
                <Link className={classNames("button", styles.button)} to={"/contacts"}>Контакты</Link>
            </div>
        </div>
        <div className={styles.blocks}>
            {
                HOME_DATA.map((item) => {
                    return (

                        <div key={item.id} className={styles.block}>
                            <div className={styles.img__circle}>

                            <img src={item.image} alt="block img"/>
                            </div>
                            <h5 className={styles.block__title}>{item.title}</h5>
                            <p className={styles.text}>{item.description}</p>
                        </div>
                    )
                })
            }
        </div>
    </div>);
}

export default HomePage;