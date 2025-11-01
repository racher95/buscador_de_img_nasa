// Obtener referencias a los elementos del DOM
const inputBuscar = document.getElementById("inputBuscar");
const btnBuscar = document.getElementById("btnBuscar");
const contenedor = document.getElementById("contenedor");

// Función para realizar la búsqueda
function buscarImagenes() {
  const terminoBusqueda = inputBuscar.value.trim();

  // Validar que el usuario haya ingresado algo
  if (terminoBusqueda === "") {
    alert("Por favor, ingresa un término de búsqueda");
    return;
  }

  // Limpiar el contenedor antes de mostrar nuevos resultados
  contenedor.innerHTML =
    '<div class="text-center"><div class="spinner-border" role="status"><span class="visually-hidden">Cargando...</span></div></div>';

  // URL de la API de la NASA
  const url = `https://images-api.nasa.gov/search?q=${terminoBusqueda}`;

  // Realizar la petición a la API
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      mostrarResultados(data);
    })
    .catch((error) => {
      console.error("Error al realizar la búsqueda:", error);
      contenedor.innerHTML =
        '<div class="alert alert-danger">Error al cargar las imágenes. Por favor, intenta de nuevo.</div>';
    });
}

// Función para mostrar los resultados
function mostrarResultados(data) {
  // Limpiar el contenedor
  contenedor.innerHTML = "";

  // Verificar si hay resultados
  const items = data.collection.items;

  if (items.length === 0) {
    contenedor.innerHTML =
      '<div class="alert alert-info">No se encontraron resultados para tu búsqueda.</div>';
    return;
  }

  // Crear una fila para las tarjetas
  const row = document.createElement("div");
  row.className = "row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3";

  // Iterar sobre los resultados y crear tarjetas
  items.forEach((item) => {
    const { data: itemData, links } = item;

    // Verificar que tenga datos e imágenes
    if (itemData && itemData[0] && links && links[0]) {
      const { title, description, date_created } = itemData[0];
      const imagenUrl = links[0].href;

      // Crear la tarjeta
      const col = document.createElement("div");
      col.className = "col";

      col.innerHTML = `
                <div class="card shadow-sm h-100">
                    <img src="${imagenUrl}" class="card-img-top" alt="${title}" style="height: 225px; object-fit: cover;">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${title}</h5>
                        <p class="card-text flex-grow-1">${
                          description
                            ? description.length > 150
                              ? description.substring(0, 150) + "..."
                              : description
                            : "Sin descripción disponible"
                        }</p>
                        <small class="text-muted">${new Date(
                          date_created
                        ).toLocaleDateString("es-ES")}</small>
                    </div>
                </div>
            `;

      row.appendChild(col);
    }
  });

  contenedor.appendChild(row);
}

// Event listener para el botón de búsqueda
btnBuscar.addEventListener("click", buscarImagenes);

// Event listener para buscar al presionar Enter en el input
inputBuscar.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    buscarImagenes();
  }
});
