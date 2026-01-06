import { useState, useEffect } from 'preact/hooks';
import classes from './WorksGallery.module.css';

function WorksGallery() {
    const [categories, setCategories] = useState([]);
    const [images, setImages] = useState([]);
    const [activeCategory, setActiveCategory] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        if (activeCategory) {
            fetchImagesByCategory(activeCategory);
        }
    }, [activeCategory]);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await fetch('https://funeral-home-api.onrender.com/api/v1/gallary/');
            const data = await response.json();
            const validCategories = data.filter(cat => cat && cat.trim() !== '');
            setCategories(validCategories);
            if (validCategories.length > 0) setActiveCategory(validCategories[0]);
        } catch (error) {
            console.error('Ошибка:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchImagesByCategory = async (categoryName) => {
        try {
            setLoading(true);
            setImages([]);
            const response = await fetch(`https://funeral-home-api.onrender.com/api/v1/gallary/${categoryName}`);
            const data = await response.json();
            let allImages = Array.isArray(data) ? data.flatMap(g => g.images || []) : (data.images || []);
            setImages(allImages);
        } catch (error) {
            console.error('Ошибка:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={classes.colorContainer}>
            <section className={classes.galleryContainer}>
                <h1>работы от “Реквием в граните"</h1>

                <ul className={classes.categoryContainer}>
                    {categories.map((cat, i) => (
                        <li
                            key={i}
                            className={`${classes.categoryItem} ${activeCategory === cat ? classes.selectedCategory : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </li>
                    ))}
                </ul>

                {loading && <div className={classes.loading}>Загрузка...</div>}

                <div className={classes.imagesList}>
                    {images.map((img) => (
                        <div key={img.id} className={classes.imageCard}>
                            <div className={classes.imageSide}>
                                <img src={img.url} alt="Работа" className={classes.galleryImage} />
                            </div>
                            <div className={classes.textSide}>
                                <h3 className={classes.imageTitle}>
                                    {img.title || 'Памятник с портретом на стекле участнику СВО'}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default WorksGallery;