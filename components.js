/**
 * VISTA: Componentes puros que retornan template strings
 * Regla: Solo devuelven HTML, no tocan el DOM
 */

/**
 * Crea el header del sitio con logo minimalista y título elegante
 * @returns {string} Template HTML del header
 */
export function createHeader() {
    return `
        <header class="header">
            <div class="header-container">
                <div class="logo">
                    <div class="logo-circle">
                        <div class="logo-inner"></div>
                    </div>
                    <div class="logo-text">
                        <h1 class="club-name">CB Sant Josep</h1>
                        <p class="club-location">Mallorca</p>
                    </div>
                </div>
                <div class="header-accent"></div>
            </div>
        </header>
    `;
}

/**
 * Crea la sección hero con imagen destacada y próximo partido
 * @param {Object} match - Datos del próximo partido
 * @param {string} match.rival - Equipo rival
 * @param {string} match.fecha - Fecha del partido
 * @param {string} match.hora - Hora del partido
 * @param {string} match.ubicacion - Ubicación
 * @returns {string} Template HTML del hero
 */
export function createHero(match) {
    const { rival, fecha, hora, ubicacion } = match;
    
    return `
        <section class="hero">
            <div class="hero-image">
                <img src="https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200&h=500&fit=crop" 
                     alt="Baloncesto Sant Josep Obrer" 
                     loading="eager"
                     decoding="async">
                <div class="hero-overlay"></div>
                <div class="hero-glow"></div>
            </div>
            <div class="hero-content">
                <div class="match-card">
                    <div class="match-card-header">
                        <span class="match-badge">Próximo Partido</span>
                    </div>
                    <div class="match-vs">
                        <span class="vs-team">Sant Josep</span>
                        <span class="vs-separator">⚡</span>
                        <span class="vs-team">${escapeHTML(rival)}</span>
                    </div>
                    <div class="match-details">
                        <div class="detail">
                            <span class="detail-icon">📅</span>
                            <div>
                                <span class="detail-label">Fecha</span>
                                <span class="detail-value">${escapeHTML(fecha)}</span>
                            </div>
                        </div>
                        <div class="detail">
                            <span class="detail-icon">🕐</span>
                            <div>
                                <span class="detail-label">Hora</span>
                                <span class="detail-value">${escapeHTML(hora)}</span>
                            </div>
                        </div>
                        <div class="detail full-width">
                            <span class="detail-icon">📍</span>
                            <div>
                                <span class="detail-label">Ubicación</span>
                                <span class="detail-value">${escapeHTML(ubicacion)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

/**
 * Crea la barra de filtros con botones minimalistas
 * @param {Array<string>} categories - Array de categorías
 * @returns {string} Template HTML de la barra de filtros
 */
export function createFilterBar(categories) {
    const buttons = categories
        .map(cat => `
            <button class="filter-btn" data-category="${escapeHTML(cat)}">
                <span class="filter-text">${escapeHTML(cat)}</span>
                <span class="filter-underline"></span>
            </button>
        `)
        .join('');

    return `
        <div class="filter-section">
            <div class="filters-container">
                <button class="filter-btn active" data-category="todos">
                    <span class="filter-text">Todos</span>
                    <span class="filter-underline"></span>
                </button>
                ${buttons}
            </div>
        </div>
    `;
}

/**
 * Crea una tarjeta individual de jugador con imagen y estadísticas
 * @param {Object} player - Datos del jugador
 * @param {string} player.nombre - Nombre completo
 * @param {string} player.categoria - Categoría (Senior, Junior, etc)
 * @param {string} player.imagen - URL de la imagen
 * @param {number} player.puntos - Puntos por partido
 * @param {number} player.rebotes - Rebotes por partido
 * @param {number} player.asistencias - Asistencias por partido
 * @returns {string} Template HTML de la tarjeta
 */
export function createPlayerCard(player) {
    const { nombre, categoria, imagen, puntos, rebotes, asistencias } = player;

    return `
        <div class="player-card" data-category="${escapeHTML(categoria)}">
            <div class="player-image-container">
                <img src="${escapeHTML(imagen)}" 
                     alt="${escapeHTML(nombre)}" 
                     class="player-image"
                     loading="lazy"
                     decoding="async">
                <div class="player-overlay">
                    <span class="category-badge">${escapeHTML(categoria)}</span>
                </div>
                <div class="player-shine"></div>
            </div>
            <div class="player-content">
                <h3 class="player-name">${escapeHTML(nombre)}</h3>
                <div class="player-stats-grid">
                    <div class="stat-box">
                        <span class="stat-value">${puntos}</span>
                        <span class="stat-label">PTS</span>
                    </div>
                    <div class="stat-box">
                        <span class="stat-value">${rebotes}</span>
                        <span class="stat-label">REB</span>
                    </div>
                    <div class="stat-box">
                        <span class="stat-value">${asistencias}</span>
                        <span class="stat-label">AST</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/**
 * Función auxiliar para escapar caracteres HTML
 * Previene inyecciones XSS
 * @param {string} text - Texto a escapar
 * @returns {string} Texto escapado
 */
function escapeHTML(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return String(text).replace(/[&<>"']/g, char => map[char]);
}