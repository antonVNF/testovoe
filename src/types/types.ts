import React from "react";

export interface Types {
    login: string;
    name: string;
    email: string;
}

export interface UserWithPassword extends Types {
    password: string;
}

export interface LoginCredentials {
    login: string;
    password: string;
}


export interface AuthState {
    user: Types | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;

    login: (credentials: { login: string; password: string }) => Promise<boolean>;
    logout: () => void;
    clearError: () => void;
}

    export interface ModalState {
    isLoginModalOpen: boolean;
    openLoginModal: () => void;
    closeLoginModal: () => void;
}

export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    width?: string;
    closeOnOverlayClick?: boolean;
}