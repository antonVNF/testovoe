import {useModalStore} from "../store/modalStore.ts";

export const useLoginModal = (): {
    isOpen: boolean;
    open: () => void;
    close: () => void;
} => {
    const isOpen = useModalStore((state) => state.isLoginModalOpen);
    const open = useModalStore((state) => state.openLoginModal);
    const close = useModalStore((state) => state.closeLoginModal);

    return { isOpen, open, close };
};