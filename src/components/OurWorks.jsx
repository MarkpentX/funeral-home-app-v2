// src/components/OurWorks.jsx
import { useState, useEffect } from "preact/hooks";
import classes from "./OurWorks.module.css";

const images = [
    "https://static.tildacdn.com/tild6237-3739-4938-b065-633862383436/photo_2023-10-28_17-.jpg",
    "https://static.tildacdn.com/tild3961-3961-4461-b639-303531376236/__6.jpg",
    "https://static.tildacdn.com/tild6262-3533-4534-b230-616565353631/_7.jpg",
    "https://static.tildacdn.com/tild6537-6365-4434-a636-623733306338/586d5a6e-4da1-4c23-b.jpg",
    "https://static.tildacdn.com/tild3033-3038-4166-b461-376530323363/photo_2022-04-28_16-.jpg",
    "https://memory72.ru/wp-content/webp-express/webp-images/uploads/2020/12/149.jpg.webp",
    "https://memory72.ru/wp-content/webp-express/webp-images/uploads/2020/12/33.jpg.webp",
    "https://memory72.ru/wp-content/webp-express/webp-images/uploads/2020/12/82.jpeg.webp",
    "https://memory72.ru/wp-content/uploads/2020/12/87.jpeg",
];

export default function OurWorks() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [slidesToShow, setSlidesToShow] = useState(1); // начальное значение — для мобильных

    useEffect(() => {
        // Эта функция выполняется только в браузере
        const updateSlidesToShow = () => {
            if (window.innerWidth >= 1024) {
                setSlidesToShow(4);
            } else if (window.innerWidth >= 768) {
                setSlidesToShow(3);
            } else {
                setSlidesToShow(1);
            }
        };

        updateSlidesToShow(); // сразу при монтировании

        window.addEventListener("resize", updateSlidesToShow);
        return () => window.removeEventListener("resize", updateSlidesToShow);
    }, []);

    const maxIndex = Math.max(0, images.length - slidesToShow);

    // Автопрокрутка
    useEffect(() => {
        if (images.length <= slidesToShow) return; // не крутим, если всё видно

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
        }, 5000);

        return () => clearInterval(interval);
    }, [maxIndex, slidesToShow]);

    const goToPrev = () => {
        setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    return (
        <section className={classes.OurWorksSection}>
            <div className={classes.container}>
                <h2 className={classes.title}>Наши работы</h2>

                <div className={classes.sliderContainer}>
                    <div
                        className={classes.sliderTrack}
                        style={{
                            transform: `translateX(-${currentIndex * (100 / slidesToShow)}%)`,
                        }}
                    >
                        {images.map((src, index) => (
                            <div key={index} className={classes.slide}>
                                <img
                                    src={src}
                                    alt={`Наша работа ${index + 1}`}
                                    loading="lazy"
                                    className={classes.slideImage}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Стрелки и точки только если нужно листать */}
                    {images.length > slidesToShow && (
                        <>
                            <button className={`${classes.arrow} ${classes.prev}`} onClick={goToPrev}>
                                ❮
                            </button>
                            <button className={`${classes.arrow} ${classes.next}`} onClick={goToNext}>
                                ❯
                            </button>

                            <div className={classes.dots}>
                                {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                                    <span
                                        key={i}
                                        className={`${classes.dot} ${i === currentIndex ? classes.active : ""}`}
                                        onClick={() => goToSlide(i)}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}