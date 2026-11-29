export function obtenerPeliculas(data){
    if(data.Response === "False"){
        return [];
    }

    return data.Search || [];
}

export function calcularTotalPaginas(totalResultados, resultadosPorPagina){
    return Math.ceil(Number(totalResultados) / resultadosPorPagina);
}