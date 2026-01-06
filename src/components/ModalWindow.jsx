// ModalWindow.jsx
import classes from './ModalWindow.module.css';
import { useState } from "preact/hooks";

function ModalWindow({ onClose, orderConfig }) {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const payload = {
                name: name,
                phone: phone,
                config: orderConfig // Передаём полную конфигурацию
            };

            const response = await fetch(
                'http://127.0.0.1:8000/api/v1/product/send-request',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload),
                }
            );

            if (response.ok) {
                onClose();
                alert('Заявка успешно подана. Ожидайте ответа нашего менеджера в ближайшее рабочее время.');
            } else {
                console.error('Ошибка при отправке заявки:', response.status);
                alert('Не удалось отправить заявку. Попробуйте еще раз.');
            }
        } catch (error) {
            console.error('Сетевая ошибка:', error);
            alert('Произошла ошибка сети. Проверьте соединение.');
        }
    }

    return (
        <div className={classes.modalOverlay}>
            <section className={classes.modalWindowContainer}>
                {/* Кнопка закрытия X в углу */}
                <button
                    className={classes.closeButton}
                    onClick={onClose}
                    aria-label="Закрыть"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M6 18L18 6M6 6L18 18"
                            stroke="#000000"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>

                {/* Изображение звонка */}
                <img
                    src="/imgs/call.png"
                    alt="Заказать звонок"
                    className={classes.callImage}
                />

                <h2 className={classes.mainTitle}>ОСТАВИТЬ ЗАЯВКУ</h2>

                <p className={classes.subText}>
                    Мы перезвоним Вам в течение 5 минут <br/>
                    в рабочее время для консультации.
                </p>

                <form onSubmit={handleSubmit} className={classes.formContainer}>
                    {/* Поле для Имени */}
                    <input
                        type="text"
                        placeholder="Имя"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className={classes.textInput}
                    />
                    {/* Поле для Телефона */}
                    <input
                        type="tel"
                        placeholder="Телефон"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className={classes.textInput}
                    />
                    <button type="submit" className={classes.submitButton}>
                        Отправить заявку
                    </button>
                </form>

                <p className={classes.privacyText}>
                    Мы не передаём Ваши контактные данные третьим лицам,
                    не рассылаем спам и уважительно относимся к
                    конфиденциальной информации.
                </p>
            </section>
        </div>
    );
}

export default ModalWindow;