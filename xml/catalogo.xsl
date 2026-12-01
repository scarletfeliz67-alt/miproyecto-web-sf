<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/catalogo">

    <!-- ===== PARTE 1: TARJETAS ===== -->
    <h2>Todas las carteras (<xsl:value-of select="count(cartera)"/>)</h2>
    <div class="catalogo-grid">
      <xsl:for-each select="cartera">
        <article class="producto">
          <img src="img/{imagen}" alt="{nombre}, cartera {color}" loading="lazy"/>
          <div class="producto-info">
            <span class="etiqueta"><xsl:value-of select="categoria"/></span>
            <h3><xsl:value-of select="nombre"/></h3>
            <p><xsl:value-of select="descripcion"/></p>
            <p class="precio">
              $<xsl:value-of select="format-number(precio, '0.00')"/>
              <xsl:text> </xsl:text><xsl:value-of select="precio/@moneda"/>
            </p>
          </div>
        </article>
      </xsl:for-each>
    </div>

    <!-- ===== PARTE 2: TABLA ACCESIBLE ===== -->
    <div class="tabla-wrap">
      <table>
        <caption>Comparativa de carteras: precio y disponibilidad</caption>
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Marca</th>
            <th scope="col">Material</th>
            <th scope="col">Color</th>
            <th scope="col">Precio</th>
            <th scope="col">Disponibilidad</th>
          </tr>
        </thead>
        <tbody>
          <xsl:for-each select="cartera">
            <xsl:sort select="nombre" order="ascending"/>
            <tr>
              <th scope="row"><xsl:value-of select="nombre"/></th>
              <td><xsl:value-of select="marca"/></td>
              <td><xsl:value-of select="material"/></td>
              <td><xsl:value-of select="color"/></td>
              <td>$<xsl:value-of select="format-number(precio, '0.00')"/></td>
              <td>
                <xsl:choose>
                  <xsl:when test="stock = 0">Agotado</xsl:when>
                  <xsl:when test="stock &lt; 5">Pocas unidades (<xsl:value-of select="stock"/>)</xsl:when>
                  <xsl:otherwise>Disponible (<xsl:value-of select="stock"/>)</xsl:otherwise>
                </xsl:choose>
              </td>
            </tr>
          </xsl:for-each>
        </tbody>
      </table>
    </div>

  </xsl:template>
</xsl:stylesheet>