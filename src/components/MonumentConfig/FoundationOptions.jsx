// FoundationOptions.jsx
import { useState } from "preact/hooks";
import classes from './FoundationOptions.module.css';

const baseOptions = [
    { id: 1, size: "1200x550", price: 10500 },
    { id: 2, size: "1500x600", price: 13500 },
    { id: 3, size: "1600x800", price: 17500 },
    { id: 4, size: "1800x800", price: 18500 }
];

const closedPrice = 7000;

export default function FoundationOptions({ updatePrice, onConfigChange }) {
    const [selectedBase, setSelectedBase] = useState(null);
    const [closed, setClosed] = useState(false);
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        if (added) {
            const baseCost = selectedBase ? baseOptions.find(o => o.id === selectedBase).price : 0;
            const closedCost = closed ? closedPrice : 0;
            updatePrice(-(baseCost + closedCost));
            setSelectedBase(null);
            setClosed(false);
            setAdded(false);
            onConfigChange(null);
        } else if (selectedBase) {
            const baseOption = baseOptions.find(o => o.id === selectedBase);
            const baseCost = baseOption.price;
            const closedCost = closed ? closedPrice : 0;
            updatePrice(baseCost + closedCost);
            setAdded(true);
            onConfigChange({
                size: baseOption.size,
                price: baseCost,
                closed: closed,
                closedPrice: closed ? closedPrice : 0,
                totalCost: baseCost + closedCost
            });
        }
    };

    return (
        <details className={classes.container}>
            <summary>Бетонное основание</summary>
            <div className={classes.list}>
                <div className={classes.baseOptions}>
                    <p className={classes.sectionTitle}>Размер основания (обязательно):</p>
                    {baseOptions.map(opt => (
                        <label key={opt.id} className={classes.item}>
                            <input
                                type="radio"
                                name="base"
                                checked={selectedBase === opt.id}
                                onChange={() => setSelectedBase(opt.id)}
                                disabled={added}
                            />
                            <span className={classes.size}>{opt.size} мм</span>
                            <span className={classes.price}>
                                {opt.price.toLocaleString("ru-RU")} руб.
                            </span>
                        </label>
                    ))}
                </div>

                <div className={classes.closedOption}>
                    <label className={classes.item}>
                        <input
                            type="checkbox"
                            checked={closed}
                            onChange={() => setClosed(prev => !prev)}
                            disabled={added}
                        />
                        <span className={classes.title}>Закрытое основание (доп.)</span>
                        <span className={classes.price}>
                            + {closedPrice.toLocaleString("ru-RU")} руб.
                        </span>
                    </label>
                </div>

                <button
                    type="button"
                    className={classes.addButton}
                    onClick={handleAdd}
                    disabled={!selectedBase && !added}
                >
                    {added ? "Очистить" : "Добавить в заказ"}
                </button>
            </div>
        </details>
    );
}