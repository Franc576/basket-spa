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
        imagen: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600',
        puntos: 18,
        rebotes: 5,
        asistencias: 7
    },
    {
        id: 2,
        nombre: 'Laura Martínez',
        dorsal: 12,
        categoria: 'Senior',
        posicion: 'Ala',
        imagen: 'https://images.unsplash.com/photo-1519861531153-f751f9246bd1?w=600',
        puntos: 14,
        rebotes: 6,
        asistencias: 3
    },
    {
        id: 3,
        nombre: 'David Ruiz',
        dorsal: 23,
        categoria: 'Junior',
        posicion: 'Pívot',
        imagen: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=600',
        puntos: 12,
        rebotes: 8,
        asistencias: 2
    },
    {
        id: 4,
        nombre: 'Carlos López',
        dorsal: 15,
        categoria: 'Junior',
        posicion: 'Escolta',
        imagen: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?w=600',
        puntos: 16,
        rebotes: 4,
        asistencias: 5
    },
    {
        id: 5,
        nombre: 'Álex Torres',
        dorsal: 9,
        categoria: 'Cadete',
        posicion: 'Base',
        imagen: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600',
        puntos: 10,
        rebotes: 3,
        asistencias: 6
    },
    {
        id: 6,
        nombre: 'Paula García',
        dorsal: 18,
        categoria: 'Cadete',
        posicion: 'Ala-Pívot',
        imagen: 'https://images.unsplash.com/photo-1466193341027-56e68017ee2d?w=600',
        puntos: 9,
        rebotes: 7,
        asistencias: 2
    },
    {
        id: 7,
        nombre: 'Javier Gómez',
        dorsal: 5,
        categoria: 'Senior',
        posicion: 'Escolta',
        imagen: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600',
        puntos: 20,
        rebotes: 5,
        asistencias: 4
    },
    {
        id: 8,
        nombre: 'Sofía Ibáñez',
        dorsal: 21,
        categoria: 'Junior',
        posicion: 'Ala',
        imagen: 'https://images.unsplash.com/photo-1519861531153-f751f9246bd1?w=600',
        puntos: 13,
        rebotes: 5,
        asistencias: 4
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
 * Renderiza solo la grid de jugadores
 * @param {Array} jugadoresFiltrados - Jugadores a mostrar
 */
function renderPlayers(jugadoresFiltrados) {
    const playersSection = document.querySelector('.players-grid');
    if (!playersSection) {
        console.error('No se encontró .players-grid');
        return;
    }

    const playerCards = jugadoresFiltrados
        .map(jugador => createPlayerCard(jugador))
        .join('');

    playersSection.innerHTML = playerCards;
    console.log('Jugadores renderizados:', jugadoresFiltrados.length);
}

/**
 * Configura los event listeners de los botones de filtro usando event delegation
 * Se ejecuta solo una vez en la inicialización
 */
function attachFilterListeners() {
    const filterSection = document.querySelector('.filter-section');
    console.log('✓ Buscando .filter-section...');
    console.log('✓ Filter section encontrado:', !!filterSection);
    
    if (!filterSection) {
        console.error('✗ ERROR: No se encontró .filter-section');
        return;
    }
    
    // Event delegation: un solo listener en el contenedor
    filterSection.addEventListener('click', function(e) {
        console.log('✓ Click detectado en filter-section');
        
        // Buscar el botón más cercano
        const btn = e.target.closest('.filter-btn');
        
        if (!btn) {
            console.log('  └─ Click no fue en un botón');
            return;
        }
        
        const categoria = btn.dataset.category;
        console.log('✓ Click en botón:', categoria);
        
        // Actualizar estado activo
        const allButtons = filterSection.querySelectorAll('.filter-btn');
        allButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        console.log('✓ Botón marcado como active');

        // Filtrar
        console.log('→ Filtrando por:', categoria);
        const filtered = filtrarJugadores(jugadores, categoria);
        console.log('→ Resultado:', filtered.length, 'jugadores');

        // Renderizar
        renderPlayers(filtered);
    });
    
    console.log('✓ Listeners configurados correctamente');
}

/**
 * RENDERIZA LA APLICACIÓN COMPLETA
 * Función principal que construye el HTML completo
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

    // Configurar event listeners después de renderizar
    attachFilterListeners();
}

/**
 * INICIALIZACIÓN DE LA APP
 */
function main() {
    console.log('=== APP INICIALIZADA ===');
    console.log('Jugadores cargados:', jugadores.length);
    console.log('Categorías:', getCategorias());
    // Renderizar todos los jugadores al inicio
    render(jugadores);
    console.log('=== RENDER COMPLETADO ===');
}

/**
 * Función de prueba accesible desde la consola
 * Uso: testFilters()
 */
window.testFilters = function() {
    console.log('\n=== TEST DE FILTROS ===');
    console.log('1. Verificando datos...');
    console.log('   - Total de jugadores:', jugadores.length);
    console.log('   - Categorías:', getCategorias());
    
    console.log('\n2. Probando filterPlayers()...');
    const senior = filtrarJugadores(jugadores, 'Senior');
    const junior = filtrarJugadores(jugadores, 'Junior');
    const cadete = filtrarJugadores(jugadores, 'Cadete');
    const todos = filtrarJugadores(jugadores, 'todos');
    
    console.log('   - Senior:', senior.length, senior.map(j => j.nombre));
    console.log('   - Junior:', junior.length, junior.map(j => j.nombre));
    console.log('   - Cadete:', cadete.length, cadete.map(j => j.nombre));
    console.log('   - Todos:', todos.length);
    
    console.log('\n3. Verificando DOM...');
    const filterSection = document.querySelector('.filter-section');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const playersGrid = document.querySelector('.players-grid');
    
    console.log('   - .filter-section existe:', !!filterSection);
    console.log('   - Botones encontrados:', filterButtons.length);
    filterButtons.forEach((btn, i) => {
        console.log(`     [${i}] data-category="${btn.dataset.category}"`);
    });
    console.log('   - .players-grid existe:', !!playersGrid);
    console.log('   - Jugadores renderizados:', playersGrid?.querySelectorAll('.player-card').length || 0);
    
    console.log('\n=== TEST COMPLETADO ===');
};

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', main);