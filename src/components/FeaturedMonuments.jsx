// FeaturedMonuments.jsx
import { useState, useEffect } from "preact/hooks";
import classes from './Monuments.module.css';

export default function FeaturedMonuments() {
    const [monuments, setMonuments] = useState([]);
    const [loading, setLoading] = useState(true);

    // ID памятников для отображения
    const monumentIds = [66, 42, 143, 239, 41, 276, 250, 275];

    useEffect(() => {
        async function fetchMonuments() {
            try {
                const promises = monumentIds.map(id =>
                    fetch(`https://funeral-home-api.onrender.com/api/v1/product/details/${id}`)
                        .then(res => res.json())
                );

                const data = await Promise.all(promises);
                setMonuments(data);
            } catch (error) {
                console.error('Ошибка при загрузке памятников:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchMonuments();
    }, []);

    if (loading) {
        return (
            <section className={classes.MonumentsPageContainer}>
                <div className={classes.colorDiv}>
                    <div className={classes.categoriesContainer}>
                        <h2>Памятники на могилу: цены и фото</h2>
                    </div>
                    <div className={classes.productsContainer}>
                        <p style="text-align: center; color: #666;">Загрузка...</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className={classes.MonumentsPageContainer}>
            <div className={classes.colorDiv}>
                <div className={classes.categoriesContainer}>
                    <h2>Памятники на могилу: цены и фото</h2>
                </div>

                <div className={classes.productsContainer}>
                    <section className={classes.productsGrid}>
                        {monuments.map((monument) => (
                            <article key={monument.id} className={classes.productGridItem}>
                                <img src={monument.img} alt={monument.title} />
                                <h4>{monument.title}</h4>
                                <h3>
                                    от {monument.minimal_price?.toLocaleString("ru-RU") ||
                                    monument.sizes?.[0]?.price?.toLocaleString("ru-RU") ||
                                    "0"} ₽
                                </h3>
                                <a href={`/monuments/${monument.id}`}>
                                    Выбрать конфигурацию
                                </a>
                            </article>
                        ))}
                    </section>
                </div>
            </div>
        </section>
    );
}