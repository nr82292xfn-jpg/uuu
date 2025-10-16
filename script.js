const weddingDate = new Date("Jan 1, 2026 00:00:00").getTime();

const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("days").innerText = days;

    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById("countdown").innerHTML = "<p>Свадьба уже состоялась!</p>";
    }
};

const countdownInterval = setInterval(updateCountdown, 1000);

// Вызов функции сразу, чтобы избежать задержки в 1 секунду
updateCountdown();

// Обработчик загрузки страницы
window.addEventListener('load', function() {
  const loadingOverlay = document.querySelector('.loading-overlay');
  loadingOverlay.classList.add('hidden');
});