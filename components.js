export function Header(titulo) {
    return `<h1>${titulo}</h1>`;
}

export function JugadorCard(nombre, puntos) {
    return `
        <div class="card">
            <h2>${nombre}</h2>
            <p>Puntos: ${puntos}</p>
        </div>
    `;
}