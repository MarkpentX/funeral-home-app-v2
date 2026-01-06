// EpitaphOption.jsx
import { useState } from "preact/hooks";
import classes from './EpitaphOption.module.css'

const pricePerChar = 50;

export default function EpitaphOption({ updatePrice, onConfigChange }) {
    const [text, setText] = useState("");
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        if (added) {
            updatePrice(-text.length * pricePerChar);
            setText("");
            setAdded(false);
            onConfigChange(null);
        } else if (text.trim()) {
            updatePrice(text.length * pricePerChar);
            setAdded(true);
            onConfigChange({
                text: text,
                symbolCount: text.length,
                totalCost: text.length * pricePerChar
            });
        }
    };

    return (
        <details className={classes.decorationContainer}>
            <summary>Эпитафия / текст</summary>
            <div className={classes.decorationList}>
                <div style={{padding: "12px 0"}}>
                    <p className={classes.symbolPrice}>
                        Эпитафия / текст — <b>50 руб./символ</b>
                    </p>
                    <textarea
                        rows="4"
                        placeholder="Введите текст эпитафии..."
                        value={text}
                        onInput={(e) => setText(e.target.value)}
                        className={classes.textarea}
                        style={{width: "100%", padding: "8px", fontSize: "14px"}}
                        readOnly={added}
                    />
                    <p className={classes.textPrice}>
                        Символов: {text.length} × 50 руб. = <b>{(text.length * 50).toLocaleString("ru-RU")} руб.</b>
                    </p>
                </div>
                <button
                    type="button"
                    className={classes.addButton}
                    onClick={handleAdd}
                    disabled={!text.trim() && !added}
                >
                    {added ? "Очистить" : "Добавить"}
                </button>
            </div>
        </details>
    );
}