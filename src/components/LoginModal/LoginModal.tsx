import Modal from '../../components/modal/modal.tsx';
import { useLoginModal } from '../../hooks/useLoginModal.ts';
import LoginModalContent from "./LoginModalContent.tsx";

const LoginModal = () => {
    const { isOpen, close } = useLoginModal();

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