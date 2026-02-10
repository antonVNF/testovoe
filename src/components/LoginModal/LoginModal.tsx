import React, { useState, useEffect } from 'react';
import Modal from '../../components/modal/modal.tsx';
import { useAuthStore } from '../../store/loginData.ts';
import { useLoginModal } from '../../hooks/useLoginModal.ts';
import { useNavigate } from 'react-router';
import styles from './LoginModal.module.css';

const MIN_PASSWORD_LENGTH = 8;
const LoginModalContent = ({ onClose }: { onClose: () => void }) => {
    const { login, isLoading, error, clearError } = useAuthStore();
    const [loginInput, setLoginInput] = useState('');
    const [passwordInput, setPasswordInput] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [validationError, setValidationError] = useState('');

    const navigate = useNavigate();

    const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLoginInput(e.target.value);
        if (error || validationError) {
            clearError();
            setValidationError('');
        }
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPasswordInput(e.target.value);
        if (error || validationError) {
            clearError();
            setValidationError('');
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setValidationError('');

        if (!loginInput.trim() || !passwordInput.trim()) {
            setValidationError('Заполните все поля');
            return;
        }

        if (passwordInput.length < MIN_PASSWORD_LENGTH) {
            setValidationError(`Пароль должен содержать минимум ${MIN_PASSWORD_LENGTH} символов`);
            return;
        }

        const success = await login({
            login: loginInput.trim(),
            password: passwordInput.trim()
        });

        if (success) {
            onClose();
            navigate('/profile');
        }
    };

    return (
        <form onSubmit={handleSubmit} className={styles.loginForm}>
            <div className={styles.formGroup}>
                <label htmlFor="login" className={styles.label}>
                    Логин
                </label>
                <input
                    id="login"
                    type="text"
                    value={loginInput}
                    onChange={handleLoginChange}
                    className={styles.input}
                    placeholder="Введите логин"
                    disabled={isLoading}
                    autoFocus
                />
            </div>

            <div className={styles.formGroup}>
                <div className={styles.passwordWrapper}>
                    <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={passwordInput}
                        onChange={handlePasswordChange}
                        className={styles.input}
                        placeholder="Введите пароль"
                        disabled={isLoading}
                    />
                    {passwordInput && (
                        <button
                            type="button"
                            className={styles.showPasswordBtn}
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                        >
                            {showPassword ? 'Скрыть' : 'Показать'}
                        </button>
                    )}
                </div>
            </div>

            {(error || validationError) && (
                <div className={styles.errorMessage}>
                    {error || validationError}
                </div>
            )}

            <button
                type="submit"
                className={styles.submitButton}
                disabled={isLoading || !loginInput.trim() || !passwordInput.trim()}
            >
                {isLoading ? 'Вход...' : 'Войти'}
            </button>
        </form>
    );
};

const LoginModal = () => {
    const { isOpen, close } = useLoginModal();
    const { clearError } = useAuthStore();

    useEffect(() => {
        if (!isOpen) {
            clearError();
        }
    }, [isOpen, clearError]);

    return (
        <Modal
            isOpen={isOpen}
            onClose={close}
            title="Вход в аккаунт"
            width="400px"
        >
            <LoginModalContent key={isOpen.toString()} onClose={close} />
        </Modal>
    );
};

export default LoginModal;