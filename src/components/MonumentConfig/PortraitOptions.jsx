// PortraitOptions.jsx
import { useState } from "preact/hooks";
import classes from './DecorationOptions.module.css'

const options = [
    { id: 1, title: "Портрет на граните", price: 5200 },
    { id: 2, title: "Портрет во весь рост", price: 8000 },
    { id: 3, title: "Портрет семейный на гранит", price: 9000 }
];

export default function PortraitOptions({ updatePrice, onConfigChange, isCollection, collectionText }) {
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
            <summary>Портрет</summary>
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
                                name="portrait"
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