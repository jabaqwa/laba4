let currentSlide = 0;

const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

const slider = document.getElementById('slider');

// Функция для обновления позиции слайдера
function updateSliderPosition() {
    const offset = -currentSlide * 100; // Каждое изображение занимает 100% ширины контейнера
    slider.style.transform = `translateX(${offset}%)`;
}

// Функция для переключения на следующий слайд
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSliderPosition();
}

// Функция для переключения на предыдущий слайд
function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSliderPosition();
}

// Слушатели событий для кнопок
document.getElementById('nextBtn').addEventListener('click', nextSlide);
document.getElementById('prevBtn').addEventListener('click', prevSlide);

// Инициализация слайдера
updateSliderPosition();
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}
// Lenis для плавной прокрутки
