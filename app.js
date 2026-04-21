/**
 * CONTROLADOR: Lógica y gestión del DOM
 * Regla: Este es el ÚNICO lugar donde manipulamos el DOM
 * Aquí van los event listeners y la lógica de filtrado
 */

import {
    createHeader,
    createHero,
    createFilterBar,
    createPlayerCard
} from './components.js';

/**
 * MODELO: Base de datos de jugadores con imágenes reales
 * Imágenes de Unsplash para máxima calidad
 */
const jugadores = [
    {
        id: 1,
        nombre: 'Marc Sánchez',
        dorsal: 7,
        categoria: 'Senior',
        posicion: 'Base',
        imagen: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=400&fit=crop'
    },
    {
        id: 2,
        nombre: 'Laura Martínez',
        dorsal: 12,
        categoria: 'Senior',
        posicion: 'Ala',
        imagen: 'https://images.unsplash.com/photo-1518611505868-48510604f0bb?w=400&h=400&fit=crop'
    },
    {
        id: 3,
        nombre: 'David Ruiz',
        dorsal: 23,
        categoria: 'Junior',
        posicion: 'Pívot',
        imagen: 'https://images.unsplash.com/photo-1552108502-cfea89d128cb?w=400&h=400&fit=crop'
    },
    {
        id: 4,
        nombre: 'Carlos López',
        dorsal: 15,
        categoria: 'Junior',
        posicion: 'Escolta',
        imagen: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop'
    },
    {
        id: 5,
        nombre: 'Álex Torres',
        dorsal: 9,
        categoria: 'Cadete',
        posicion: 'Base',
        imagen: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=400&fit=crop'
    },
    {
        id: 6,
        nombre: 'Paula García',
        dorsal: 18,
        categoria: 'Cadete',
        posicion: 'Ala-Pívot',
        imagen: 'https://images.unsplash.com/photo-1520134556059-a21f994bb6a2?w=400&h=400&fit=crop'
    },
    {
        id: 7,
        nombre: 'Javier Gómez',
        dorsal: 5,
        categoria: 'Senior',
        posicion: 'Escolta',
        imagen: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=400&fit=crop'
    },
    {
        id: 8,
        nombre: 'Sofía Ibáñez',
        dorsal: 21,
        categoria: 'Junior',
        posicion: 'Ala',
        imagen: 'https://images.unsplash.com/photo-1516217343722-3c4f7a8c5f4a?w=400&h=400&fit=crop'
    },
    {
        id: 9,
        nombre: 'Roberto Ferrer',
        dorsal: 11,
        categoria: 'Cadete',
        posicion: 'Pívot',
        imagen: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=400&fit=crop'
    }
];

/**
 * Datos del próximo partido
 */
const proximoPartido = {
    rival: 'CB Marratxí',
    fecha: '25 de abril de 2026',
    hora: '19:00',
    ubicacion: 'Pavelló Sant Josep Obrer'
};

/**
 * Obtiene las categorías únicas ordenadas
 * @returns {Array<string>} Array de categorías
 */
function getCategorias() {
    const cats = new Set(jugadores.map(j => j.categoria));
    return Array.from(cats).sort();
}

/**
 * Filtra los jugadores según la categoría
 * @param {Array} players - Array de jugadores
 * @param {string} categoria - Categoría a filtrar
 * @returns {Array} Jugadores filtrados
 */
function filtrarJugadores(players, categoria) {
    if (categoria === 'todos') {
        return players;
    }
    return players.filter(p => p.categoria === categoria);
}

/**
 * RENDERIZA LA APLICACIÓN
 * Función principal que construye el HTML y añade los event listeners
 * @param {Array} jugadoresFiltrados - Jugadores a mostrar
 */
function render(jugadoresFiltrados) {
    const app = document.getElementById('app');
    if (!app) return;

    // Generar componentes como strings (funciones puras)
    const header = createHeader();
    const hero = createHero(proximoPartido);
    const filterBar = createFilterBar(getCategorias());
    const playerCards = jugadoresFiltrados
        .map(jugador => createPlayerCard(jugador))
        .join('');

    // Construir HTML completo
    const html = `
        ${header}
        ${hero}
        <main class="main-content">
            ${filterBar}
            <section class="players-section">
                <div class="players-grid">
                    ${playerCards}
                </div>
            </section>
        </main>
    `;

    // ÚNICA manipulación del DOM
    app.innerHTML = html;

    // Añadir event listeners a los botones de filtro
    const filterButtons = app.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Actualizar estado activo de botones
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            // Obtener categoría y filtrar
            const categoria = e.target.dataset.category;
            const filtered = filtrarJugadores(jugadores, categoria);

            // Re-renderizar con nuevos datos
            render(filtered);
        });
    });
}

/**
 * INICIALIZACIÓN DE LA APP
 */
function main() {
    // Renderizar todos los jugadores al inicio
    render(jugadores);
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', main);