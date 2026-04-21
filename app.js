import { Header, JugadorCard } from './components.js';

function main() {
    const root = document.getElementById('app');

    // Creamos el contenido
    const headerHTML = Header("NBA Stats - Temporada 2026");
    const jugador1 = JugadorCard("LeBron James", 25);
    const jugador2 = JugadorCard("Stephen Curry", 30);

    // Lo pintamos todo
    root.innerHTML = headerHTML + jugador1 + jugador2;
}

main();