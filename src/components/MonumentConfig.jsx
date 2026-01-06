// MonumentConfig.jsx
import { useEffect, useState } from "preact/hooks";
import classes from './MonumentConfig.module.css';
import DecorationOptions from "./MonumentConfig/DecorationOptions.jsx";
import PortraitOptions from "./MonumentConfig/PortraitOptions.jsx";
import FioOptions from "./MonumentConfig/FioOptions.jsx";
import EpitaphOption from "./MonumentConfig/EpitaphOption.jsx";
import FoundationOptions from "./MonumentConfig/FoundationOptions.jsx";
import VaseOptions from "./MonumentConfig/VaseOptions.jsx";
import TableBenchOptions from "./MonumentConfig/TableBenchOptions.jsx";
import LampadaOption from "./MonumentConfig/LampadaOption.jsx";
import ModalWindow from "./ModalWindow.jsx";

function MonumentConfig({ id }) {
    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState(null);
    const [totalPrice, setTotalPrice] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Состояние для конфигурации
    const [config, setConfig] = useState({
        decoration: null,
        portrait: null,
        fio: null,
        epitaph: null,
        foundation: null,
        vase: null,
        tableBench: null,
        lampada: false
    });

    const toggleModal = () => setIsModalOpen(prev => !prev);
    const updatePrice = (delta) => setTotalPrice(prev => prev + delta);

    // Функция для обновления конфигурации
    const updateConfig = (key, value) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    useEffect(() => {
        async function getProductById() {
            const response = await fetch(
                `https://funeral-home-api.onrender.com/api/v1/product/details/${id}`
            );
            const data = await response.json();
            setProduct(data);
            if (data.sizes?.length > 0) {
                setSelectedSize(data.sizes[0]);
                setTotalPrice(data.sizes[0].price);
            }
        }
        getProductById();
    }, [id]);

    const handleSizeChange = (e) => {
        const size = product.sizes.find(s => s.id === Number(e.target.value));
        const baseDiff = size.price - selectedSize.price;
        setSelectedSize(size);
        setTotalPrice(prev => prev + baseDiff);
    };

    if (!product) return <section>Loading...</section>;

    const isCollection = product.is_collection;

    // Формируем полную конфигурацию заказа
    const orderConfig = {
        productId: id,
        productTitle: product.title,
        size: selectedSize?.size,
        basePrice: selectedSize?.price,
        totalPrice: totalPrice,
        ...config
    };

    return (
        <section className={classes.ProductContainer}>
            <h4 className={classes.productTitle}>{product.title}</h4>
            <img className={classes.productIcon} src={product.img} alt="product-icon" />

            <div className={classes.secondColum}>
                <details className={classes.sizeContainer}>
                    <summary>Стела</summary>
                    {isCollection ? (
                        <div className={classes.collectionTextBlock}>
                            <p>{product.size}</p>
                        </div>
                    ) : (
                        <div className={classes.sizeDiv}>
                            <img
                                className={classes.smallProductIcon}
                                src={product.img}
                                alt=""
                            />
                            <p className={classes.sizePrice}>
                                Стела: <b>{totalPrice?.toLocaleString("ru-RU")} руб.</b>
                            </p>
                            <p className={classes.sizeText}>
                                Размер: {selectedSize?.size} мм.
                            </p>
                            <select
                                className={classes.sizeSelector}
                                value={selectedSize?.id}
                                onChange={handleSizeChange}
                            >
                                {product.sizes.map(size => (
                                    <option key={size.id} value={size.id}>
                                        {size.size}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}
                </details>

                {!isCollection && (
                    <>
                        <DecorationOptions
                            updatePrice={updatePrice}
                            onConfigChange={(val) => updateConfig('decoration', val)}
                        />
                    </>
                )}

                <PortraitOptions
                    updatePrice={updatePrice}
                    onConfigChange={(val) => updateConfig('portrait', val)}
                    isCollection={isCollection}
                    collectionText={product.photo}
                />

                <FioOptions
                    updatePrice={updatePrice}
                    onConfigChange={(val) => updateConfig('fio', val)}
                    isCollection={isCollection}
                    collectionText={product.fio}
                />

                {!isCollection && (
                    <>
                        <EpitaphOption
                            updatePrice={updatePrice}
                            onConfigChange={(val) => updateConfig('epitaph', val)}
                        />
                        <FoundationOptions
                            updatePrice={updatePrice}
                            onConfigChange={(val) => updateConfig('foundation', val)}
                        />
                        <VaseOptions
                            updatePrice={updatePrice}
                            onConfigChange={(val) => updateConfig('vase', val)}
                        />
                        <TableBenchOptions
                            updatePrice={updatePrice}
                            onConfigChange={(val) => updateConfig('tableBench', val)}
                        />
                        <LampadaOption
                            updatePrice={updatePrice}
                            onConfigChange={(val) => updateConfig('lampada', val)}
                        />
                    </>
                )}

                <div className={classes.totalBlock}>
                    <div className={classes.totalPrice}>
                        Итого: <strong>{totalPrice?.toLocaleString("ru-RU")} ₽</strong>
                    </div>
                    <button className={classes.orderButton} onClick={toggleModal}>
                        Оформить заказ
                    </button>
                </div>
                {isModalOpen && (
                    <ModalWindow
                        onClose={toggleModal}
                        orderConfig={orderConfig}
                    />
                )}
            </div>
        </section>
    );
}

export default MonumentConfig;