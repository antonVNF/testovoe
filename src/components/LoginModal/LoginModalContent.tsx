import {useAuthStore} from "../../store/authStore.ts";
import React, {useState} from "react";
import {useNavigate} from "react-router";
import styles from "./LoginModal.module.css";
import {validateLoginForm} from "../../utils/validation.ts";

const LoginModalContent = ({ onClose }: { onClose: () => void }) => {
    const navigate = useNavigate();
    const { login, isLoading, error, clearError } = useAuthStore();

    const [loginInput, setLoginInput] = useState('');
    const [passwordInput, setPasswordInput] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [validationError, setValidationError] = useState('');

    const handleInputChange = (setter: typeof setLoginInput) => (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setter(e.target.value);
        if (error || validationError) {
            clearError();
            setValidationError('');
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setValidationError('');

        const credentials = {
            login: loginInput.trim(),
            password: passwordInput.trim()
        };

        // Валидация
        const validationResult = validateLoginForm(credentials);
        if (validationResult) {
            setValidationError(validationResult);
            return;
        }

        // Вход
        const success = await login(credentials);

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
                    onChange={handleInputChange(setLoginInput)}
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
                        onChange={handleInputChange(setPasswordInput)}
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

export default LoginModalContent