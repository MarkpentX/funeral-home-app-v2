import classes from './Monuments.module.css';
import { useState, useEffect } from "preact/hooks";
import ModalWindow from "./ModalWindow.jsx";

export default function MonumentsList({ name }) {
    const [products, setProducts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const toggleModal = (product = null) => {
        setSelectedProduct(product);
        setIsModalOpen(prev => !prev);
    };

    // Получение продуктов по переданной категории
    async function handleGetProducts(category) {
        try {
            const response = await fetch(`https://funeral-home-api.onrender.com/api/v1/product/${encodeURIComponent(category)}`);
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Ошибка при получении продуктов:', error);
        }
    }

    // При монтировании или изменении категории — получаем продукты
    useEffect(() => {
        if (name) {
            handleGetProducts(name);
        }
    }, [name]);

    return (
        <>
            <section className={classes.MonumentsPageContainer}>
                <div className={classes.colorDiv}>
                    <div className={classes.categoriesContainer}>
                        <h2>Каталог памятников</h2>
                        <div className={classes.selectedCategoryTitle}>
                            Выбранная категория: <strong>{name}</strong>
                        </div>
                    </div>

                    <div className={classes.productsContainer}>
                        <section className={classes.productsGrid}>
                            {products.length > 0 ? (
                                products.map((product) =>
                                    product.is_config ? (
                                        <article key={product.id} className={classes.productGridItem}>
                                            <img src={product.img} alt={product.title} />
                                            <h4>{product.title}</h4>
                                            <h3>
                                                {product.minimal_price?.toLocaleString("ru-RU") || "0"} ₽
                                            </h3>
                                            <a onClick={() => toggleModal(product)}>Подробнее</a>
                                        </article>
                                    ) : (
                                        <article key={product.id} className={classes.productGridItem}>
                                            <img src={product.img} alt={product.title} />
                                            <h4>{product.title}</h4>
                                            <h3>
                                                от {product.minimal_price?.toLocaleString("ru-RU") || "0"} ₽
                                            </h3>
                                            <a href={`/monuments/${product.id}`}>
                                                Выбрать конфигурацию
                                            </a>
                                        </article>
                                    )
                                )
                            ) : (
                                <div className={classes.noProducts}>
                                    <p>Товары в категории "{name}" не найдены</p>
                                </div>
                            )}
                        </section>
                    </div>
                </div>
                {isModalOpen && (
                    <ModalWindow
                        onClose={() => toggleModal()}
                        orderConfig={selectedProduct ? {
                            productId: selectedProduct.id,
                            productTitle: selectedProduct.title,
                            size: selectedProduct.size,
                            photo: selectedProduct.photo,
                            fio: selectedProduct.fio,
                            totalPrice: selectedProduct.minimal_price,
                            img: selectedProduct.img
                        } : null}
                    />
                )}
            </section>
        </>
    );
}