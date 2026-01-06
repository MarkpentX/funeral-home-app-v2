// VaseOptions.jsx
import { useState } from "preact/hooks";
import classes from './VaseOptions.module.css';

const options = [
    { id: 1, height: "30 см", price: 8000 },
    { id: 2, height: "40 см", price: 10000 },
    { id: 3, height: "50 см", price: 19500 }
];

export default function VaseOptions({ updatePrice, onConfigChange }) {
    const [selected, setSelected] = useState(null);
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        if (added) {
            updatePrice(-options.find(o => o.id === selected).price);
            setSelected(null);
            setAdded(false);
            onConfigChange(null);
        } else {
            const option = options.find(o => o.id === selected);
            updatePrice(option.price);
            setAdded(true);
            onConfigChange(option);
        }
    };

    return (
        <details className={classes.container}>
            <summary>Ваза</summary>
            <div className={classes.content}>
                <img
                    src="https://granital.by/wp-content/uploads/2018/06/20.jpg"
                    alt="Ваза"
                    className={classes.vaseImg}
                />

                <div className={classes.options}>
                    {options.map(opt => (
                        <label key={opt.id} className={classes.item}>
                            <input
                                type="radio"
                                name="vase"
                                checked={selected === opt.id}
                                onChange={() => setSelected(opt.id)}
                                disabled={added}
                            />
                            <span className={classes.height}>Ваза {opt.height}</span>
                            <span className={classes.price}>
                                {opt.price.toLocaleString("ru-RU")} руб.
                            </span>
                        </label>
                    ))}

                    <button
                        type="button"
                        className={classes.addButton}
                        onClick={handleAdd}
                        disabled={!selected && !added}
                    >
                        {added ? "Убрать из заказа" : "Добавить в заказ"}
                    </button>
                </div>
            </div>
        </details>
    );
}