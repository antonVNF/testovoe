import {useLoginModalStore} from "../store/loginModalStore.ts";

export const useLoginModal = (): {
    isOpen: boolean;
    open: () => void;
    close: () => void;
} => {
    const isOpen = useLoginModalStore((state) => state.isLoginModalOpen);
    const open = useLoginModalStore((state) => state.openLoginModal);
    const close = useLoginModalStore((state) => state.closeLoginModal);

    return { isOpen, open, close };
};