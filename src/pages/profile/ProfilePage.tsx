import { Link, useNavigate } from 'react-router';
import classNames from 'classnames';
import { useAuthStore } from '../../store/authStore';
import styles from './profile.module.css';

const ProfilePage = () => {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user) {
        return null;
    }

    return (
        <div className={styles.page}>
            <div>
                <h1 className={classNames('title', styles.title)}>
                    {`Привет, ${user.name}!`}
                </h1>

                <div className={styles.buttons}>
                    <button onClick={handleLogout} className="button-reverse">
                        Выйти из аккаунта
                    </button>
                    <Link className="button" to="/contacts">
                        Перейти в контакты
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;