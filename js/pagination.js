export function calcularPaginaAnterior(paginaActual){
    return Math.max(1, paginaActual - 1);
}

export function calcularPaginaSiguiente(paginaActual, totalPaginas){
    return Math.min(totalPaginas, paginaActual + 1);
}

export function hayPaginaAnterior(paginaActual){
    return paginaActual > 1;
}

export function hayPaginaSiguiente(paginaActual, totalPaginas){
    return paginaActual < totalPaginas;
}