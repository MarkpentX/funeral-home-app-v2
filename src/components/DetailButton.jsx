import { useState } from 'preact/hooks';
import ModalWindow from './ModalWindow.jsx';
import classes from './DetailButton.module.css';

/**
 * Компонент кнопки "Подробнее".
 * При клике открывает модальное окно ModalWindow.
 */
function DetailButton() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleModal = () => setIsModalOpen(prev => !prev);

    return (
        <>
            <a
                className={classes.detailButton}
                onClick={toggleModal}
                role="button"
                tabIndex={0}
            >
                Подробнее
            </a>

            {isModalOpen && <ModalWindow onClose={toggleModal} />}
        </>
    );
}

export default DetailButton;