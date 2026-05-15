$(document).ready(function() {
    
    // Al hacer clic en el botón
    $('#btnBuscar').on('click', function() {
        ejecutarBusqueda();
    });

    // Por si apretás Enter en el teclado
    $('#busquedaInput').on('keypress', function(e) {
        if (e.which == 13) {
            ejecutarBusqueda();
        }
    });
});

function ejecutarBusqueda() {
    let valor = $('#busquedaInput').val().trim();
    let $contenedor = $('#resultado');

    // Validación campo vacío
    if (valor === "") {
        $contenedor.html('<div class="msg-box"><p class="msg-texto">Por favor, ingresá un nombre o un ID</p></div>');
        return;
    }

    // Armamos la URL según si es número o texto
    let url;
    if (!isNaN(valor)) {
        url = "https://rickandmortyapi.com/api/character/" + valor;
    } else {
        url = "https://rickandmortyapi.com/api/character/?name=" + valor;
    }

    // Petición AJAX
    $.ajax({
        url: url,
        type: "GET",
        success: function(respuesta) {
            // Si buscamos por nombre, la API manda una lista en 'results'
            let personaje = respuesta.results ? respuesta.results[0] : respuesta;
            renderizarCard(personaje);
        },
        error: function() {
            $contenedor.html('<div class="msg-box"><p class="msg-texto">🛸 Personaje no encontrado</p></div>');
        }
    });
}

function renderizarCard(p) {
    let estado = p.status.toLowerCase(); // alive, dead o unknown
    
    let htmlCard = `
        <div class="personaje-card ${estado}">
            <img src="${p.image}" class="card-img-personaje">
            <div class="card-body-rm">
                <h2 class="card-nombre">${p.name}</h2>
                <div class="mb-3">
                    <span class="badge-estado badge-${estado}">${p.status}</span>
                </div>
                <div class="info-row">
                    <p class="info-label">Especie</p>
                    <p class="info-value">${p.species}</p>
                </div>
                <div class="info-row">
                    <p class="info-label">Última ubicación conocida</p>
                    <p class="info-value">${p.location.name}</p>
                </div>
            </div>
        </div>
    `;

    $('#resultado').html(htmlCard);
}