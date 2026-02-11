const contenedorPaises = document.getElementById('contenedorPaises');
const buscador = document.getElementById('buscador');

let paisesGeneral = [];

fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,region,languages,currencies,population")
    .then(respuesta => respuesta.json())
    .then(data => {
        console.log("Datos recibidos");
        paisesGeneral = data.slice(0,20);
        mostrarPaises(paisesGeneral);
    })
    .catch(error => console.error("Error al obtener datos:", error));

const mostrarPaises = (paisesGeneral) => {
    contenedorPaises.innerHTML = '';
    paisesGeneral.forEach(pais => {
        contenedorPaises.innerHTML += `
            <div class="col">
                <div class="card h-100 shadow-sm country-card">
                    <img src="${pais.flags.png}" class="card-img-top" alt="Bandera de ${pais.name.common}" loading="lazy" style="height: 160px; object-fit: cover;">
                    <div class="card-body">
                        <h5 class="card-title fw-bold text-truncate">${pais.name.common}</h5>
                        <p class="card-text mb-1"><strong>Capital:</strong> ${pais.capital}</p>
                        <p class="card-text mb-1"><strong>Región:</strong> ${pais.region}</p>
                        <p class="card-text mb-1"><strong>Poblacion: </strong>${pais.population} hab.</p>
                    </div>
                </div>
            </div>
        `;
    });
}

const filtroPorPais = (boton) => {
    const region = boton.getAttribute('data-region');
    
    const fields = "?fields=name,flags,capital,region,languages,currencies,population";
    let urlFinal = "";

    if (region === "all") {
        urlFinal = `https://restcountries.com/v3.1/all${fields}`;
    } else {
        urlFinal = `https://restcountries.com/v3.1/region/${region}${fields}`;
    }

    fetch(urlFinal)
        .then(respuesta => respuesta.json())
        .then(data => {
            console.log(`Datos filtrados por: ${region}`);
            const paisesFiltrados = data.slice(0, 20);
            mostrarPaises(paisesFiltrados);
        })
        .catch(error => console.error("Error al filtrar:", error));
};

const buscarPais = () => {
    const textoBusqueda = buscador.value.trim().toLowerCase();
    contenedorPaises.innerHTML = `
        <div class="col-12 text-center py-5">
            <div class="spinner-border text-primary" role="status"></div>
        </div>
    `;
    if (textoBusqueda === "") {
        fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,region,languages,currencies,population")
            .then(res => res.json())
            .then(data => mostrarPaises(data.slice(0, 20)));
        return;
    }

    const fields = "?fields=name,flags,capital,region,languages,currencies,population";
    
    fetch(`https://restcountries.com/v3.1/name/${textoBusqueda}${fields}`)
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error("No se encontraron resultados");
            }
            return respuesta.json();
        })
        .then(data => {
            mostrarPaises(data);
        })
        .catch(error => {
            console.error(error);
            contenedorPaises.innerHTML = `
                <div class="col-12 text-center text-danger py-5">
                    <h5>No se encontró ningún país llamado "${textoBusqueda}"</h5>
                </div>
            `;
        });
}
