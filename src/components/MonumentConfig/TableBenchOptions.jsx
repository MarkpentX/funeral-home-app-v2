// TableBenchOptions.jsx
import { useState } from "preact/hooks";
import classes from './TableBenchOptions.module.css';

const imgUrl = "https://memory72.ru/wp-content/uploads/2020/12/matall-table.png";

const options = [
    { id: 1, title: "Металлические", price: 7800 },
    { id: 2, title: "Террасная доска", price: 8200 },
    { id: 3, title: "Гранитные классика", price: 52000 },
    { id: 4, title: "Гранитные фигурные", price: 63000 }
];

export default function TableBenchOptions({ updatePrice, onConfigChange }) {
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
            <summary>Столик и скамейка</summary>
            <div className={classes.content}>
                <img src={imgUrl} alt="Столик и скамейка" className={classes.image} />

                <div className={classes.options}>
                    {options.map(opt => (
                        <label key={opt.id} className={classes.item}>
                            <input
                                type="radio"
                                name="tablebench"
                                checked={selected === opt.id}
                                onChange={() => setSelected(opt.id)}
                                disabled={added}
                            />
                            <span className={classes.title}>{opt.title}</span>
                            <span className={classes.price}>
                                {opt.price.toLocaleString("ru-RU")} ₽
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