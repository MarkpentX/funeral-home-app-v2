// FioOptions.jsx
import { useState } from "preact/hooks";
import classes from './FioOptions.module.css';

const options = [
    { id: 1, title: "ФИО на одного", price: 2500 },
    { id: 2, title: "ФИО семейное", price: 5000 }
];

export default function FioOptions({ updatePrice, onConfigChange, isCollection, collectionText }) {
    const [selected, setSelected] = useState(null);
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        if (added) {
            updatePrice(- (options.find(o => o.id === selected)?.price || 0));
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
        <details className={classes.decorationContainer}>
            <summary>ФИО, годы жизни</summary>
            {isCollection ? (
                <div className={classes.collectionText}>
                    <p>{collectionText}</p>
                </div>
            ) : (
                <div className={classes.decorationList}>
                    {options.map(opt => (
                        <label key={opt.id} className={classes.decorationItem}>
                            <input
                                type="radio"
                                name="fio"
                                checked={selected === opt.id}
                                onChange={() => setSelected(opt.id)}
                                disabled={added}
                            />
                            <span className={classes.decorationTitleText}>{opt.title}</span>
                            <span className={classes.decorationPriceText}>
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
                        {added ? "Очистить" : "Добавить"}
                    </button>
                </div>
            )}
        </details>
    );
}