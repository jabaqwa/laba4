document.addEventListener("DOMContentLoaded", () => {
    // Регистрируем GSAP плагин ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Параллакс-слои
    document.querySelectorAll('[data-parallax-layers]').forEach((triggerElement) => {
        let tl = gsap.timeline({
            scrollTrigger: {
                trigger: triggerElement,
                start: "top bottom", // Начинаем когда верхний край элемента достигает нижней части экрана
                end: "bottom top", // Заканчиваем когда нижний край элемента достигает верхней части экрана
                scrub: 0.7, // Плавная прокрутка
                markers: false
            }
        });

        // Массив слоев с параметрами движения
        const layers = [
            { layer: "1", yPercent: 45 },
            { layer: "2", yPercent: 35 },
            { layer: "3", yPercent: 25 },
            { layer: "4", yPercent: 15 },
            { layer: "5", yPercent:  5}
        ];

        layers.forEach((layerObj, idx) => {
            tl.to(
                triggerElement.querySelectorAll(`[data-parallax-layer="${layerObj.layer}"]`),
                {
                    yPercent: layerObj.yPercent,
                    ease: "none"
                },
                idx === 0 ? undefined : "<"
            );
        });
    });
});
const lenis = new Lenis();
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => { lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0);
document.getElementById('burger').addEventListener('click', function () {
    document.getElementById('menu').classList.toggle('open');
});