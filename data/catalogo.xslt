<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <!-- Documento raíz: permite además abrir data/datos.xml directamente en el
       navegador (gracias al <?xml-stylesheet?>) y ver el catálogo ya
       transformado y con estilos. catalog.html toma solo el .catalogo-grid
       de aquí adentro y lo inserta en su propia página. -->
  <xsl:template match="/catalogo">
    <html lang="es">
      <head>
        <meta charset="UTF-8"/>
        <title>Catálogo — PISTÓN RD</title>
        <link rel="stylesheet" href="../css/style.css"/>
      </head>
      <body>
        <div class="catalogo-grid">
          <xsl:for-each select="repuesto">
            <xsl:sort select="nombre"/>
            <article class="repuesto-card">
              <div class="repuesto-card__top">
                <span class="repuesto-card__ref">REF. <xsl:value-of select="@id"/></span>
                <svg class="repuesto-card__icon" aria-hidden="true">
                  <use>
                    <xsl:attribute name="href">#icon-<xsl:value-of select="icono"/></xsl:attribute>
                  </use>
                </svg>
              </div>

              <h3 class="repuesto-card__name"><xsl:value-of select="nombre"/></h3>
              <span class="repuesto-card__brand">Marca: <xsl:value-of select="marca"/></span>

              <div class="repuesto-card__meta">
                <span class="repuesto-card__price">
                  RD$ <xsl:value-of select="format-number(precio, '#,##0.00')"/>
                </span>

                <xsl:choose>
                  <xsl:when test="existencia = 0">
                    <span class="repuesto-card__stock" data-state="agotado">Agotado</span>
                  </xsl:when>
                  <xsl:when test="existencia &lt; 10">
                    <span class="repuesto-card__stock" data-state="bajo">Pocas unidades</span>
                  </xsl:when>
                  <xsl:otherwise>
                    <span class="repuesto-card__stock" data-state="disponible">Disponible</span>
                  </xsl:otherwise>
                </xsl:choose>
              </div>

              <p class="repuesto-card__desc"><xsl:value-of select="descripcion"/></p>
              <p class="repuesto-card__compat">Compatible con: <xsl:value-of select="compatibilidad"/></p>

              <span class="repuesto-card__tag"><xsl:value-of select="@categoria"/></span>
            </article>
          </xsl:for-each>
        </div>
      </body>
    </html>
  </xsl:template>

</xsl:stylesheet>
