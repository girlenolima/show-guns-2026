document.addEventListener("DOMContentLoaded", () => {
    const signTeresina = document.getElementById('sign-teresina');
    const signFortaleza = document.getElementById('sign-fortaleza');
    const busText = document.querySelector('.destination-text');

    function startJourneyLoop() {
        // Reseta
        signTeresina.style.animation = 'none';
        signFortaleza.style.animation = 'none';
        void signTeresina.offsetWidth; // Força reflow

        // Toca placa Teresina
        signTeresina.style.animation = 'passSign 3s linear forwards';

        // Aguarda e toca placa Fortaleza
        setTimeout(() => {
            signFortaleza.style.animation = 'passSign 3s linear forwards';
            busText.innerText = "CHEGANDO: FORTALEZA !!!";
            busText.style.color = "#00ff00";
        }, 5000);

        // Reinicia o loop
        setTimeout(() => {
            busText.innerText = "GUNS N' ROSES • FORTAL 2026";
            busText.style.color = "#d4af37";
            startJourneyLoop();
        }, 10000);
    }

    startJourneyLoop();
});