export const MIN_PASSWORD_LENGTH = 8;

export const VALIDATION_MESSAGES = {
    EMPTY_FIELDS: 'Заполните все поля',
    PASSWORD_TOO_SHORT: `Пароль должен содержать минимум ${MIN_PASSWORD_LENGTH} символов`,
    INVALID_CREDENTIALS: 'Неверный логин или пароль',
} as const;