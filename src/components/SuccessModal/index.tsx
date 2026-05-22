import { Actions, Button, Message, Modal, Overlay, Title } from "./styles";

type SuccessModalProps = {
  isOpen: boolean;
  title?: string;
  message?: string;
  onClose: () => void;
};

export const SuccessModal = ({
  isOpen,
  title = "Cadastro concluido",
  message = "Os dados foram gravados com sucesso.",
  onClose
}: SuccessModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <Overlay role="dialog" aria-modal="true">
      <Modal>
        <Title>{title}</Title>
        <Message>{message}</Message>
        <Actions>
          <Button type="button" onClick={onClose}>
            Fechar
          </Button>
        </Actions>
      </Modal>
    </Overlay>
  );
};