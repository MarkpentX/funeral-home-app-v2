// DecorationOptions.jsx
import { useState } from "preact/hooks";
import classes from './DecorationOptions.module.css'

const options = [
    { id: 1, title: "Цветы, свечи", price: 900 },
    { id: 2, title: "Кресты", price: 900 },
    { id: 3, title: "Другие изображения", price: 0, note: "Будут предложены менеджером" }
];

export default function DecorationOptions({ updatePrice, onConfigChange }) {
    const [selected, setSelected] = useState([]);
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        if (added) {
            const cost = selected.reduce((s, id) => s + (options.find(o => o.id === id)?.price || 0), 0);
            updatePrice(-cost);
            setSelected([]);
            setAdded(false);
            onConfigChange(null);
        } else {
            const cost = selected.reduce((s, id) => s + (options.find(o => o.id === id)?.price || 0), 0);
            updatePrice(cost);
            setAdded(true);

            // Отправляем конфигурацию
            const selectedOptions = selected.map(id => options.find(o => o.id === id));
            onConfigChange({
                items: selectedOptions,
                totalCost: cost
            });
        }
    };

    return (
        <details className={classes.decorationContainer}>
            <summary>Выберите тип оформления:</summary>
            <div className={classes.decorationList}>
                {options.map(opt => (
                    <label key={opt.id} className={classes.decorationItem}>
                        <input
                            type="checkbox"
                            checked={selected.includes(opt.id)}
                            onChange={() => setSelected(prev =>
                                prev.includes(opt.id)
                                    ? prev.filter(i => i !== opt.id)
                                    : [...prev, opt.id]
                            )}
                            disabled={added}
                        />
                        <span className={classes.decorationTitleText}>{opt.title}</span>
                        <span className={classes.decorationPriceText}>
                            {opt.price > 0 ? `${opt.price} руб.` : opt.note}
                        </span>
                    </label>
                ))}
                <button
                    type="button"
                    className={classes.addButton}
                    onClick={handleAdd}
                    disabled={selected.length === 0 && !added}
                >
                    {added ? "Очистить" : "Добавить"}
                </button>
            </div>
        </details>
    );
}