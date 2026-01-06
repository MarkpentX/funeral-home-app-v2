import { useState } from "preact/hooks";
import ModalWindow from "./ModalWindow.jsx";
import classes from './CardWithModal.module.css'; // или используйте CSS-модули

function CardWithModal({ title, picture }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <>
            <article className={classes.card} onClick={openModal}>
                <h4>{title}</h4>
                <a href="#" onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    openModal();
                }}>
                    Подробнее
                </a>
                <img src={picture} alt="service-picture" />
            </article>
            {isModalOpen && <ModalWindow onClose={closeModal} />}
        </>
    );
}

export default CardWithModal;