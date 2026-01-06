// LampadaOption.jsx
import { useState } from "preact/hooks";
import classes from './LampadaOption.module.css';

const lampadaImg = "https://memory72.ru/wp-content/uploads/2020/12/lampada2.png";
const price = 8500;

export default function LampadaOption({ updatePrice, onConfigChange }) {
    const [added, setAdded] = useState(false);

    const handleToggle = () => {
        if (added) {
            updatePrice(-price);
            setAdded(false);
            onConfigChange(false);
        } else {
            updatePrice(price);
            setAdded(true);
            onConfigChange(true);
        }
    };

    return (
        <details className={classes.container}>
            <summary>Лампада</summary>
            <div className={classes.content}>
                <img src={lampadaImg} alt="Лампада" className={classes.image} />

                <div className={classes.info}>
                    <div className={classes.priceText}>
                        Лампада — <strong>{price.toLocaleString("ru-RU")} ₽</strong>
                    </div>

                    <button
                        type="button"
                        className={classes.addButton}
                        onClick={handleToggle}
                    >
                        {added ? "Убрать из заказа" : "Добавить в заказ"}
                    </button>
                </div>
            </div>
        </details>
    );
}