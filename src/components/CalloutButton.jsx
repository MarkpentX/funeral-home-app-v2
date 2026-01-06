// src/components/CalloutButton.jsx
import { useState } from 'preact/hooks';
import ModalWindow from './ModalWindow.jsx';
import classes from "./CalloutButton.module.css"

/**
 * Компонент-обертка для кнопки "Заказать звонок", управляющий состоянием ModalWindow.
 */
function CalloutButton() {
    // Состояние для управления видимостью модального окна
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Функция для переключения состояния модального окна
    const toggleModal = () => setIsModalOpen(prev => !prev);

    return (
        <>
            {/* Используем класс из CalloutButton.module.css.
                Внимание: используется синтаксис classes['имя-класса'] для дефисов! */}
            <button className={classes['call-to-action-button']} onClick={toggleModal}>
                ЗАКАЗАТЬ ЗВОНОК
            </button>

            {/* Рендеринг ModalWindow только если isModalOpen === true */}
            {isModalOpen && <ModalWindow onClose={toggleModal} />}
        </>
    );
}

export default CalloutButton;