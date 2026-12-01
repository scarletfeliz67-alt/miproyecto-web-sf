// ==========================================================
// catalog.js - Carga datos.xml, lo transforma con catalogo.xsl
// (XSLTProcessor) e inserta el resultado en catalog.html
// ==========================================================

const contenedor = document.getElementById("catalogo");

// Imagen de reemplazo si falta alguna foto
const IMG_RESPALDO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
    '<rect width="100%" height="100%" fill="#e8c9a0"/>' +
    '<text x="50%" y="50%" text-anchor="middle" fill="#5a1f38" font-size="22" font-family="sans-serif">Sin imagen</text>' +
    "</svg>"
  );

async function leerArchivo(ruta) {
  const respuesta = await fetch(ruta);
  if (!respuesta.ok) {
    throw new Error("No se pudo cargar " + ruta + " (código " + respuesta.status + ")");
  }
  return respuesta.text();
}

function parsearXML(texto, nombre) {
  const doc = new DOMParser().parseFromString(texto, "application/xml");
  if (doc.querySelector("parsererror")) {
    throw new Error("El archivo " + nombre + " tiene errores de sintaxis XML.");
  }
  return doc;
}

async function cargarCatalogo() {
  try {
    const [textoXml, textoXsl] = await Promise.all([
      leerArchivo("xml/datos.xml"),
      leerArchivo("xml/catalogo.xsl")
    ]);

    const xml = parsearXML(textoXml, "datos.xml");
    const xsl = parsearXML(textoXsl, "catalogo.xsl");

    const procesador = new XSLTProcessor();
    procesador.importStylesheet(xsl);
    const fragmento = procesador.transformToFragment(xml, document);

    contenedor.innerHTML = "";
    contenedor.appendChild(fragmento);

    contenedor.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        img.src = IMG_RESPALDO;
      }, { once: true });
    });
  } catch (error) {
    contenedor.innerHTML =
      '<p class="error">No se pudo cargar el catálogo. ' + error.message + "</p>";
    console.error(error);
  }
}

cargarCatalogo();