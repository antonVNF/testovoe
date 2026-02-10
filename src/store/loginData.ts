import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import usersData from '../constants/data.json';

interface User {
    login: string;
    name: string;
    email: string;
}

interface UserWithPassword extends User {
    password: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;

    login: (credentials: { login: string; password: string }) => Promise<boolean>;
    logout: () => void;
    clearError: () => void;
}

const typedUsersData = usersData as UserWithPassword[];

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            login: async (credentials) => {
                set({ isLoading: true, error: null });

                await new Promise(resolve => setTimeout(resolve, 500));

                const foundUser = typedUsersData.find(
                    u => u.login === credentials.login && u.password === credentials.password
                );

                if (foundUser) {
                    const { password, ...userWithoutPassword } = foundUser;

                    set({
                        user: userWithoutPassword,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });

                    return true;
                } else {
                    set({
                        user: null,
                        isAuthenticated: false,
                        isLoading: false,
                        error: 'Неверный логин или пароль'
                    });
                    return false;
                }
            },

            logout: () => {
                set({
                    user: null,
                    isAuthenticated: false,
                    error: null,
                });
            },

            clearError: () => {
                set({ error: null });
            },
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);