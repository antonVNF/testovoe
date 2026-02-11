import { Link } from 'react-router';
import { useLoginModal } from '../../hooks/useLoginModal';
import { useAuthStore } from '../../store/authStore';
import logo from '@assets/logo.svg';
import styles from './header.module.css';
import LoginModal from "../LoginModal/LoginModal.tsx";

const Header = () => {
    const { open } = useLoginModal();
    const { isAuthenticated, logout } = useAuthStore();

    return (
        <div className={styles.header}>
            <Link className={styles.logo} to="/">
                <img src={logo} alt="logo" />
            </Link>

            <div className={styles.info}>
                <Link to="/contacts" className={styles.contacts}>
                    Контакты
                </Link>

                {isAuthenticated ? (
                    <button onClick={logout} className={styles.button}>
                        Выйти
                    </button>
                ) : (
                    <button onClick={open} className={styles.button}>
                        Войти
                    </button>
                )}
            </div>

            <LoginModal />
        </div>
    );
};

export default Header;