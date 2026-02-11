import { create } from 'zustand';
import type {ModalState} from "../types";

export const useModalStore = create<ModalState>((set) => ({
    isLoginModalOpen: false,
    openLoginModal: () => set({ isLoginModalOpen: true }),
    closeLoginModal: () => set({ isLoginModalOpen: false }),
}));