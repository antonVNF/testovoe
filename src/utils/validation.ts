
import { MIN_PASSWORD_LENGTH, VALIDATION_MESSAGES } from '../constants/validation';
import type { LoginCredentials } from '../types';

export const validateLoginForm = (credentials: LoginCredentials): string | null => {
    if (!credentials.login.trim() || !credentials.password.trim()) {
        return VALIDATION_MESSAGES.EMPTY_FIELDS;
    }

    if (credentials.password.length < MIN_PASSWORD_LENGTH) {
        return VALIDATION_MESSAGES.PASSWORD_TOO_SHORT;
    }

    return null;
};