"use strict";
module.exports = {
  "how-to-sign-a-pdf-without-printing": {
    title: "Cómo firmar un PDF sin imprimir (gratis y privado)",
    meta: "Firma cualquier contrato, alquiler o formulario PDF online sin imprimir ni escanear. Dibuja o escribe tu firma en privado desde tu navegador.",
    intro: "Imprimir un PDF solo para firmarlo con bolígrafo y volver a escanearlo desperdicia papel, reduce la nitidez del documento y retrasa las aprobaciones. Puedes añadir una firma dibujada o escrita directamente en cualquier página de un PDF en segundos, sin instalar Adobe Acrobat ni subir contratos confidenciales a servidores externos.",
    sections: [
      {
        h2: "Cuándo se acepta una firma electrónica en un PDF",
        p: [
          "Para trámites comerciales y personales cotidianos —contratos de alquiler, acuerdos de confidencialidad (NDA), contratos freelance, autorizaciones y formularios de recursos humanos— una firma electrónica de aspecto manuscrito insertada en el PDF es ampliamente aceptada en EE. UU. (ESIGN Act), Reino Unido, Canadá, Australia y la Unión Europea (firma electrónica simple según eIDAS).",
          "Solo los trámites legales especializados (como escrituras notariales o licitaciones públicas que exigen un certificado criptográfico) requieren un certificado digital PKI. Para todo lo demás, colocar una imagen limpia de tu firma sobre la línea correspondiente es rápido y válido."
        ]
      },
      {
        h2: "Paso a paso: firma un PDF en tu navegador",
        steps: [
          "Abre la herramienta Firmar PDF de Quicktoolls y arrastra tu archivo PDF al área de carga (hasta 50 MB, procesado localmente).",
          "Indica el número exacto de página donde aparece la línea de firma y elige el tamaño deseado (Pequeño, Mediano o Grande) y la posición (Abajo a la izquierda, Abajo al centro o Abajo a la derecha).",
          "Dibuja tu firma en el recuadro blanco con ratón, trackpad, dedo o lápiz óptico, o escribe tu nombre en el campo de firma escrita para generar una firma cursiva prolija. Cambia entre tinta negra o azul según necesites.",
          "Haz clic en Firmar PDF y descargar. La herramienta recorta el espacio sobrante alrededor de tu firma, respeta las páginas rotadas y guarda una copia firmada nueva sin modificar el archivo original."
        ]
      },
      {
        h2: "Firma dibujada vs. escrita vs. con certificado",
        table: {
          headers: ["Tipo de firma", "Mejores usos", "Privacidad y configuración", "¿Requiere certificado?"],
          rows: [
            ["Dibujada en lienzo", "Contratos, alquileres, formularios escolares y de RR. HH.", "100 % en el navegador, sin subidas", "No"],
            ["Texto cursivo escrito", "Firmas rápidas con teclado de escritorio", "100 % en el navegador, accesible", "No"],
            ["Basada en certificado (PKI)", "Trámites gubernamentales, escrituras notariales", "Requiere token o tarjeta de una CA de pago", "Sí"]
          ]
        }
      },
      {
        h2: "Ejemplo práctico: firmar un contrato de alquiler de 4 páginas",
        p: [
          "Imagina que el propietario te envía por correo un contrato de alquiler en PDF de 4 páginas con el espacio de firma del inquilino abajo a la derecha de la página 4. En lugar de buscar una impresora, abre el archivo en Firmar PDF, establece el número de página en 4, elige Abajo a la derecha y tamaño Mediano, dibuja tu firma en tinta azul (para que destaque visualmente del texto negro impreso) y descarga el PDF firmado listo para responder por correo."
        ]
      }
    ],
    faq: [
      ["¿Firmar un PDF online sube mi contrato a un servidor?", "No. Quicktoolls incrusta tu firma de forma local dentro de tu navegador usando el motor PDF integrado, de modo que tus contratos confidenciales nunca salen de tu dispositivo."],
      ["¿Puedo firmar un PDF desde un iPhone o un teléfono Android?", "Sí. El panel de firma admite entrada táctil y lápiz óptico en navegadores móviles sin instalar ninguna aplicación."],
      ["¿Firmar sobrescribirá mi archivo PDF original?", "No. Tu navegador descarga un archivo independiente terminado en -signed.pdf y mantiene intacto el documento original."],
      ["¿Qué pasa si una página del PDF está rotada de lado?", "La herramienta lee la rotación y el cuadro de recorte de cada página para que tu firma quede derecha y no de costado."]
    ],
    conclusion: "Olvídate de la impresora y el escáner la próxima vez que llegue un formulario a tu correo. Abre la herramienta gratuita Firmar PDF de Quicktoolls, añade tu firma dibujada o escrita de forma local y devuelve un PDF nítido y legible en menos de un minuto."
  },
  "extract-text-from-scanned-pdf-ocr": {
    title: "Cómo extraer texto de un PDF escaneado gratis (OCR)",
    meta: "Convierte páginas PDF escaneadas y fotos en texto editable y copiable con OCR gratuito en tu navegador para español, inglés, árabe e hindi.",
    intro: "Si alguna vez intentaste seleccionar texto dentro de un PDF escaneado y descubriste que toda la página es una imagen plana, necesitas reconocimiento óptico de caracteres (OCR). El OCR moderno en el navegador te permite extraer texto editable de PDF escaneados y fotos de documentos en privado, sin enviar escaneos sensibles a una API en la nube.",
    sections: [
      {
        h2: "Por qué no puedes copiar texto de PDF escaneados",
        p: [
          "Existen dos tipos de PDF: los generados digitalmente (exportados desde Word o Google Docs, que guardan caracteres de texto reales) y los basados en imágenes (creados por escáneres de cama plana o cámaras de teléfono, que solo almacenan píxeles).",
          "Como los PDF basados en imágenes no tienen capa de texto, buscar con Ctrl+F o copiar y pegar no funciona. El OCR analiza la forma de los píxeles, detecta líneas y letras, y genera texto plano que puedes editar, citar o traducir."
        ]
      },
      {
        h2: "Paso a paso: extrae texto con OCR local en el navegador",
        steps: [
          "Abre OCR PDF de Quicktoolls y selecciona tu PDF escaneado (hasta 10 páginas, 20 MB) o una foto nítida en PNG, JPG o WebP de un documento.",
          "Elige el idioma principal del documento (inglés, árabe, español o hindi). Seleccionar el modelo correcto mejora drásticamente la precisión del reconocimiento.",
          "Haz clic en Extraer texto del PDF. En la primera ejecución, el navegador descarga el modelo de idioma local directamente desde Quicktoolls y ejecuta Tesseract WebAssembly en tu dispositivo.",
          "Revisa el texto extraído página por página y luego haz clic en Copiar o Descargar TXT para guardar un archivo .txt editable."
        ]
      },
      {
        h2: "Consejos para maximizar la precisión del OCR",
        table: {
          headers: ["Factor del escaneo", "Ajuste recomendado", "Por qué importa"],
          rows: [
            ["Resolución", "200–300 DPI", "El texto pequeño de 9–10 pt se vuelve borroso por debajo de 150 DPI"],
            ["Iluminación y contraste", "Luz uniforme, texto oscuro sobre blanco", "Las sombras y pliegues generan caracteres erróneos"],
            ["Orientación", "Vertical (0°)", "Endereza primero los escaneos girados con Rotar PDF"],
            ["Modelo de idioma", "Coincidir con el alfabeto principal", "Evita errores con acentos, árabe o devanagari"]
          ]
        }
      },
      {
        h2: "Ejemplo práctico: copiar cláusulas de una factura o contrato escaneado",
        p: [
          "En lugar de volver a teclear una factura de equipos escaneada de 3 páginas en una hoja de cálculo, pásala por OCR PDF con el idioma adecuado. En segundos obtendrás bloques separados por página que podrás copiar directo a Excel, Notion o Word; y si el escaneo estaba de lado, enderézalo antes con Rotar páginas PDF para una detección de líneas más limpia."
        ]
      }
    ],
    faq: [
      ["¿Se suben mis documentos escaneados a un servidor OCR externo?", "No. Tanto el renderizado del PDF como el OCR de Tesseract se ejecutan localmente dentro de la pestaña de tu navegador mediante WebAssembly."],
      ["¿Puedo aplicar OCR a una foto JPG o PNG en lugar de un PDF?", "Sí. La herramienta acepta directamente archivos PDF así como imágenes PNG, JPG o WebP."],
      ["¿Por qué el OCR a veces confunde notas escritas a mano?", "Los modelos LSTM de Tesseract están entrenados principalmente con tipografías impresas; la letra imprenta prolija funciona razonablemente bien, pero la cursiva manual suele requerir revisión."],
      ["¿Esto crea un PDF con búsqueda o texto editable?", "Genera texto plano limpio y editable que puedes copiar o descargar como archivo .txt."]
    ],
    conclusion: "Deja de transcribir páginas escaneadas a mano. Pasa tu escaneo por la herramienta gratuita OCR PDF de Quicktoolls para extraer texto editable en privado desde tu navegador."
  },
  "remove-pdf-metadata-before-sharing": {
    title: "Cómo eliminar los metadatos de un PDF antes de compartirlo",
    meta: "Borra nombres de autor ocultos, etiquetas de software, fechas y metadatos XMP de cualquier PDF localmente en tu navegador antes de enviarlo.",
    intro: "Todo PDF exportado desde Word, Vista Previa de macOS o Adobe InDesign guarda silenciosamente metadatos ocultos: tu nombre completo, usuario corporativo, software de edición, fechas de creación y flujos XML (XMP) incrustados. Antes de enviar una postulación anónima, una propuesta comercial o un informe público, eliminar esos metadatos toma solo unos segundos.",
    sections: [
      {
        h2: "¿Qué metadatos ocultos viven dentro de un PDF?",
        p: [
          "Los archivos PDF almacenan las propiedades del documento en dos lugares distintos: el diccionario Info clásico (Title, Author, Subject, Keywords, Creator, Producer, CreationDate, ModDate) y los flujos XML modernos XMP /Metadata asociados al catálogo del documento o a páginas individuales.",
          "Muchos limpiadores online básicos solo vacían el diccionario Info —o peor aún, escriben el nombre de su propio sitio en Creator y Producer— dejando intactos los flujos XMP. Una limpieza correcta elimina tanto las entradas de Info como los flujos XMP sin inyectar etiquetas de reemplazo."
        ]
      },
      {
        h2: "Paso a paso: limpia los metadatos de un PDF en privado",
        steps: [
          "Abre Eliminador de metadatos PDF de Quicktoolls y selecciona o arrastra tu archivo PDF.",
          "Haz clic en Eliminar metadatos PDF. La herramienta inspecciona el diccionario Info y los flujos XMP de forma local en tu navegador.",
          "Descarga la copia limpia (-metadata-clean.pdf) y revisa el resumen en pantalla con los campos eliminados.",
          "Abre el PDF descargado en Adobe Reader, Chrome o Vista Previa y pulsa Ctrl+D (Cmd+D en Mac) para comprobar que las Propiedades del documento estén vacías."
        ]
      },
      {
        h2: "Qué elimina —y qué no elimina— el borrado de metadatos",
        table: {
          headers: ["Elemento de datos", "¿Se elimina?", "Notas"],
          rows: [
            ["Autor, Título, Asunto, Palabras clave", "Sí", "Borrado del diccionario Info"],
            ["Creador, Productor y marcas de tiempo", "Sí", "Guardado con updateMetadata: false"],
            ["Flujos XML XMP /Metadata", "Sí", "Eliminados del catálogo y de las páginas"],
            ["Texto visible, encabezados, imágenes", "No", "Requiere edición manual o censura (redaction)"]
          ]
        }
      },
      {
        h2: "Ejemplo práctico: enviar un artículo académico anónimo o una licitación",
        p: [
          "Las revisiones por pares a doble ciego y las licitaciones competitivas suelen descalificar archivos que revelan el nombre del autor o de la organización en las Propiedades del documento. Pasar tu exportación final por Eliminador de metadatos PDF garantiza que tu usuario y las etiquetas del software desaparezcan mientras se conserva intacto el diseño de cada página."
        ]
      }
    ],
    faq: [
      ["¿Eliminar los metadatos cambia cómo se ve o imprime mi PDF?", "No. El contenido visual, las fuentes y la maquetación permanecen idénticos; solo se eliminan los diccionarios ocultos de propiedades y los flujos XMP."],
      ["¿Quicktoolls agrega su propio nombre como Productor del PDF?", "No. El archivo se guarda con la actualización automática de metadatos desactivada para no escribir ningún Creator, Producer ni fecha de reemplazo."],
      ["¿Eliminar metadatos es lo mismo que censurar texto sensible?", "No. Borrar metadatos solo limpia propiedades ocultas del archivo; los nombres, logotipos o comentarios visibles en la página deben quitarse antes de exportar."],
      ["¿Se suben mis archivos a algún servidor?", "No. Todo el procesamiento del PDF ocurre localmente en tu navegador."]
    ],
    conclusion: "Protege tu privacidad antes de hacer clic en Enviar. Pasa tu documento terminado por el Eliminador de metadatos PDF de Quicktoolls para borrar propiedades ocultas localmente en segundos."
  },
  "flatten-fillable-pdf-form-before-sending": {
    title: "Cómo aplanar un formulario PDF rellenable antes de enviarlo",
    meta: "Bloquea los campos rellenados de un formulario PDF como contenido estático para que tus respuestas no se editen ni desaparezcan en otros visores.",
    intro: "¿Alguna vez rellenaste una solicitud en PDF, la enviaste por correo y te respondieron que llegó completamente en blanco? Eso ocurre porque distintos visores de PDF interpretan de forma inconsistente los campos interactivos AcroForm —y además los dejan editables. Aplanar el PDF fija tus respuestas de forma permanente en la página.",
    sections: [
      {
        h2: "Por qué los formularios PDF interactivos fallan entre visores",
        p: [
          "Los formularios PDF interactivos guardan tus respuestas en objetos de campo separados (widgets AcroForm) que flotan sobre la página. Cuando alguien abre ese archivo en Vista Previa de Apple, un navegador móvil o el software RIP de una imprenta, los campos sin aplanar pueden mostrarse vacíos, desalineados o quedar editables por error.",
          "Aplanar fusiona cada campo de texto, casilla de verificación, botón de opción y lista desplegable directamente en los gráficos de la página para que el documento se vea igual en todas partes."
        ]
      },
      {
        h2: "Paso a paso: aplana un formulario PDF en segundos",
        steps: [
          "Termina de rellenar tu formulario PDF y guárdalo en tu dispositivo.",
          "Abre Aplanar PDF de Quicktoolls y arrastra el PDF rellenado al selector de archivos.",
          "Haz clic en Aplanar PDF. La herramienta verifica que existan campos AcroForm, los aplana en contenido estático e informa el número exacto de campos bloqueados.",
          "Abre el archivo -flattened.pdf descargado y comprueba que tus respuestas se vean con claridad y ya no puedan hacerse clic ni editarse."
        ]
      },
      {
        h2: "PDF aplanado vs. PDF protegido con contraseña",
        table: {
          headers: ["Característica", "PDF aplanado", "PDF con contraseña"],
          rows: [
            ["Bloquea valores de formularios", "Sí (permanente)", "Solo si el visor respeta permisos"],
            ["Corrige campos en blanco en visores", "Sí", "No"],
            ["Requiere contraseña para abrir", "No", "Opcional (contraseña de usuario)"],
            ["Ideal para", "Formularios de RR. HH., impuestos y clientes", "Cifrar archivos confidenciales"]
          ]
        }
      },
      {
        h2: "Ejemplo práctico: bloquear un formulario fiscal o de alta de proveedor",
        p: [
          "Después de completar tus datos comerciales en un formulario W-9 o de alta de proveedor rellenable, fírmalo con Firmar PDF y luego pásalo por Aplanar PDF. Los destinatarios en Windows, macOS y móviles verán exactamente los mismos valores bloqueados, y nadie podrá sobrescribir por accidente un NIF o una casilla."
        ]
      }
    ],
    faq: [
      ["¿Se pueden volver a editar los campos de un PDF aplanado?", "No. El aplanado convierte los widgets del formulario en contenido estático de forma permanente, así que conserva siempre tu PDF editable original por si necesitas hacer cambios."],
      ["¿Qué pasa si subo un PDF que no tiene campos interactivos?", "Quicktoolls detecta que no existen campos AcroForm y te avisa en lugar de modificar el archivo innecesariamente."],
      ["¿Aplanar elimina hipervínculos o notas adhesivas?", "El aplanado actúa específicamente sobre campos interactivos de formulario; los enlaces estándar de la página y las anotaciones ajenas al formulario pueden seguir activos."],
      ["¿Mi formulario rellenado se sube a un servidor?", "No. Todo se ejecuta localmente en tu navegador para que tus datos personales y financieros no salgan de tu dispositivo."]
    ],
    conclusion: "Asegúrate de que tus formularios completados lleguen tal como los rellenaste. Usa la herramienta gratuita Aplanar PDF de Quicktoolls para fijar campos interactivos localmente antes de enviar o imprimir."
  },
  "split-large-pdf-for-email-attachment": {
    title: "Cómo dividir un PDF grande para enviarlo por correo",
    meta: "Divide archivos PDF pesados en partes menores de 5 MB, 10 MB o 20 MB para Gmail, Outlook y portales de carga, en privado desde tu navegador.",
    intro: "Nada frena más rápido una entrega urgente que un correo rebotado con el aviso «El archivo adjunto supera el tamaño máximo permitido». Cuando comprimir un PDF pesado de muchas páginas no basta —o cuando no puedes permitirte perder calidad fotográfica— dividir el PDF por tamaño objetivo te permite enviar páginas nítidas sin superar ningún límite.",
    sections: [
      {
        h2: "Límites habituales de adjuntos en correo y portales",
        table: {
          headers: ["Servicio / Plataforma", "Tamaño máx. de adjunto", "Objetivo de división recomendado"],
          rows: [
            ["Gmail (saliente)", "25 MB en total", "15–18 MB (contempla sobrecarga Base64)"],
            ["Outlook / Microsoft 365", "20 MB por defecto", "12–15 MB"],
            ["Yahoo Mail", "25 MB en total", "15–18 MB"],
            ["Portales de empleo, visas y universidades", "2 MB – 10 MB", "2 MB, 5 MB u 8 MB"]
          ]
        }
      },
      {
        h2: "Por qué los límites de correo son menores de lo que parecen",
        p: [
          "Los protocolos de correo codifican los adjuntos binarios en Base64, lo que aumenta el tamaño de un PDF en aproximadamente un 33 %. Un PDF de 19 MB se convierte en unos 25,3 MB en tránsito y puede rebotar en un buzón con tope de 25 MB. Elegir un objetivo un 25–30 % inferior al límite oficial evita fallos de entrega."
        ]
      },
      {
        h2: "Paso a paso: divide un PDF por megabytes objetivo",
        steps: [
          "Abre Dividir PDF por tamaño de Quicktoolls y selecciona tu PDF grande (hasta 150 MB).",
          "Escribe el tamaño objetivo por parte en megabytes —por ejemplo 5 MB para portales estrictos o 15 MB para Gmail/Outlook (admite decimales como 0.5 MB o 2.5 MB).",
          "Haz clic en Dividir PDF por tamaño. El navegador agrupa páginas consecutivas en partes sin recomprimir ni difuminar tus páginas.",
          "Descarga las partes una por una o haz clic en Descargar todo (ZIP) para guardar todos los archivos numerados a la vez."
        ]
      },
      {
        h2: "Ejemplo práctico: enviar un portafolio de arquitectura de 38 MB por Outlook",
        p: [
          "Si tu portafolio de 24 páginas pesa 38 MB y Outlook limita los adjuntos a 20 MB, introduce 12 MB como tamaño objetivo. Quicktoolls divide el PDF en tres partes secuenciales limpias (parte 1, parte 2, parte 3) mostrando los rangos de páginas exactos para que puedas enviarlas en tres correos bien etiquetados."
        ]
      }
    ],
    faq: [
      ["¿Dividir un PDF por tamaño reduce la calidad de imágenes o texto?", "No. Las páginas se copian sin pérdida en archivos PDF más pequeños sin volver a renderizar ni difuminar imágenes."],
      ["¿Por qué una parte dividida supera ligeramente mi tamaño objetivo?", "Si una sola página contiene un escaneo de altísima resolución mayor que tu objetivo, esa página no puede dividirse más: la herramienta la coloca en su propia parte y te avisa."],
      ["¿Cuándo conviene comprimir un PDF en lugar de dividirlo?", "Si un portal solo acepta un único archivo menor de 200 KB o 1 MB, usa Comprimir PDF a 200KB; si puedes enviar varios archivos y necesitas calidad de impresión completa, divide por tamaño."],
      ["¿Se suben mis archivos PDF durante la división?", "No. Tanto la división como el empaquetado en ZIP se ejecutan localmente en tu navegador."]
    ],
    conclusion: "Evita los rebotes de correo sin sacrificar la calidad de tus documentos. Usa Dividir PDF por tamaño de Quicktoolls para separar PDF pesados en partes listas para enviar en segundos."
  },
  "add-page-numbers-to-pdf-skip-cover": {
    title: "Cómo numerar páginas de un PDF y omitir la portada",
    meta: "Añade números de página en el margen superior o inferior de tu PDF, empieza desde cualquier número y omite la portada gratis en tu navegador.",
    intro: "Después de unir varios PDF en un informe, tesis o propuesta comercial, las páginas rara vez mantienen una numeración coherente —y casi nadie quiere un «1» estampado sobre la portada. Puedes añadir números de página limpios y bien alineados a cualquier PDF omitiendo la portada en menos de un minuto.",
    sections: [
      {
        h2: "Por qué las portadas deben quedar sin numerar",
        p: [
          "Las guías de estilo habituales (APA, MLA, Chicago y plantillas corporativas) dejan la portada o carátula sin número para mantener limpio el diseño y comienzan la numeración en la página 2, ya sea como «1» (primera página de contenido) o «2» (página 2 del documento).",
          "Cuando combinas capítulos exportados desde distintas aplicaciones con Unir archivos PDF, añadir números de página nuevos al final le da a todo el paquete una secuencia continua."
        ]
      },
      {
        h2: "Paso a paso: numera un PDF omitiendo la página 1",
        steps: [
          "Abre Añadir números de página a PDF de Quicktoolls y arrastra tu PDF combinado al selector.",
          "Establece el Número inicial en 1 (o en 2 si deseas que la segunda página muestre «2»).",
          "Elige tu Posición preferida: Abajo al centro, Abajo a la derecha, Arriba al centro o Arriba a la derecha.",
          "Marca Omitir primera página (portada) y haz clic en Añadir números de página para descargar tu PDF numerado."
        ]
      },
      {
        h2: "Cómo elegir la mejor ubicación para los números de página",
        table: {
          headers: ["Tipo de documento", "Posición recomendada", "Ajuste de portada"],
          rows: [
            ["Informes y propuestas comerciales", "Abajo a la derecha", "Omitir primera página, empezar en 1"],
            ["Trabajos académicos (APA / MLA)", "Arriba a la derecha", "Omitir portada si se requiere"],
            ["Manuales y folletos impresos", "Abajo al centro", "Omitir portada, empezar en 1"],
            ["Anexos y expedientes legales", "Abajo a la derecha", "Numerar todas las páginas desde 1"]
          ]
        }
      },
      {
        h2: "Ejemplo práctico: armar un informe trimestral de 15 páginas",
        p: [
          "Une tu portada, resumen ejecutivo y anexo financiero con Unir archivos PDF, y luego abre Añadir números de página a PDF. Selecciona Abajo a la derecha, activa Omitir primera página y empieza en 1. Cada página horizontal y vertical quedará alineada porque la herramienta tiene en cuenta la rotación y el cuadro de recorte de cada hoja."
        ]
      }
    ],
    faq: [
      ["¿Los números de página taparán el texto de mi pie de página actual?", "Los números se colocan limpiamente en el margen exterior de 24 pt. Conviene revisar la primera y la última página numerada si tu documento tiene pies de página muy ajustados."],
      ["¿Funciona en PDF que mezclan páginas verticales y horizontales?", "Sí. La herramienta lee las dimensiones visibles y la rotación de cada página para que los números queden derechos en el margen correcto."],
      ["¿Puedo empezar la numeración desde un número mayor que 1?", "Sí. Introduce cualquier número entero (por ejemplo, 15 para el Capítulo 2) en el campo Número inicial."],
      ["¿Mi PDF se sube a un servidor?", "No. La numeración de páginas se ejecuta localmente dentro de tu navegador."]
    ],
    conclusion: "Dale un acabado profesional a tus informes y propuestas combinadas. Abre Añadir números de página a PDF de Quicktoolls para numerar con limpieza y dejar la portada intacta."
  },
  "convert-iphone-heic-photos-to-jpg-windows": {
    title: "Cómo convertir fotos HEIC de iPhone a JPG en Windows",
    meta: "Convierte fotos HEIC y HEIF de iPhone a archivos JPG estándar en Windows o cualquier navegador; procesa lotes de hasta 20 fotos en privado.",
    intro: "Los iPhone guardan fotos en HEIC (High Efficiency Image Container) por defecto para ahorrar espacio, pero las PC con Windows, editores antiguos y muchos portales gubernamentales o de empleo aún rechazan archivos .heic. Puedes convertir hasta 20 fotos HEIC a JPG estándar directo en tu navegador sin pagar extensiones de Windows ni subir fotos privadas.",
    sections: [
      {
        h2: "Por qué Windows y los portales web rechazan archivos HEIC",
        p: [
          "HEIC utiliza el códec HEVC (H.265), sujeto a licencias de patentes. Por eso Windows requiere una extensión HEVC aparte para previsualizar HEIC de forma nativa, y la mayoría de formularios web siguen admitiendo solo .jpg, .png y .webp.",
          "Convertir HEIC a JPG te da compatibilidad universal en cualquier sistema operativo, cliente de correo, CMS y kiosco de impresión."
        ]
      },
      {
        h2: "Paso a paso: convierte HEIC a JPG por lotes en privado",
        steps: [
          "Abre el Conversor HEIC a JPG de Quicktoolls y arrastra hasta 20 fotos .heic o .heif al recuadro.",
          "Elige tu calidad JPG preferida: Archivo más pequeño (78 %), Equilibrada (88 % — recomendada para la mayoría de fotos) o Alta calidad (94 %).",
          "Haz clic en Convertir HEIC a JPG. El decodificador local WebAssembly integrado convierte cada imagen directamente en tu dispositivo.",
          "Descarga las fotos una por una o haz clic en Descargar todos los JPG (ZIP) para guardar todo el lote a la vez."
        ]
      },
      {
        h2: "HEIC vs. JPG: comparativa rápida",
        table: {
          headers: ["Característica", "HEIC (.heic / .heif)", "JPG (.jpg / .jpeg)"],
          rows: [
            ["Tamaño típico de archivo", "30–50 % menor que JPG", "Algo mayor, muy optimizado"],
            ["Soporte en Windows y portales", "Limitado sin extensiones", "Universal (100 % compatible)"],
            ["Correo y redes sociales", "Suele requerir conversión", "Funciona en todas partes al instante"],
            ["Ideal para", "Ahorrar espacio en iPhone", "Subir, imprimir y compartir"]
          ]
        }
      },
      {
        h2: "Consejo extra: evita que futuras transferencias de iPhone salgan en HEIC",
        p: [
          "En tu iPhone, ve a Ajustes → Fotos → Transferir a Mac o PC y selecciona Automático. Cuando conectes el teléfono a Windows por USB, iOS transferirá archivos JPG compatibles automáticamente; y para los archivos HEIC que ya tengas en tu equipo, Quicktoolls los convierte en segundos."
        ]
      }
    ],
    faq: [
      ["¿Se suben mis fotos personales del iPhone a un servidor en la nube?", "No. Quicktoolls ejecuta el decodificador HEIC localmente en tu navegador mediante WebAssembly, así que tus fotos nunca salen de tu dispositivo."],
      ["¿Puedo convertir varias fotos HEIC a la vez?", "Sí. Selecciona hasta 20 archivos HEIC o HEIF (hasta 30 MB cada uno) y descárgalos de forma individual o en un solo archivo ZIP."],
      ["¿Convertir HEIC a JPG reduce la calidad de la foto?", "Con calidad Equilibrada (88 %) o Alta calidad (94 %), las diferencias visuales son prácticamente imperceptibles para el ojo humano."],
      ["¿Funciona también en Mac, Chromebook y Android?", "Sí. Funciona en cualquier navegador moderno de escritorio o móvil."]
    ],
    conclusion: "¿Necesitas tus fotos de iPhone en JPG ahora mismo? Abre el Conversor HEIC a JPG gratuito de Quicktoolls y conviértelas por lotes en privado en segundos."
  },
  "convert-avif-images-to-jpg-for-compatibility": {
    title: "Cómo convertir imágenes AVIF a JPG para cualquier app",
    meta: "¿Guardaste una imagen web en .avif y Word, Photoshop o tu CMS no la abre? Convierte AVIF a JPG estándar en privado desde tu navegador.",
    intro: "Cada vez más sitios web sirven imágenes en formato AVIF porque reduce drásticamente el peso de la página. El problema aparece al guardar una imagen en tu equipo y descubrir que Microsoft Word, PowerPoint, versiones anteriores de Photoshop o herramientas de correo se niegan a abrir archivos .avif. Convertir AVIF a JPG lo resuelve al instante.",
    sections: [
      {
        h2: "Por qué las imágenes descargadas de la web se guardan como .avif",
        p: [
          "AVIF (AV1 Image File Format) logra archivos más pequeños que JPEG y WebP, por lo que redes CDN como Cloudflare y grandes tiendas online lo envían automáticamente a Chrome, Edge, Firefox y Safari.",
          "Aunque los navegadores decodifican AVIF de forma nativa, muchas aplicaciones de escritorio, suites ofimáticas y servicios de impresión siguen esperando archivos JPEG o PNG estándar."
        ]
      },
      {
        h2: "Paso a paso: convierte AVIF a JPG localmente",
        steps: [
          "Abre el Conversor AVIF a JPG de Quicktoolls y arrastra tu archivo .avif al selector.",
          "Ajusta el control de calidad JPG (85–92 % conserva detalles nítidos para presentaciones y publicación web).",
          "Haz clic en Convertir a JPG. Como tu navegador ya incluye un decodificador AVIF nativo, la conversión es instantánea y sin subidas.",
          "Revisa la vista previa y haz clic en Descargar JPG para guardar tu imagen compatible."
        ]
      },
      {
        h2: "AVIF vs. WebP vs. JPG",
        table: {
          headers: ["Formato", "Compresión", "Transparencia", "Soporte en apps y escritorio"],
          rows: [
            ["AVIF", "Archivos más pequeños", "Sí", "En crecimiento (a menudo incompatible en apps antiguas)"],
            ["WebP", "Muy buena", "Sí", "Excelente en navegadores, irregular en apps de oficina"],
            ["JPG", "Buena", "No (fondo blanco)", "Universal en toda app y dispositivo"]
          ]
        }
      },
      {
        h2: "Ejemplo práctico: insertar una foto de producto en PowerPoint o Word",
        p: [
          "Si el sitio de un proveedor guarda fotos de producto como .avif y PowerPoint no deja insertarlas, convierte cada archivo con AVIF a JPG al 90 % de calidad. Los recortes con transparencia reciben automáticamente un fondo blanco limpio para integrarse sin cortes sobre diapositivas blancas."
        ]
      }
    ],
    faq: [
      ["¿Qué ocurre con las áreas transparentes al convertir AVIF a JPG?", "JPEG no admite transparencia, por lo que los píxeles transparentes se rellenan con un fondo blanco limpio en lugar de volverse negros."],
      ["¿Esta herramienta funciona sin conexión una vez cargada la página?", "Sí. Utiliza el decodificador AVIF integrado en tu navegador y HTML5 canvas, sin contactar a ningún servidor externo."],
      ["¿Puedo cambiar el tamaño de la imagen después de convertirla?", "Sí. Abre Redimensionar imagen en píxeles si necesitas medidas exactas para un blog o formulario."],
      ["¿Por qué mi navegador dice que no puede abrir un archivo AVIF?", "Asegúrate de usar una versión actualizada de Chrome, Edge, Firefox o Safari (16+), ya que todos incluyen decodificación nativa de AVIF."]
    ],
    conclusion: "No vuelvas a quedarte bloqueado con una descarga .avif que no abre. Convierte cualquier imagen AVIF a JPG universal en privado con el Conversor AVIF a JPG de Quicktoolls."
  },
  "resize-photos-for-websites-without-losing-quality": {
    title: "Cómo redimensionar fotos para web sin perder calidad",
    meta: "Descubre las medidas en píxeles y formatos ideales (WebP, JPG, PNG) para redimensionar fotos, acelerar tu web y mejorar Core Web Vitals.",
    intro: "Subir una foto original de 4000×3000 desde el móvil directo a un blog o tienda online puede añadir 4 MB innecesarios a una sola página, perjudicando los Core Web Vitals (LCP) de Google y las conversiones móviles. Redimensionar al ancho máximo real de tu diseño mantiene las fotos nítidas con una fracción del peso.",
    sections: [
      {
        h2: "Dimensiones en píxeles recomendadas para usos web habituales",
        table: {
          headers: ["Ubicación", "Ancho recomendado", "Relación de aspecto", "Mejor formato"],
          rows: [
            ["Banner hero de ancho completo", "1600–1920 px", "16:9", "WebP o JPG (80–85 %)"],
            ["Imagen dentro de artículo de blog", "1200 px", "16:9 o 4:3", "WebP o JPG (82 %)"],
            ["Foto de producto de e-commerce", "1000–1200 px", "1:1", "WebP o JPG (85 %)"],
            ["Open Graph / vista previa social", "1200 × 630 px", "1.91:1", "JPG o PNG"],
            ["Avatar / foto de perfil", "400 × 400 px", "1:1", "WebP o PNG"]
          ]
        }
      },
      {
        h2: "3 reglas para redimensionar con nitidez y sin distorsión",
        p: [
          "1. Conserva siempre la proporción: nunca fuerces una foto 4:3 en una caja 16:9 estirando píxeles; recórtala primero si necesitas otra relación de aspecto.",
          "2. Nunca amplíes imágenes pequeñas: agrandar una miniatura de 400 px a 1200 px solo produce bordes borrosos y archivos más pesados.",
          "3. Redimensiona una sola vez desde el original: guardar repetidamente un JPEG vuelve a aplicar artefactos de compresión cada vez."
        ]
      },
      {
        h2: "Paso a paso: redimensiona imágenes en píxeles localmente",
        steps: [
          "Abre Redimensionar imagen por píxeles de Quicktoolls y arrastra tu foto original.",
          "Introduce tu Ancho máximo objetivo (p. ej., 1200) y deja Alto máximo vacío para escalar proporcionalmente o define un marco delimitador.",
          "Elige el Formato de salida (WebP para webs más rápidas, JPG para fotos universales, PNG para gráficos nítidos de interfaz) y ajusta la Calidad.",
          "Haz clic en Redimensionar imagen para ver las dimensiones y el tamaño exactos y descarga el archivo final."
        ]
      }
    ],
    faq: [
      ["¿Qué pasa si ingreso el ancho pero dejo el alto vacío?", "Quicktoolls calcula automáticamente el alto proporcional exacto para que tu foto nunca se estire."],
      ["¿La herramienta agrandará una foto más pequeña que mi ancho objetivo?", "No. Nunca amplía imágenes más pequeñas, evitando resultados borrosos o pixelados."],
      ["¿Debo elegir WebP, JPG o PNG para mi sitio web?", "Usa WebP (80–85 % de calidad) para la mayoría de fotos web: suele pesar un 25–35 % menos que JPG con igual calidad visual. Reserva PNG para iconos nítidos o capturas que exijan bordes sin pérdida."],
      ["¿Se suben mis imágenes a algún servidor?", "No. El redimensionado se realiza localmente en el canvas de tu navegador."]
    ],
    conclusion: "Imágenes más ligeras significan mejor posicionamiento y usuarios más satisfechos. Redimensiona tus fotos con precisión en píxeles usando Redimensionar imagen por píxeles de Quicktoolls."
  },
  "how-to-watermark-photos-before-posting-online": {
    title: "Cómo poner marca de agua a fotos antes de publicarlas",
    meta: "Añade marcas de agua de texto limpias y sutiles a tus fotos para portafolios, tiendas Etsy o inmobiliarias, gratis y en privado en tu navegador.",
    intro: "Tanto si compartes pruebas con clientes, publicas productos artesanales en Etsy o subes fotos de propiedades, una marca de agua sutil protege tu autoría sin arruinar la imagen. Aquí te mostramos cómo colocar marcas de agua profesionales de forma local sin instalar editores pesados.",
    sections: [
      {
        h2: "Dónde colocar una marca de agua para que funcione",
        p: [
          "Una marca de agua diminuta escondida en la esquina inferior se recorta en dos segundos. Al contrario, un cartel opaco brillante en el centro arruina la foto para compradores legítimos.",
          "El punto ideal es una marca de agua de texto semitransparente (20–35 % de opacidad) colocada ligeramente descentrada sobre un área con detalle o repetida suavemente en mosaico en pruebas para clientes."
        ]
      },
      {
        h2: "Paso a paso: añade una marca de agua de texto en tu navegador",
        steps: [
          "Abre Marca de agua para imágenes de Quicktoolls y selecciona tu foto.",
          "Escribe el nombre de tu marca, dominio (p. ej., © estudio.ejemplo) o «PRUEBA» en el campo de texto.",
          "Ajusta el tamaño de fuente, la opacidad (empieza entre 25 y 35 %), el color y la posición (esquina, centro o mosaico) observando la vista previa en vivo.",
          "Haz clic en Aplicar marca de agua y descargar para guardar una copia protegida manteniendo intacta la original."
        ]
      },
      {
        h2: "Ajustes de marca de agua según el uso",
        table: {
          headers: ["Caso de uso", "Opacidad", "Ubicación", "Texto recomendado"],
          rows: [
            ["Fotos de portafolio / blog", "20–30 %", "Abajo a la derecha (con margen)", "© TuMarca.com"],
            ["Pruebas para clientes", "30–40 %", "Centro o mosaico", "PRUEBA — NO IMPRIMIR"],
            ["Inmobiliaria / anuncios", "25–35 %", "Centro inferior", "Nombre de agencia"],
            ["Vista previa de descargas digitales", "35–45 %", "Diagonal / mosaico", "SOLO VISTA PREVIA"]
          ]
        }
      }
    ],
    faq: [
      ["¿Poner marca de agua modifica mi foto original?", "No. Tu navegador exporta una nueva imagen con marca de agua y nunca sobrescribe el archivo original."],
      ["¿Conviene usar texto blanco o negro para la marca de agua?", "El texto blanco con 25–35 % de opacidad funciona muy bien sobre fondos oscuros o variados; el texto oscuro rinde mejor sobre cielos claros o fondos blancos de estudio."],
      ["¿También puedo poner marca de agua a un documento PDF?", "Sí. Usa Añadir marca de agua a PDF de Quicktoolls para documentos PDF de varias páginas (con soporte Unicode y árabe)."],
      ["¿Se suben mis fotos a un servidor?", "No. Todo se dibuja localmente en tu navegador."]
    ],
    conclusion: "Protege tus fotografías y fotos de producto antes de publicarlas. Añade una marca de agua limpia y personalizada en segundos con Marca de agua para imágenes de Quicktoolls."
  },
  "embed-images-as-base64-data-uri-when-to-use": {
    title: "Imagen a Base64 Data URI: cuándo usarlo (y cuándo no)",
    meta: "Aprende a convertir imágenes a Base64 Data URI para HTML y CSS, el costo del 33 % de tamaño y cuándo incrustarlas realmente acelera tu web.",
    intro: "Convertir una imagen en un Base64 Data URI te permite incrustarla directamente dentro de una etiqueta HTML <img> o un CSS background-image, eliminando una petición de red extra. En iconos diminutos de interfaz puede acelerar el renderizado; en fotos grandes, infla tu hoja de estilos y arruina el caché. Conocer el límite ahorra milisegundos reales.",
    sections: [
      {
        h2: "Cómo funciona un Base64 Data URI",
        p: [
          "Un Data URI codifica los bytes binarios de una imagen en caracteres ASCII imprimibles precedidos por un tipo MIME, como data:image/png;base64,iVBORw0KGgo.... Como el navegador ya recibe los bytes dentro de la respuesta HTML o CSS, dibuja la imagen al instante sin un segundo viaje HTTP.",
          "La contrapartida: la codificación Base64 aumenta el tamaño del payload en aproximadamente un 33 % (3 bytes binarios pasan a ser 4 caracteres ASCII), y las imágenes incrustadas no pueden almacenarse en caché de forma independiente del archivo HTML o CSS."
        ]
      },
      {
        h2: "Cuándo incrustar en línea vs. servir archivos de imagen normales",
        table: {
          headers: ["Tipo de recurso", "Tamaño típico", "¿Usar Base64 Data URI?", "Por qué"],
          rows: [
            ["Iconos diminutos de UI / viñetas", "< 2 KB", "Sí (buen caso)", "Evita la sobrecarga de una petición extra"],
            ["Informes o correos HTML en un archivo", "< 20 KB", "Sí", "Autocontenido sin enlaces rotos"],
            ["Banners hero y fotografías", "> 20 KB", "No", "Infla el HTML/CSS y rompe el caché del navegador"],
            ["Logotipos vectoriales", "Cualquiera", "Mejor <svg> en línea", "Más ligero y nítido que un PNG en Base64"]
          ]
        }
      },
      {
        h2: "Paso a paso: genera fragmentos HTML y CSS listos para pegar",
        steps: [
          "Abre el Conversor de Imagen a Base64 de Quicktoolls y arrastra tu icono o imagen pequeña (hasta 10 MB).",
          "Compara el tamaño original exacto del archivo frente al tamaño del texto Base64 calculado automáticamente.",
          "Copia el Data URI completo, la cadena Base64 sin prefijo o los fragmentos listos para pegar de CSS background-image y HTML <img>.",
          "¿Necesitas inspeccionar una cadena Base64 existente? Pégala en el panel inferior Data URI → imagen para previsualizar y descargar el archivo decodificado."
        ]
      }
    ],
    faq: [
      ["¿Por qué Base64 pesa aproximadamente un 33 % más que la imagen original?", "Base64 representa cada 3 bytes (24 bits) de datos binarios como 4 caracteres ASCII (6 bits cada uno), lo que produce una expansión de 4:3 (~33,3 %) antes de gzip o Brotli."],
      ["¿Funciona Base64 en firmas de correo HTML?", "Algunos clientes de correo (como Gmail web) bloquean los esquemas data: por motivos de seguridad. Pruébalo en tu cliente destino o aloja los logotipos públicos por HTTPS."],
      ["¿Puedo decodificar un Base64 Data URI de vuelta a PNG o JPG?", "Sí. Pega cualquier cadena data:image/...;base64,... en el panel inferior del Conversor de Imagen a Base64 para previsualizarla y descargarla con la extensión correcta."],
      ["¿Se sube mi imagen para convertirla?", "No. La conversión utiliza la API local FileReader de tu navegador."]
    ],
    conclusion: "¿Necesitas un Data URI rápido para HTML o CSS, o quieres inspeccionar una imagen codificada? Usa el Conversor de Imagen a Base64 de Quicktoolls localmente en tu navegador."
  },
  "decode-and-inspect-jwt-tokens-safely": {
    title: "Cómo decodificar e inspeccionar tokens JWT con seguridad",
    meta: "Decodifica encabezados, payloads y claims exp/nbf/iat de JSON Web Tokens en tu navegador y evita errores críticos de seguridad en JWT.",
    intro: "Cuando una API devuelve de repente 401 Unauthorized, inspeccionar el JSON Web Token (JWT) suele revelar la causa en segundos: un claim exp caducado, una audiencia aud distinta o un permiso faltante. Como los payloads JWT solo están codificados en Base64URL —no cifrados—, debes decodificarlos siempre localmente en tu navegador y nunca pegar secretos de producción en un servidor remoto.",
    sections: [
      {
        h2: "Anatomía de un JSON Web Token (Header.Payload.Signature)",
        p: [
          "Un JWT firmado estándar (JWS) consta de tres segmentos codificados en Base64URL separados por puntos: el Header (que indica alg y typ), el Payload (con claims registrados como iss, sub, aud, exp, nbf, iat más claims personalizados) y la Signature (que verifica criptográficamente la integridad).",
          "Un token cifrado (JWE) tiene cinco segmentos separados por puntos y no puede leerse sin la clave de descifrado."
        ]
      },
      {
        h2: "Paso a paso: inspecciona un JWT localmente sin subirlo",
        steps: [
          "Abre el Decodificador JWT de Quicktoolls y pega tu token (con o sin el prefijo «Bearer »).",
          "Revisa los bloques JSON formateados del Header y el Payload y usa Copiar header o Copiar payload si lo necesitas.",
          "Consulta la tabla de claims registrados: las marcas de tiempo de exp, nbf e iat se convierten automáticamente a fechas legibles ISO 8601 en UTC, marcando tokens caducados o aún no activos.",
          "Presta atención a la advertencia roja alg: 'none', que señala un token sin firma e inseguro."
        ]
      },
      {
        h2: "Claims registrados habituales en JWT explicados",
        table: {
          headers: ["Claim", "Significado", "Consejo de depuración"],
          rows: [
            ["exp", "Expiration Time (segundos Unix)", "Compáralo con la hora UTC actual; el desfase de reloj provoca 401"],
            ["nbf", "Not Before (segundos Unix)", "El token no es válido hasta que pase esta marca de tiempo"],
            ["iat", "Issued At (segundos Unix)", "Útil para comprobar la antigüedad del token y su renovación"],
            ["iss / aud", "Issuer / Audience", "Deben coincidir exactamente con tu proveedor de auth e ID de API"],
            ["sub", "Subject (ID de usuario)", "Identifica al usuario autenticado o cuenta de servicio"]
          ]
        }
      },
      {
        h2: "Recordatorio crítico de seguridad: decodificar no es verificar",
        p: [
          "Cualquiera puede decodificar el header y el payload de un JWT, y cualquiera puede falsificar un payload sin firmar. Un decodificador en el navegador solo demuestra que el token es legible estructuralmente. Tu backend debe verificar siempre la firma criptográfica con tu secreto confiable o clave pública JWKS, y rechazar explícitamente alg: 'none'."
        ]
      }
    ],
    faq: [
      ["¿Es seguro pegar un JWT en el Decodificador JWT de Quicktoolls?", "La decodificación se ejecuta 100 % en JavaScript local sin peticiones de red. Aun así, como buena práctica de seguridad conviene usar tokens de pruebas o caducados en lugar de tokens admin activos de producción en cualquier web."],
      ["¿Por qué mi JWT tiene 5 partes separadas por puntos en vez de 3?", "Un token de 5 partes es un token cifrado JWE (JSON Web Encryption) y no un JWS firmado, por lo que su payload está cifrado y no puede leerse sin la clave privada."],
      ["¿Por qué exp muestra segundos en lugar de milisegundos?", "La especificación RFC 7519 define los valores NumericDate (exp, nbf, iat) en segundos Unix desde 1970-01-01T00:00:00Z, no en milisegundos de JavaScript."],
      ["¿Esta herramienta puede verificar mi firma HMAC o RSA?", "No. La verificación de firma requiere tu secreto privado o endpoint JWKS y debe ejecutarse en tu backend o suite de pruebas local."]
    ],
    conclusion: "Depura cabeceras de autenticación más rápido sin exponer tokens en servidores de terceros. Pega tu token en el Decodificador JWT de Quicktoolls para inspeccionarlo localmente al instante."
  },
  "javascript-regex-cheat-sheet-with-examples": {
    title: "Guía rápida de Regex en JavaScript con ejemplos prácticos",
    meta: "Domina las expresiones regulares en JavaScript con ejemplos reales de emails, URL, grupos de captura y banderas (g, i, m, s, u) probándolas en vivo.",
    intro: "Las expresiones regulares pueden convertir 40 líneas frágiles de cortes de texto en un solo patrón limpio, o romper casos límite en silencio si falla una sola bandera. Esta guía práctica de regex en JavaScript reúne los patrones que los desarrolladores usan a diario, junto con consejos para probarlos en vivo.",
    sections: [
      {
        h2: "Banderas esenciales de Regex en JavaScript",
        table: {
          headers: ["Bandera", "Nombre", "Qué cambia"],
          rows: [
            ["g", "Global", "Encuentra todas las coincidencias en lugar de detenerse en la primera"],
            ["i", "Sin distinción de mayúsculas", "Coincide con A y a de manera idéntica"],
            ["m", "Multilínea", "^ y $ coinciden con el inicio/fin de cada línea, no solo de toda la cadena"],
            ["s", "dotAll", "Permite que . coincida con saltos de línea (\\n)"],
            ["u", "Unicode", "Habilita escapes de propiedades Unicode (\\p{L}) y pares sustitutos de emojis"]
          ]
        }
      },
      {
        h2: "6 patrones Regex de JavaScript listos para copiar",
        steps: [
          "Fecha ISO (YYYY-MM-DD): (?<year>\\d{4})-(?<month>0[1-9]|1[0-2])-(?<day>0[1-9]|[12]\\d|3[01]) — usa grupos de captura con nombre.",
          "Validación de slug de URL: ^[a-z0-9]+(?:-[a-z0-9]+)*$ — garantiza minúsculas, dígitos y guiones simples.",
          "Color Hex (#RGB o #RRGGBB): ^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$.",
          "Extraer todos los hashtags (compatible con Unicode usando bandera u): #[\\p{L}\\p{N}_]+.",
          "Validación básica de email: ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$ (deja la verificación completa de entrega para el correo de confirmación).",
          "Palabras duplicadas seguidas: \\b(\\w+)\\s+\\1\\b (con banderas gi) — detecta errores como «el el»."
        ]
      },
      {
        h2: "Paso a paso: prueba patrones con seguridad antes de publicar",
        p: [
          "Abre el Probador de Regex de Quicktoolls, escribe tu patrón, activa las banderas exactas (g, i, m, s, u) y pega texto de prueba realista de varias líneas. Las coincidencias se resaltan en tiempo real y tanto los grupos numerados ($1, $2) como los nombrados aparecen en una tabla clara para validar índices antes de llevar el código a producción."
        ]
      },
      {
        h2: "Cómo evitar el backtracking catastrófico (ReDoS)",
        p: [
          "Nunca anides cuantificadores ambiguos como (a+)+$ sobre entradas de usuarios no confiables: una sola cadena malformada puede congelar el event loop de Node.js. Prefiere clases de caracteres explícitas como [^\\s@]+ y mantén los patrones anclados."
        ]
      }
    ],
    faq: [
      ["¿Por qué mi regex solo coincide una vez cuando desmarco la bandera g?", "Sin la bandera global (g), RegExp.exec() en JavaScript se detiene tras la primera coincidencia, replicando el comportamiento real de String.prototype.match() en JS."],
      ["¿Cuándo debo activar la bandera u (Unicode)?", "Activa siempre u al trabajar con alfabetos no latinos (árabe, hindi, CJK), letras acentuadas o emojis; sin u, JavaScript divide los emojis de 4 bytes en dos unidades UTF-16."],
      ["¿El Probador de Regex de Quicktoolls usa el mismo motor que mi navegador?", "Sí. Utiliza el motor RegExp nativo de JavaScript de tu navegador, por lo que la sintaxis y los grupos con nombre coinciden con el comportamiento real de JS."],
      ["¿Se envían mis textos de prueba a un servidor?", "No. Todo se ejecuta localmente dentro de tu navegador."]
    ],
    conclusion: "Verifica cada grupo de captura y caso límite antes de hacer commit. Prueba tus patrones en vivo con el Probador de Regex de Quicktoolls."
  },
  "unix-timestamp-seconds-vs-milliseconds-guide": {
    title: "Timestamp Unix: segundos vs. milisegundos explicados",
    meta: "Corrige errores de fechas en 1970 o el año 56000 entendiendo segundos Unix (10 dígitos) vs. milisegundos JS (13 dígitos), UTC e ISO 8601.",
    intro: "Si tu aplicación mostró alguna vez la fecha de registro de un usuario como 20 de enero de 1970 —o el año 56.942— te topaste con la clásica confusión de unidades en timestamps Unix. Los segundos (10 dígitos) y los milisegundos (13 dígitos) se parecen demasiado en los logs JSON, pero mezclarlos rompe expiraciones, gráficos y tokens JWT.",
    sections: [
      {
        h2: "Segundos vs. milisegundos en lenguajes y API populares",
        table: {
          headers: ["Plataforma / Estándar", "Unidad por defecto", "Ejemplo (2026-11-30T12:00:00Z)", "Dígitos"],
          rows: [
            ["JavaScript (Date.now())", "Milisegundos", "1796040000000", "13 dígitos"],
            ["Java / Kotlin (System.currentTimeMillis)", "Milisegundos", "1796040000000", "13 dígitos"],
            ["Python (time.time()) / PHP / Go", "Segundos", "1796040000", "10 dígitos"],
            ["JWT (exp, iat, nbf) y API de Stripe", "Segundos", "1796040000", "10 dígitos"],
            ["PostgreSQL / MySQL UNIX_TIMESTAMP()", "Segundos", "1796040000", "10 dígitos"]
          ]
        }
      },
      {
        h2: "Por qué pasar segundos a new Date() muestra enero de 1970",
        p: [
          "new Date(valor) en JavaScript espera milisegundos. Si pasas un timestamp Unix de 10 dígitos como 1796040000 directo a new Date(1796040000), JavaScript lo interpreta como 1.790 millones de milisegundos (~20,7 días después del 1 de enero de 1970). Multiplicar por 1000 lo corrige de inmediato: new Date(ts * 1000)."
        ]
      },
      {
        h2: "Paso a paso: convierte cualquier timestamp epoch o fecha ISO",
        steps: [
          "Abre el Conversor de Timestamp Unix de Quicktoolls y pega cualquier valor de 10 dígitos, 13 dígitos, negativo (anterior a 1970) o fecha ISO 8601.",
          "Deja Unidad en Detección automática o fuerza Segundos o Milisegundos (muy útil para fechas históricas cercanas a 1970).",
          "Consulta a la vez los segundos Unix, milisegundos Unix, ISO 8601 (UTC), hora UTC, hora local y tiempo relativo.",
          "Haz clic en Usar hora actual para obtener un valor epoch nuevo o en Copiar todo para pegarlo en un reporte de error."
        ]
      }
    ],
    faq: [
      ["¿Qué es un timestamp Unix negativo?", "Un timestamp Unix negativo representa una fecha anterior al 1 de enero de 1970 UTC; por ejemplo, -86400 segundos corresponde al 31 de diciembre de 1969 a las 00:00:00 UTC."],
      ["¿Afectan las zonas horarias o el horario de verano a los timestamps Unix?", "No. Un timestamp epoch Unix siempre se cuenta en UTC. Las zonas horarias solo se aplican al formatear esa marca de tiempo para un lector humano."],
      ["¿Qué es el problema del año 2038?", "Los enteros con signo de 32 bits se desbordan en 2.147.483.647 (19 de enero de 2038 UTC). Los sistemas modernos de 64 bits y los números IEEE-754 de JavaScript manejan fechas miles de años después de 2038 sin problema."],
      ["¿Quicktoolls convierte los timestamps localmente?", "Sí. Todo el análisis de fechas y formato de zonas horarias se ejecuta localmente en tu navegador."]
    ],
    conclusion: "Inspecciona cualquier valor epoch en segundos, milisegundos, UTC y hora local sin escribir código desechable en consola: abre el Conversor de Timestamp Unix de Quicktoolls."
  },
  "how-to-format-sql-queries-for-readability": {
    title: "Cómo formatear consultas SQL para revisiones limpias",
    meta: "Convierte consultas SQL en una sola línea en cláusulas legibles e indentadas, preservando cadenas, comentarios y operadores en tu navegador.",
    intro: "Una consulta SQL de 600 caracteres en una sola línea copiada de un log de ORM o panel analítico es casi imposible de depurar: un OR mal ubicado o una condición JOIN equivocada puede duplicar tus cifras de ingresos sin avisar. Formatear SQL de manera consistente hace que los errores lógicos salten a la vista al depurar y revisar código.",
    sections: [
      {
        h2: "5 hábitos de formato SQL que aplican los ingenieros senior",
        steps: [
          "Escribe en mayúsculas las palabras clave SQL (SELECT, FROM, LEFT JOIN, WHERE, GROUP BY, ORDER BY) y mantén nombres de tablas y columnas en minúsculas o snake_case.",
          "Inicia cada cláusula principal (SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT) en su propia línea.",
          "Indenta las continuaciones booleanas (AND, OR, ON) un nivel debajo de WHERE y JOIN para leer los filtros de un vistazo.",
          "Usa alias de tabla descriptivos (u para users, o para orders —nunca a, b, c) y califica las columnas en joins de varias tablas.",
          "Mantén intactos los literales de texto y comentarios: nunca ejecutes buscar y reemplazar a ciegas sobre SQL sin analizar."
        ]
      },
      {
        h2: "Antes y después: por qué formatear detecta errores",
        table: {
          headers: ["Consulta de log sin formato", "Estructura formateada legible"],
          rows: [
            ["Difícil notar paréntesis faltantes alrededor de OR", "Cada AND/OR queda indentado en su propia línea"],
            ["Condiciones JOIN enterradas a mitad de línea", "LEFT JOIN y ON claramente alineados"],
            ["Los diffs muestran toda la consulta modificada", "Los diffs por línea resaltan solo el filtro editado"]
          ]
        }
      },
      {
        h2: "Paso a paso: formatea consultas SQL en privado",
        p: [
          "Abre el Formateador SQL de Quicktoolls, pega tu consulta desde los logs de la app o psql y haz clic en Formatear SQL. El formateador basado en lexer preserva cadenas entre comillas ('a = b'), comentarios de línea --, comentarios de bloque /* */ y operadores multicarácter (!=, <>, <=, >=, ::), y te permite Copiar resultado o Descargar un archivo .sql, todo en local para que tus esquemas nunca salgan de tu equipo."
        ]
      }
    ],
    faq: [
      ["¿El formateador SQL altera el texto dentro de comillas simples?", "No. Tokeniza por separado los literales de cadena, identificadores con comillas dobles, identificadores entre corchetes y comentarios SQL para dejar su contenido intacto."],
      ["¿Rompe los casts :: de PostgreSQL o los operadores !=?", "No. Los operadores multicarácter como !=, <>, <=, >=, :=, => y :: se preservan limpiamente."],
      ["¿Mi consulta de base de datos se sube a un servidor?", "No. El formateo ocurre localmente en tu navegador, así que los nombres de tablas privadas y credenciales nunca se transmiten."],
      ["¿Valida el SQL contra el esquema específico de mi base de datos?", "Formatea la sintaxis SQL para mejorar su legibilidad; ejecuta siempre EXPLAIN o prueba tus consultas en un entorno de staging para validar esquema y rendimiento."]
    ],
    conclusion: "Haz que tu próxima consulta sea más fácil de leer, depurar y revisar. Pega cualquier consulta sin formato en el Formateador SQL de Quicktoolls para ordenarla al instante en local."
  },
  "minify-css-and-html-for-faster-page-loads": {
    title: "Cómo minificar CSS y HTML para cargar páginas más rápido",
    meta: "Reduce el peso de CSS y HTML sin romper calc(), .card :hover, <script> ni espacios en línea para mejorar tus Core Web Vitals.",
    intro: "Cada kilobyte de CSS que bloquea el renderizado retrasa el First Contentful Paint (FCP) y el Largest Contentful Paint (LCP), sobre todo en redes móviles. Minificar CSS y HTML elimina comentarios, sangrías y puntos y coma redundantes, reduciendo a menudo un 15–35 % del tamaño bruto incluso antes de aplicar gzip o Brotli.",
    sections: [
      {
        h2: "Qué elimina y qué preserva una minificación segura de CSS y HTML",
        table: {
          headers: ["Elemento de código", "Acción al minificar", "Por qué importa"],
          rows: [
            ["/* Comentarios CSS */ y <!-- Comentarios HTML -->", "Se eliminan (mantiene <!--[if]>)", "Sin efecto en ejecución; ahorro puro de bytes"],
            ["Espacios alrededor de { } ; , en CSS", "Se eliminan", "Salida compacta sin alterar la cascada"],
            ["Espacio antes de : en selectores (.card :hover)", "¡Se preserva!", "Quitarlo convierte un :hover descendiente en .card:hover"],
            ["Espacios dentro de calc(100% - 20px)", "¡Se preservan!", "CSS calc() exige espacios alrededor de + y -"],
            ["<script>, <style>, <pre>, <textarea>", "Se preservan intactos", "Evita romper sintaxis JS o bloques de código"],
            ["Espacio entre <b>Hello</b> <i>world</i>", "Se preserva como 1 espacio", "Evita que las palabras se peguen en Helloworld"]
          ]
        }
      },
      {
        h2: "Paso a paso: minifica hojas de estilo y marcado localmente",
        steps: [
          "Abre el Minificador CSS (para hojas de estilo) o el Minificador HTML (para fragmentos de marcado) de Quicktoolls.",
          "Pega tu código fuente y haz clic en Minificar CSS o Minificar HTML.",
          "Revisa el ahorro exacto en bytes (antes → después y porcentaje reducido) en la barra de estado.",
          "Haz clic en Copiar resultado o Descargar para guardar tu archivo .css o .html minificado."
        ]
      },
      {
        h2: "¿Sigue haciendo falta minificar si tu servidor usa Brotli o Gzip?",
        p: [
          "Sí. Aunque Brotli y Gzip comprimen muy bien los espacios repetidos, minificar antes aporta igualmente un 5–15 % adicional de ahorro en bytes transferidos y reduce el tiempo de análisis del navegador en CPU móviles menos potentes."
        ]
      }
    ],
    faq: [
      ["¿El Minificador CSS de Quicktoolls rompe los space toggles como --x: ;?", "No. El minificador basado en máquina de estados preserva los toggles de espacio entre : y ;, así como las cadenas entre comillas y valores url(...)."],
      ["¿El Minificador HTML rompe JavaScript incrustado dentro de etiquetas <script>?", "No. Las etiquetas de texto sin procesar (<script>, <style>, <pre>, <code> y <textarea>) se conservan exactamente tal cual."],
      ["¿Debo editar directamente los archivos minificados después?", "No. Mantén siempre tus archivos fuente legibles en Git y trata la salida minificada como un artefacto de despliegue."],
      ["¿Se suben mis hojas de estilo o plantillas a un servidor?", "No. Ambos minificadores funcionan completamente sin conexión en tu navegador."]
    ],
    conclusion: "Recorta bytes innecesarios de tus hojas de estilo y plantillas con total seguridad. Prueba el Minificador CSS y el Minificador HTML de Quicktoolls directo en tu navegador."
  },
  "base64-encoding-explained-for-developers": {
    title: "Codificación Base64 explicada: UTF-8, URL-Safe y usos",
    meta: "Entiende cómo funciona Base64, la diferencia con Base64URL en JWT y URL, el manejo de UTF-8 y por qué Base64 no es cifrado.",
    intro: "Base64 aparece en todas partes en desarrollo web: cabeceras HTTP Basic Auth, segmentos de JWT, secretos de Kubernetes, adjuntos de correo (MIME) y Data URI en línea. Sin embargo, también es una de las codificaciones más malinterpretadas, sobre todo en torno a texto Unicode y seguridad.",
    sections: [
      {
        h2: "Qué hace realmente Base64 (y por qué NO es cifrado)",
        p: [
          "Base64 traduce bytes binarios arbitrarios a 64 caracteres ASCII imprimibles y seguros (A–Z, a–z, 0–9, +, / más relleno =) para que los datos binarios sobrevivan a protocolos solo de texto como JSON, cabeceras HTTP y correo SMTP.",
          "Base64 no ofrece confidencialidad alguna: cualquiera puede revertirlo al instante sin clave. Nunca uses Base64 para «ocultar» contraseñas ni claves de API."
        ]
      },
      {
        h2: "Base64 estándar vs. Base64URL",
        table: {
          headers: ["Variante", "Caracteres 62 y 63", "Relleno (=)", "Dónde se usa"],
          rows: [
            ["Base64 estándar (RFC 4648 §4)", "+ y /", "Generalmente obligatorio", "HTTP Basic Auth, correo MIME, Data URI, K8s Secrets"],
            ["Base64URL (RFC 4648 §5)", "- y _", "Suele omitirse", "Headers y payloads JWT, OAuth PKCE, parámetros URL"]
          ]
        }
      },
      {
        h2: "Por qué btoa() de JavaScript falla con emojis y texto árabe",
        p: [
          "La función btoa() del navegador solo admite caracteres Latin-1 (0–255) y lanza InvalidCharacterError con emojis, árabe, hindi o texto CJK. La codificación correcta convierte primero la cadena a bytes UTF-8 con TextEncoder, algo que Codificar y Decodificar Base64 de Quicktoolls gestiona automáticamente."
        ]
      },
      {
        h2: "Paso a paso: codifica o decodifica UTF-8 y Base64URL localmente",
        steps: [
          "Abre Codificar y Decodificar Base64 de Quicktoolls y elige Base64 estándar o Base64 seguro para URL.",
          "Escribe o pega texto UTF-8 (incluidos alfabetos no latinos o JSON) en el panel Codificar, o pega Base64 en el panel Decodificar.",
          "Copia el resultado en vivo o detecta de inmediato caracteres malformados y secuencias de bytes UTF-8 inválidas."
        ]
      }
    ],
    faq: [
      ["¿Base64 hace que mi texto sea más pequeño o lo comprime?", "No. Base64 expande los datos cerca de un 33 % porque cada 3 bytes binarios pasan a ser 4 caracteres ASCII."],
      ["¿Por qué algunas cadenas Base64 terminan en = o ==?", "El carácter = rellena el bloque final de 4 caracteres cuando la longitud en bytes no es múltiplo de 3. Base64URL suele omitir ese relleno."],
      ["¿Es seguro usar Base64 para guardar contraseñas?", "Nunca. Las contraseñas deben procesarse con un algoritmo de hash lento y con sal (Argon2id, bcrypt o scrypt), jamás con Base64."],
      ["¿Quicktoolls envía mis cadenas Base64 a un servidor?", "No. La codificación y decodificación se ejecutan 100 % localmente en tu navegador."]
    ],
    conclusion: "Codifica texto UTF-8 o decodifica cadenas Base64 y Base64URL limpiamente y sin subir datos con Codificar y Decodificar Base64 de Quicktoolls."
  },
  "seo-url-slug-best-practices-guide": {
    title: "Buenas prácticas de slugs URL para SEO que posicionan",
    meta: "Aprende a crear slugs URL limpios y legibles: guiones vs. guiones bajos, longitud ideal, palabras vacías y transliteración de acentos.",
    intro: "Un slug de URL limpio le dice tanto a los lectores como a Google de qué trata una página incluso antes de hacer clic. Los slugs desordenados llenos de mayúsculas, IDs aleatorios, guiones bajos o titulares de 18 palabras generan desconfianza en los resultados de búsqueda y se rompen al compartirlos. Seguir unas reglas simples mejora cada página.",
    sections: [
      {
        h2: "7 reglas para slugs URL con buen rendimiento SEO",
        steps: [
          "Usa guiones (-), no guiones bajos (_): Google recomienda expresamente los guiones como separadores de palabras para interpretar cada término con claridad.",
          "Mantén todo en minúsculas y dígitos: los servidores web en Linux distinguen mayúsculas y minúsculas, y las URL mixtas provocan problemas de contenido duplicado.",
          "Haz slugs cortos (3–6 palabras descriptivas, idealmente menos de 60 caracteres) para que se muestren completos en los resultados de búsqueda.",
          "Incluye el tema principal de forma natural, sin repetir palabras clave de manera forzada.",
          "Elimina palabras vacías innecesarias («un», «el», «de», «en») cuando no cambien el sentido, manteniendo una lectura natural.",
          "Translitera acentos y caracteres especiales (é → e, ñ → n, ß → ss, ø → o) para lograr URL ASCII limpias que no se conviertan en cadenas %C3%A9 al pegarlas.",
          "Evita incluir años en slugs atemporales (usa /guia-slugs-url-seo/ en vez de /guia-slugs-url-seo-2026/) para actualizar el contenido sin redirecciones 301."
        ]
      },
      {
        h2: "Slugs URL buenos vs. malos",
        table: {
          headers: ["Título del artículo", "Slug débil", "Slug SEO limpio"],
          rows: [
            ["10 formas de acelerar tu sitio", "/10_Formas_De_Acelerar_Tu_Sitio_2026/", "/acelerar-tu-sitio/"],
            ["Guía de Café y Straße", "/caf%C3%A9-y-stra%C3%9Fe/", "/guia-cafe-strasse/"],
            ["Cómo calcular cuotas de un préstamo", "/post?id=4821", "/calcular-cuotas-prestamo/"]
          ]
        }
      },
      {
        h2: "Paso a paso: genera slugs limpios automáticamente",
        p: [
          "Abre el Generador de Slugs URL de Quicktoolls, pega tu titular, activa opcionalmente Eliminar palabras vacías y Solo ASCII (transliterar acentos), define una longitud máxima si lo necesitas (corta limpiamente al final de palabra sin partir términos a la mitad) y haz clic en Copiar slug."
        ]
      }
    ],
    faq: [
      ["¿Debo cambiar slugs URL existentes que ya posicionan en Google?", "Evita cambiar URL activas que ya reciben tráfico salvo que sea imprescindible. Si debes renombrar un slug, configura siempre una redirección 301 permanente de la URL antigua a la nueva."],
      ["¿Los guiones son realmente mejores que los guiones bajos para SEO?", "Sí. La documentación oficial de estructura de URL de Google aconseja usar guiones (-) en lugar de guiones bajos (_) para separar palabras."],
      ["¿Debo quitar las palabras vacías de todas las URL?", "Solo cuando el slug siga siendo claro. Quitar «los» en «mejores-molinos-cafe» ayuda; quitar «sin» en «firmar-pdf-sin-imprimir» arruinaría el significado."],
      ["¿El Generador de Slugs URL admite títulos en otros idiomas?", "Sí. Admite slugs Unicode de forma nativa (incluidos árabe y devanagari) y transliteración ASCII opcional para caracteres europeos como ñ, ß, ø, æ y ł."]
    ],
    conclusion: "Convierte cualquier titular en un enlace permanente limpio y amigable para buscadores en un segundo con el Generador de Slugs URL de Quicktoolls."
  },
  "compare-two-text-files-find-differences": {
    title: "Cómo comparar dos textos online y detectar cada cambio",
    meta: "Compara dos versiones de un contrato, artículo o archivo de configuración línea por línea y resalta cambios en privado desde tu navegador.",
    intro: "Cuando un cliente te devuelve un contrato «ligeramente editado» o un compañero ajusta un archivo de configuración sin control de cambios, revisar ambas versiones a simple vista casi siempre pasa por alto una cifra o una palabra alterada. Un comparador de texto en el navegador resalta cada adición y eliminación al instante.",
    sections: [
      {
        h2: "Cuándo te salva una comparación de texto línea por línea",
        p: [
          "Borradores legales y freelance: comprueba que la otra parte no modificó discretamente plazos de pago, límites de responsabilidad o fechas de entrega.",
          "Edición de contenidos y traducciones: visualiza exactamente qué ajustó un editor entre el borrador 1 y el borrador 2.",
          "Archivos de configuración y entorno: compara archivos .env o JSON de staging frente a producción localmente sin exponer secretos en un servicio en la nube."
        ]
      },
      {
        h2: "Paso a paso: realiza una comparación de texto privada",
        steps: [
          "Abre el Comparador de Textos (Diff) de Quicktoolls y pega el documento original en Texto original y la versión revisada en Texto modificado.",
          "Activa las opciones que necesites: Ignorar mayúsculas/minúsculas, Ignorar espacios extra (ideal si cambió la sangría) o Mostrar solo líneas modificadas para archivos largos.",
          "Haz clic en Comparar textos para ver adiciones (+) y eliminaciones (−) codificadas por color, con números de línea exactos y un resumen."
        ]
      },
      {
        h2: "Cómo elegir las opciones de comparación adecuadas",
        table: {
          headers: ["Escenario", "Ignorar mayúsculas", "Ignorar espacios extra", "Solo cambios"],
          rows: [
            ["Revisión legal / contratos", "Desactivado", "Desactivado", "Activado (en docs largos)"],
            ["Código o configuración JSON", "Desactivado", "Opcional", "Activado"],
            ["Textos de blog / ensayos", "Opcional", "Activado", "Desactivado (ver contexto)"]
          ]
        }
      }
    ],
    faq: [
      ["¿Se suben mis contratos privados o configuraciones para compararlos?", "No. El algoritmo diff se ejecuta íntegramente en la pestaña de tu navegador sin ninguna petición de red."],
      ["¿Puedo comparar documentos extensos de varias páginas?", "Sí. Activa Mostrar solo líneas modificadas para ir directo a los párrafos editados sin desplazarte por secciones idénticas."],
      ["¿Por qué todas las líneas aparecieron cambiadas si solo varió una palabra?", "Comprueba si una versión tiene espacios finales extra o sangría diferente: activar Ignorar espacios extra filtra el ruido de espacios en blanco."],
      ["¿Puedo limpiar texto desordenado antes de compararlo?", "Sí. Pasa ambos borradores por el Limpiador de Texto de Quicktoolls primero si alguno fue copiado desde un PDF."]
    ],
    conclusion: "No vuelvas a pasar por alto una edición oculta. Pega ambas versiones en el Comparador de Textos de Quicktoolls para resaltar cada diferencia en privado en segundos."
  },
  "clean-up-text-copied-from-pdf-or-word": {
    title: "Cómo limpiar texto copiado de un PDF o documento Word",
    meta: "Corrige saltos de línea rotos, espacios dobles, comillas tipográficas y etiquetas HTML sobrantes al copiar texto desde PDF, correos o Word.",
    intro: "Copiar un párrafo desde un PDF casi siempre deja un caos: saltos de línea forzados a mitad de cada frase, espacios dobles, comillas tipográficas inconsistentes y líneas vacías sueltas. Arreglarlo a mano con Retroceso lleva una eternidad, mientras que un limpiador de texto dedicado ordena una página entera en un clic.",
    sections: [
      {
        h2: "Por qué copiar y pegar desde un PDF rompe cada línea",
        p: [
          "A diferencia de Word o HTML, que guardan párrafos fluidos, los archivos PDF ubican cada línea de texto en coordenadas X/Y fijas de la página. Al copiar desde un visor PDF, se inserta un salto de línea duro al final de cada renglón visual, convirtiendo un solo párrafo en 12 fragmentos cortados."
        ]
      },
      {
        h2: "Errores comunes de copiar y pegar y cómo solucionarlos",
        table: {
          headers: ["Problema", "De dónde proviene", "Opción en Limpiador de Texto Quicktoolls"],
          rows: [
            ["Saltos de línea a mitad de frase", "Visores PDF y correos de texto plano", "Unir líneas cortadas"],
            ["Espacios dobles o triples", "Columnas PDF justificadas y OCR", "Colapsar espacios repetidos + Recortar cada línea"],
            ["Comillas curvas (“ ” ‘ ’) que rompen código/CSV", "Microsoft Word y Google Docs", "Enderezar comillas curvas"],
            ["Etiquetas <span> o <p> sueltas", "Páginas web y editores enriquecidos", "Eliminar etiquetas HTML"]
          ]
        }
      },
      {
        h2: "Paso a paso: limpia texto desordenado en segundos",
        steps: [
          "Abre el Limpiador de Texto de Quicktoolls y pega tu texto desordenado en el cuadro superior.",
          "Activa las reglas de limpieza que necesites (Recortar cada línea y Colapsar espacios repetidos vienen activas por defecto; añade Unir líneas cortadas para texto PDF o Enderezar comillas curvas para código).",
          "Revisa el texto limpio actualizándose en vivo en el cuadro de salida y haz clic en Copiar."
        ]
      }
    ],
    faq: [
      ["¿Unir líneas cortadas mezclará párrafos distintos?", "Las líneas en blanco entre párrafos funcionan como separadores; solo se unen los saltos simples dentro de un mismo párrafo para devolverle fluidez."],
      ["¿Por qué las comillas curvas provocan errores en JSON, SQL o CSV?", "Los lenguajes de programación y analizadores esperan comillas ASCII rectas (\" y '), no comillas tipográficas (“ y ”) insertadas por Word."],
      ["¿También puedo eliminar líneas duplicadas u ordenar una lista?", "Sí. Abre Herramientas de Líneas de Quicktoolls para ordenar alfabéticamente, quitar duplicados o añadir prefijos y sufijos."],
      ["¿El texto que pego se almacena o sube a algún lado?", "No. Toda la limpieza se ejecuta localmente en JavaScript dentro de tu navegador."]
    ],
    conclusion: "Deja de corregir saltos de línea de PDF a mano. Pega tu texto en el Limpiador de Texto de Quicktoolls y copia un texto impecable en segundos."
  },
  "how-compound-interest-works-with-examples": {
    title: "Cómo funciona el interés compuesto: fórmula y ejemplos",
    meta: "Descubre cómo el interés compuesto hace crecer tus ahorros e inversiones con ejemplos reales, capitalización mensual vs. anual y calculadora.",
    intro: "El interés compuesto es el interés que ganas no solo sobre tu depósito inicial, sino también sobre los intereses que ya acumulaste. A lo largo de 5, 10 o 30 años —ya sea en una cuenta remunerada, plan de jubilación o fondo indexado— ese efecto bola de nieve transforma aportes mensuales constantes en un patrimonio considerable.",
    sections: [
      {
        h2: "La fórmula del interés compuesto explicada de forma simple",
        p: [
          "Para un capital inicial sin aportes periódicos, la fórmula es A = P × (1 + r / n)^(n × t), donde P es el capital inicial, r es la tasa de interés anual en decimal (p. ej., 0.07 para 7 %), n es cuántas veces se capitaliza al año (12 mensual, 1 anual) y t es el número de años.",
          "Cuando además sumas un aporte mensual regular, cada nuevo depósito empieza a capitalizar en su propio calendario, por lo que comenzar apenas 5 años antes marca una diferencia enorme."
        ]
      },
      {
        h2: "Ejemplo real: $5,000 iniciales + $250/mes al 7 % anual (capitalización mensual)",
        table: {
          headers: ["Plazo", "Total aportado", "Intereses ganados", "Saldo final"],
          rows: [
            ["5 años", "$20,000", "$4,987", "$24,987"],
            ["10 años", "$35,000", "$18,319", "$53,319"],
            ["20 años", "$65,000", "$85,427", "$150,427"],
            ["30 años", "$95,000", "$250,552", "$345,552"]
          ]
        }
      },
      {
        h2: "Paso a paso: simula tu propio plan de ahorro o inversión",
        steps: [
          "Abre la Calculadora de Interés Compuesto de Quicktoolls e introduce tu Monto inicial y Aporte mensual.",
          "Ingresa tu Tasa de interés anual esperada (%) y el Período en años.",
          "Elige la Frecuencia de capitalización (Mensual, Trimestral, Diaria o Anual) para comparar totales exactos y ver cuánto proviene de tus aportes frente al crecimiento compuesto."
        ]
      }
    ],
    faq: [
      ["¿Cuánta diferencia hay entre capitalización mensual y anual?", "Al 7 % durante 20 años sobre $10,000, la capitalización anual llega a $38,697 mientras que la mensual alcanza $40,387: una ventaja de $1,690 por capitalizar con mayor frecuencia."],
      ["¿Qué es la Regla del 72?", "Divide 72 entre tu tasa de interés anual para estimar en cuántos años duplicarás tu dinero: al 7 %, el capital se duplica aproximadamente cada 10,3 años."],
      ["¿Esta calculadora descuenta inflación o impuestos?", "Calcula crecimiento nominal; para estimar poder adquisitivo real ajustado por inflación, resta la inflación esperada (p. ej., 2,5–3 %) a tu tasa anual."],
      ["¿Mis datos financieros se guardan o envían a algún sitio?", "No. Todos los cálculos se ejecutan en privado en tu navegador."]
    ],
    conclusion: "Prueba distintos aportes mensuales y tasas de rendimiento ahora mismo con la Calculadora de Interés Compuesto gratuita de Quicktoolls."
  },
  "how-to-calculate-loan-monthly-payments": {
    title: "Cómo calcular la cuota mensual e intereses de un préstamo",
    meta: "Entiende cómo la tasa APR, el plazo y la amortización afectan la cuota mensual de préstamos de auto, personales e hipotecas con ejemplos.",
    intro: "Antes de firmar un préstamo de auto, un crédito personal o una hipoteca, fijarse solo en la cuota mensual puede engañar. Alargar un préstamo de 3 a 6 años reduce el pago mensual, pero puede más que duplicar los intereses totales. Calcular de antemano tanto la cuota como el interés total protege tu presupuesto.",
    sections: [
      {
        h2: "Cómo funciona la amortización de préstamos a tasa fija",
        p: [
          "En un préstamo amortizable a tasa fija, tu cuota mensual se mantiene igual cada mes y se calcula como M = P × [r(1 + r)^n] / [(1 + r)^n − 1], donde P es el monto prestado, r es la tasa mensual (APR anual ÷ 12) y n es el número total de cuotas mensuales.",
          "En los primeros meses, una mayor proporción de cada cuota cubre intereses; a medida que baja el saldo, una parte cada vez mayor amortiza capital."
        ]
      },
      {
        h2: "Ejemplo real: préstamo de auto de $25,000 al 6,5 % APR según plazo",
        table: {
          headers: ["Plazo del préstamo", "Cuota mensual", "Interés total pagado", "Costo total"],
          rows: [
            ["36 meses (3 años)", "$766.23", "$2,584", "$27,584"],
            ["48 meses (4 años)", "$592.87", "$3,458", "$28,458"],
            ["60 meses (5 años)", "$489.15", "$4,349", "$29,349"],
            ["72 meses (6 años)", "$420.25", "$5,258", "$30,258"]
          ]
        }
      },
      {
        h2: "Paso a paso: compara ofertas de préstamos en segundos",
        steps: [
          "Abre la Calculadora de Préstamos de Quicktoolls e introduce el Monto del préstamo, la Tasa de interés anual (APR %) y el Plazo en años.",
          "Compara la Cuota mensual, el Interés total y el Total a pagar en dos o tres plazos distintos.",
          "Prueba una APR 0,5 % o 1 % más baja para ver cuánto ahorras a lo largo del préstamo al comparar cooperativas o un segundo banco."
        ]
      }
    ],
    faq: [
      ["¿Qué ocurre si la tasa de interés es del 0 %?", "Con 0 % APR (como financiaciones promocionales), tu cuota mensual es simplemente el capital dividido por la cantidad de meses, sin intereses."],
      ["¿Cuál es la diferencia entre tasa de interés y APR?", "La tasa de interés es el costo base de pedir dinero prestado; la APR (Tasa Anual Equivalente / TAE) incluye comisiones de apertura o gastos, por lo que sirve mejor para comparar entidades."],
      ["¿Una cuota hipotecaria incluye impuestos a la propiedad y seguro?", "Las calculadoras estándar calculan Capital e Intereses (P&I); recuerda sumar impuestos prediales, seguro de hogar y cuotas de comunidad para tu presupuesto mensual real."],
      ["¿Los datos de mi préstamo se guardan en un servidor?", "No. Todo se calcula localmente en tu navegador."]
    ],
    conclusion: "Compara cuotas mensuales e intereses totales antes de comprometerte con una entidad. Simula tus números exactos en la Calculadora de Préstamos de Quicktoolls."
  },
  "how-to-calculate-percentage-increase-and-discount": {
    title: "Cómo calcular aumentos, caídas y descuentos porcentuales",
    meta: "Fórmulas rápidas y ejemplos reales para variación porcentual, descuentos acumulativos, impuestos y margen vs. recargo con calculadora gratis.",
    intro: "Las cuentas con porcentajes confunden a diario no porque la aritmética sea difícil, sino porque cambia la base. Un aumento del 25 % seguido de un descuento del 25 % NO te devuelve al precio original, y un 20 % de descuento más un 10 % extra equivale a un 28 % de descuento, no a un 30 %.",
    sections: [
      {
        h2: "Las 4 fórmulas cotidianas de porcentajes",
        table: {
          headers: ["Pregunta", "Fórmula", "Ejemplo resuelto"],
          rows: [
            ["¿Cuánto es el X % de Y?", "(X ÷ 100) × Y", "15 % de $240 = $36"],
            ["¿X qué % es de Y?", "(X ÷ Y) × 100", "45 es el 22,5 % de 200"],
            ["Aumento / disminución porcentual", "((Nuevo − Anterior) ÷ Anterior) × 100", "$80 → $100 = +25 %"],
            ["Precio tras D % de descuento", "Original × (1 − D ÷ 100)", "$120 con 20 % desc. = $96"]
          ]
        }
      },
      {
        h2: "Por qué +25 % seguido de −25 % te deja por debajo",
        p: [
          "Empieza con $100. Un aumento del 25 % lo sube a $125. Ahora aplica un 25 % de descuento sobre $125: el 25 % de $125 es $31.25, quedando $93.75 y no $100. Como la baja se calcula sobre una base mayor, las subidas y bajadas porcentuales nunca son simétricas."
        ]
      },
      {
        h2: "Recargo (markup) vs. margen de beneficio (para negocios)",
        p: [
          "Si un producto cuesta $60 y se vende a $100, tu ganancia es $40. Tu recargo sobre el costo (markup) es $40 ÷ $60 = 66,7 %, mientras que tu margen sobre la venta es $40 ÷ $100 = 40 %. Confundir ambos conceptos es una de las formas más rápidas de fijar precios demasiado bajos."
        ]
      }
    ],
    faq: [
      ["¿Cómo funcionan los descuentos acumulativos (como 20 % + 10 % extra)?", "Multiplica los porcentajes restantes: 0,80 × 0,90 = 0,72, lo que equivale a un 28 % de descuento total, no un 30 %."],
      ["¿Cómo hallo el precio original antes de un descuento?", "Divide el precio rebajado entre (1 − tasa de descuento). Si un artículo cuesta $80 tras un 20 % de descuento, su precio original era $80 ÷ 0,80 = $100."],
      ["¿También puedo calcular impuestos de venta y propinas?", "Sí. Quicktoolls incluye además herramientas dedicadas de Calculadora de Descuentos, Calculadora de Impuestos y Calculadora de Propinas."],
      ["¿La calculadora admite variaciones porcentuales negativas?", "Sí. Introduce cualquier valor anterior y nuevo para ver aumentos positivos o disminuciones negativas exactas."]
    ],
    conclusion: "Comprueba cualquier variación porcentual, margen o descuento en segundos sin dudar de la fórmula: abre la Calculadora de Porcentajes de Quicktoolls."
  },
  "mean-median-mode-and-standard-deviation-explained": {
    title: "Media, mediana, moda y desviación estándar explicadas",
    meta: "Aprende cuándo usar media vs. mediana, desviación estándar muestral vs. poblacional y valores atípicos IQR con ejemplos claros.",
    intro: "Decir «el salario promedio es de $95,000» puede engañar por completo a tu audiencia si un directivo gana $1,2 millones mientras diez empleados ganan $55,000. Saber cuándo informar la mediana en lugar de la media —y si usar desviación estándar muestral o poblacional— convierte datos crudos en conclusiones precisas.",
    sections: [
      {
        h2: "Media vs. mediana vs. moda: ¿qué medida central conviene usar?",
        table: {
          headers: ["Métrica", "Cómo se calcula", "Cuándo conviene usarla"],
          rows: [
            ["Media (promedio)", "Suma de todos los valores ÷ cantidad", "Datos aproximadamente simétricos sin valores extremos"],
            ["Mediana", "Valor central al ordenar los datos", "Datos asimétricos con atípicos (salarios, viviendas, latencias)"],
            ["Moda", "Valor o valores más frecuentes", "Datos categóricos o discretos (tallas, calificaciones)"]
          ]
        }
      },
      {
        h2: "Desviación estándar muestral vs. poblacional (N − 1 vs. N)",
        p: [
          "La desviación estándar mide qué tan agrupados están los valores alrededor de la media. Usa la desviación poblacional (dividiendo entre N) solo cuando mediste a cada integrante del grupo completo (p. ej., los 25 estudiantes de una misma clase).",
          "Usa la desviación muestral (dividiendo entre N − 1, corrección de Bessel) siempre que tus números sean una muestra tomada de una población mayor (p. ej., 100 clientes encuestados). Ten en cuenta que la desviación muestral es indefinida (—) cuando solo hay 1 dato."
        ]
      },
      {
        h2: "Cómo detectar valores atípicos con el límite 1.5 × IQR",
        p: [
          "El rango intercuartílico (IQR = Q3 − Q1) abarca el 50 % central de tus datos. Cualquier observación por debajo de Q1 − 1.5 × IQR o por encima de Q3 + 1.5 × IQR se señala como valor atípico estadístico digno de revisar por posibles errores de captura o anomalías."
        ]
      }
    ],
    faq: [
      ["¿Por qué Quicktoolls muestra '—' en varianza muestral con 1 solo número?", "La varianza muestral divide entre (N − 1); con N = 1 eso sería dividir entre cero, por lo que el resultado matemáticamente correcto es indefinido (—) y no 0."],
      ["¿Un conjunto de datos puede no tener moda o tener varias?", "Sí. Si cada valor aparece exactamente el mismo número de veces, no hay moda; si dos valores empatan con la mayor frecuencia, el conjunto es bimodal."],
      ["¿Cómo debo separar los números al pegarlos en la Calculadora Estadística?", "Sirven comas, espacios, puntos y coma y saltos de línea: puedes pegar directo desde una columna de Excel o Google Sheets."],
      ["¿Se suben mis datos para hacer el cálculo?", "No. Todas las estadísticas se calculan localmente en tu navegador."]
    ],
    conclusion: "Pega cualquier columna de números en la Calculadora Estadística de Quicktoolls para obtener media, mediana, moda, cuartiles, límites IQR y desviación muestral y poblacional al instante."
  },
  "convert-csv-to-json-for-apis-and-apps": {
    title: "Cómo convertir CSV a JSON limpiamente para APIs y apps",
    meta: "Convierte archivos CSV de hojas de cálculo (coma, punto y coma o tab) en arrays JSON válidos en local sin romper comas entre comillas.",
    intro: "Las hojas de cálculo son geniales para reunir catálogos de productos, listas de clientes y tablas de traducción, pero las apps web y APIs REST hablan JSON. Los scripts ingenuos que dividen por coma se rompen en cuanto una descripción lleva una coma, comillas o un delimitador de punto y coma europeo. Así se convierte CSV a JSON de forma fiable.",
    sections: [
      {
        h2: "Por qué el análisis ingenuo de CSV falla con hojas reales",
        p: [
          "Los archivos CSV según RFC 4180 permiten comas e incluso saltos de línea dentro de campos entrecomillados (como \"Austin, TX\"), comillas dobles escapadas (\"\") y distintos delimitadores: Excel en Alemania, Francia y España suele exportar punto y coma (;) en lugar de coma (,).",
          "El Conversor CSV ↔ JSON de Quicktoolls detecta delimitadores automáticamente respetando comillas en varias líneas y analiza cadenas entrecomilladas sin desplazar columnas."
        ]
      },
      {
        h2: "Estructura CSV vs. JSON cara a cara",
        table: {
          headers: ["Aspecto", "CSV (tabular)", "JSON (array de objetos)"],
          rows: [
            ["Ideal para", "Excel, Google Sheets, exportaciones masivas", "APIs, apps JavaScript/Python, NoSQL"],
            ["Encabezados de columna", "Primera fila de texto", "Claves repetidas en cada objeto JSON"],
            ["Datos anidados", "Sin soporte nativo", "Admite objetos y arrays anidados"],
            ["Seguridad de fórmulas", "Celdas que empiezan con = pueden ejecutar fórmulas", "Cadenas de datos planas, sin ejecución"]
          ]
        }
      },
      {
        h2: "Paso a paso: convierte CSV a JSON (o JSON de vuelta a CSV)",
        steps: [
          "Abre el Conversor CSV ↔ JSON de Quicktoolls y pega tus datos CSV o arrastra un archivo .csv (procesado localmente).",
          "Haz clic en CSV → JSON para generar un array JSON bien formateado de objetos con las claves de tu fila de encabezados.",
          "¿Vas en sentido inverso? Pega un array JSON de objetos y haz clic en JSON → CSV: el exportador entrecomilla comas de forma segura y protege fórmulas de hoja de cálculo sin alterar números negativos como -42.",
          "Haz clic en Copiar o Descargar para guardar tu archivo .json o .csv."
        ]
      }
    ],
    faq: [
      ["¿CSV a JSON funciona con archivos de Excel separados por punto y coma?", "Sí. El analizador detecta automáticamente delimitadores de coma, punto y coma y tabulación respetando campos entre comillas."],
      ["¿Puedo revisar una tabla CSV grande antes de convertirla?", "Sí. Abre el Visor CSV de Quicktoolls para buscar, filtrar e inspeccionar columnas en una tabla ordenable en el navegador."],
      ["¿Qué pasa si mi JSON es un array de objetos anidados?", "Al convertir JSON a CSV, los valores anidados se serializan limpiamente para no perder ningún dato en silencio."],
      ["¿Los datos de mi hoja de cálculo se suben a un servidor?", "No. La conversión corre 100 % localmente en tu navegador para que listas de clientes y precios sigan siendo privados."]
    ],
    conclusion: "Convierte hojas de cálculo en JSON válido para APIs —o exporta respuestas JSON a Excel— en privado con el Conversor CSV ↔ JSON de Quicktoolls."
  },
  "wcag-color-contrast-ratios-explained": {
    title: "Relaciones de contraste de color WCAG explicadas (AA y AAA)",
    meta: "Cumple los requisitos WCAG 2.1 y 2.2 AA (4.5:1) y AAA (7:1) de contraste de color para webs legibles, accesibilidad y modo oscuro.",
    intro: "El texto gris claro sobre fondo blanco puede parecer minimalista en un monitor de estudio calibrado, pero en un teléfono bajo el sol —o para cientos de millones de personas con baja visión o daltonismo— resulta ilegible. Cumplir las relaciones de contraste WCAG mejora tanto la accesibilidad como las conversiones.",
    sections: [
      {
        h2: "Umbrales de contraste WCAG 2.1 / 2.2 de un vistazo",
        table: {
          headers: ["Tipo de contenido", "WCAG AA (objetivo legal estándar)", "WCAG AAA (mejorado)"],
          rows: [
            ["Texto normal (< 18 pt / < 24 px)", "4.5 : 1", "7.0 : 1"],
            ["Texto grande (≥ 18 pt / 24 px, o ≥ 14 pt / 18.66 px negrita)", "3.0 : 1", "4.5 : 1"],
            ["Componentes UI, bordes e iconos (SC 1.4.11)", "3.0 : 1", "3.0 : 1"]
          ]
        }
      },
      {
        h2: "Por qué WCAG AA (4.5:1) importa en todo el mundo",
        p: [
          "El nivel AA de WCAG 2.1 es el estándar referenciado por la ADA y la Sección 508 de EE. UU., la Ley Europea de Accesibilidad (EAA), la normativa del sector público del Reino Unido, la AODA de Canadá y la DDA de Australia.",
          "El Comprobador de Contraste de Quicktoolls aplica el umbral exacto de linealización de luminancia relativa sRGB de WCAG 2.1/2.2 (0.04045) para que tus insignias de aprobado o fallo coincidan con auditorías oficiales."
        ]
      },
      {
        h2: "Paso a paso: revisa y corrige combinaciones de color de marca",
        steps: [
          "Abre el Comprobador de Contraste de Color de Quicktoolls e introduce los códigos HEX de Texto y Fondo (o usa los selectores de color y el botón Intercambiar).",
          "Comprueba la relación de contraste en vivo (de 1:1 hasta 21:1) y las cuatro insignias AA/AAA para texto normal y grande.",
          "Si un color de marca falla AA sobre blanco (por ejemplo, botones naranja brillante o cian claro con texto blanco), oscurece ligeramente el relleno o cambia el texto del botón a #111827 hasta superar 4.5:1."
        ]
      }
    ],
    faq: [
      ["¿Cuál es la mayor relación de contraste de color posible?", "El negro puro (#000000) sobre blanco puro (#FFFFFF) ofrece la relación de contraste máxima de 21:1."],
      ["¿Los logotipos o botones deshabilitados deben cumplir 4.5:1?", "Según WCAG 2.1 SC 1.4.3, el texto puramente decorativo, los controles inactivos/deshabilitados y los logotipos están exentos, aunque mantener claros los estados interactivos mejora la experiencia."],
      ["¿El modo oscuro también debe cumplir un contraste de 4.5:1?", "Sí. Revisa el texto secundario atenuado y los marcadores de posición en modo oscuro: el gris oscuro sobre pizarra oscura suele caer por debajo de 3:1."],
      ["¿Puedo crear una paleta accesible completa a partir de un color de marca?", "Sí. Usa el Generador de Paletas de Color de Quicktoolls junto con el Comprobador de Contraste para probar tonos claros y oscuros."]
    ],
    conclusion: "Verifica cada combinación de texto, botón y modo oscuro en segundos con el Comprobador de Contraste de Color de Quicktoolls."
  },
  "css-gradients-and-box-shadows-design-guide": {
    title: "Degradados CSS y Box Shadows modernos: guía de diseño",
    meta: "Crea degradados CSS lineales, radiales y cónicos suaves y sombras box-shadow realistas para tarjetas sin colores turbios ni imágenes pesadas.",
    intro: "Los degradados CSS bien construidos y las sombras box-shadow sutiles aportan profundidad y jerarquía a las interfaces web sin añadir una sola petición de imagen. La diferencia entre sombras anticuadas de 2010 y una interfaz moderna nítida está en el ángulo, la opacidad, la expansión negativa y la armonía de color.",
    sections: [
      {
        h2: "3 secretos para degradados CSS suaves y sin zonas turbias",
        p: [
          "1. Mantén los tonos dentro de 30–60 grados en la rueda cromática (por ejemplo, índigo #4f46e5 a cian #06b6d4): saltar directo entre colores complementarios (rojo a verde) atraviesa un gris turbio en el centro.",
          "2. Usa degradados lineales de 135deg para una iluminación natural superior izquierda en tarjetas destacadas y botones.",
          "3. Prueba degradados cónicos para anillos radiales sutiles, indicadores de progreso y bordes de acento."
        ]
      },
      {
        h2: "Recetas de box-shadow para tarjetas UI modernas",
        table: {
          headers: ["Estilo", "Desplazamiento / Desenfoque / Expansión", "Opacidad", "Ideal para"],
          rows: [
            ["Tarjeta elevada suave", "0px 10px 15px -3px", "10–20 %", "Tarjetas de contenido y precios"],
            ["Modal / popover flotante", "0px 20px 35px -8px", "20–28 %", "Diálogos y menús desplegables"],
            ["Desplazamiento neubrutalista", "8px 8px 0px 0px", "100 %", "Insignias editoriales y CTA llamativos"],
            ["Enfoque interior (inset)", "inset 0px 2px 6px 0px", "12–18 %", "Botones presionados y campos de entrada"]
          ]
        }
      },
      {
        h2: "Paso a paso: diseña y copia CSS puro visualmente",
        steps: [
          "Abre el Generador de Degradados CSS de Quicktoolls, elige Lineal, Radial o Cónico, añade hasta 5 paradas de color, ajusta sus posiciones y copia la regla CSS background lista para pegar.",
          "Abre el Generador de Box Shadow CSS de Quicktoolls para ajustar desplazamiento X/Y, desenfoque, expansión, color y opacidad —o parte de los ajustes Tarjeta suave o Desplazamiento duro— y copia la regla box-shadow exacta.",
          "Comprueba siempre el contraste del texto sobre el punto más claro y el más oscuro de tu degradado con el Comprobador de Contraste de Color."
        ]
      }
    ],
    faq: [
      ["¿Por qué una expansión negativa (como -3px) hace más limpias las sombras?", "Una ligera expansión negativa retrae la sombra hacia dentro en los bordes laterales, imitando una luz superior natural en lugar de crear un halo difuso en los cuatro lados."],
      ["¿Los degradados CSS afectan el rendimiento de la página?", "No. Los degradados CSS son renderizados nativamente por el compositor del navegador sin descargar imágenes."],
      ["¿Cómo deberían verse las sombras box-shadow en modo oscuro?", "Sobre superficies oscuras, combina sombras oscuras sutiles con un borde claro tenue de 1px (p. ej., rgba(255,255,255,0.08)) para mantener definidas las tarjetas."],
      ["¿Puedo minificar mi CSS final después de copiarlo?", "Sí. Pega tu hoja de estilos en el Minificador CSS de Quicktoolls para eliminar comentarios y espacios antes de publicar."]
    ],
    conclusion: "Diseña degradados nítidos y sombras realistas de forma interactiva sin adivinar valores en píxeles: prueba el Generador de Degradados CSS y el Generador de Box Shadow CSS de Quicktoolls."
  },
  "calculate-business-days-between-dates-excluding-holidays": {
    title: "Cómo calcular días hábiles entre dos fechas con festivos",
    meta: "Cuenta días laborables entre dos fechas excluyendo fines de semana sábado–domingo o viernes–sábado y días festivos personalizados.",
    intro: "Cuando un contrato estipula «entrega en 15 días hábiles» o un equipo de RR. HH. calcula vacaciones alrededor de feriados nacionales, contar días en un calendario de pared suele provocar errores, sobre todo entre cambios de mes, años bisiestos y distintos fines de semana regionales.",
    sections: [
      {
        h2: "Fecha final inclusiva vs. exclusiva (evita el error de un día)",
        p: [
          "El fallo de planificación más habitual es olvidar si el último día cuenta. Por ejemplo, de lunes a viernes hay 4 días transcurridos (exclusivo, usado en envíos como «llega en 4 días hábiles»), pero 5 días laborables de trabajo (inclusivo, usado para vacaciones y capacidad de sprints).",
          "La Calculadora de Días Hábiles de Quicktoolls incluye la casilla explícita «Incluir también la fecha final» para que tanto RR. HH. como logística obtengan el número exacto."
        ]
      },
      {
        h2: "Fines de semana regionales en el mundo",
        table: {
          headers: ["Región", "Fin de semana estándar", "Semana laboral"],
          rows: [
            ["EE. UU., Reino Unido, Canadá, Australia, UE, EAU", "Sábado y domingo", "Lunes – viernes (5 días)"],
            ["Arabia Saudita, Egipto, Catar, Kuwait, Jordania", "Viernes y sábado", "Domingo – jueves (5 días)"],
            ["Partes de India y comercio minorista", "Solo domingo", "Lunes – sábado (6 días)"]
          ]
        }
      },
      {
        h2: "Paso a paso: cuenta días laborables excluyendo festivos",
        steps: [
          "Abre la Calculadora de Días Hábiles de Quicktoolls y elige tu Fecha de inicio y Fecha de fin.",
          "Selecciona la regla de Fin de semana correspondiente (Sábado y domingo, Viernes y sábado o Solo domingo) y marca «Incluir también la fecha final» si mides jornadas laborales.",
          "Pega los días festivos públicos o de la empresa (una fecha YYYY-MM-DD por línea) en Festivos a excluir; las fechas inválidas se marcan automáticamente en lugar de ignorarse en silencio.",
          "Revisa el desglose exacto de días hábiles, días naturales, fines de semana y festivos excluidos, y haz clic en Copiar resultado."
        ]
      }
    ],
    faq: [
      ["¿Qué pasa si un día festivo cae en fin de semana?", "La calculadora descuenta primero los días de fin de semana para que un festivo en sábado o domingo nunca se reste dos veces de tus días hábiles."],
      ["¿El cambio al horario de verano afecta el conteo de días hábiles?", "No. Toda la aritmética de fechas corre en días calendario UTC, de modo que los cambios de hora nunca provocan desfases de un día."],
      ["¿Qué ocurre si ingreso una fecha final anterior a la inicial?", "Quicktoolls calcula automáticamente el rango absoluto entre ambas fechas e indica que las fechas estaban invertidas."],
      ["¿También puedo hacer una cuenta regresiva en días, horas y minutos?", "Sí. Usa Días hasta una Fecha de Quicktoolls para ver una cuenta regresiva en vivo hacia cualquier lanzamiento o evento."]
    ],
    conclusion: "Calcula plazos de proyectos, acuerdos SLA y saldos de vacaciones exactos en segundos con la Calculadora de Días Hábiles de Quicktoolls."
  },
  "how-to-create-unbreakable-passwords-and-passphrases": {
    title: "Cómo crear una contraseña segura (longitud vs. complejidad)",
    meta: "Descubre por qué la longitud supera a los símbolos raros, cómo funciona la entropía y cómo generar contraseñas seguras en local.",
    intro: "Durante décadas, los sitios web obligaron a inventar contraseñas cortas y crípticas como P@ssw0rd!, difíciles de recordar para humanos y descifrables en segundos por GPUs modernas. Las directrices actuales del NIST invierten ese viejo consejo: la longitud y la aleatoriedad real vencen siempre a las sustituciones ingeniosas.",
    sections: [
      {
        h2: "Por qué la longitud vence a la complejidad (matemática de entropía)",
        p: [
          "La fortaleza de una contraseña se mide en bits de entropía: Entropía = Longitud × log₂(Conjunto de caracteres). Añadir 4 caracteres aleatorios extra multiplica exponencialmente los intentos necesarios para un atacante, mucho más que cambiar «a» por «@».",
          "Los equipos modernos con GPU pueden probar más de 10.000 millones de hashes débiles por segundo sin conexión, mientras que los inicios de sesión online limitados permiten unos 100 intentos por hora. Una alta entropía protege tu cuenta incluso si se filtra la base de datos de un sitio."
        ]
      },
      {
        h2: "Longitud de contraseña y tiempo estimado de descifrado offline (10B intentos/s)",
        table: {
          headers: ["Tipo de contraseña", "Longitud ejemplo", "Entropía aprox.", "Fuerza bruta offline"],
          rows: [
            ["Palabra común + dígitos (ej. Verano2026!)", "11 caracteres", "< 30 bits (diccionario)", "Segundos a minutos"],
            ["8 caracteres aleatorios (mixtos + símbolos)", "8 caracteres", "~52 bits", "Días"],
            ["14 caracteres aleatorios (mixtos + símbolos)", "14 caracteres", "~91 bits", "Miles de millones de años"],
            ["16–20 caracteres aleatorios (gestor)", "16–20 caracteres", "105–131 bits", "Prácticamente para siempre"]
          ]
        }
      },
      {
        h2: "Paso a paso: genera y audita contraseñas en privado",
        steps: [
          "Abre el Generador de Contraseñas de Quicktoolls, que utiliza la API criptográfica crypto.getRandomValues() del navegador y no el predecible Math.random().",
          "Configura al menos 16 caracteres activando mayúsculas, minúsculas, números y símbolos (o excluye caracteres ambiguos como l, 1, O, 0 si la escribirás a mano).",
          "¿Quieres auditar la entropía de una contraseña existente sin enviarla por la red? Pégala en el Comprobador de Fortaleza de Contraseñas de Quicktoolls para ver bits de entropía y tiempos de descifrado offline y online en local."
        ]
      }
    ],
    faq: [
      ["¿Las contraseñas generadas por Quicktoolls se envían a algún servidor?", "Nunca. La generación usa la API local Web Crypto (crypto.getRandomValues) de tu navegador sin ningún tráfico de red."],
      ["¿Debo cambiar mi contraseña segura cada 90 días?", "NIST SP 800-63B desaconseja expresamente los cambios periódicos arbitrarios porque llevan a elegir patrones más débiles y predecibles. Cámbiala de inmediato si hay indicios de filtración y usa una contraseña única por sitio."],
      ["¿Es suficientemente segura una frase de paso aleatoria de 4 palabras?", "Cuatro palabras realmente aleatorias de una lista Diceware de 7.776 palabras aportan ~51,7 bits de entropía; 5–6 palabras aleatorias dan 64–77+ bits y son mucho más fáciles de escribir en el móvil."],
      ["¿Cuál es el hábito más importante más allá de la longitud?", "No reutilizar jamás la misma contraseña en dos sitios y activar la autenticación en dos factores (2FA) en correo, banca y cuentas de trabajo."]
    ],
    conclusion: "Deja de reutilizar contraseñas débiles. Crea contraseñas criptográficamente aleatorias de 16+ caracteres localmente en un clic con el Generador de Contraseñas de Quicktoolls."
  },
  "metric-to-imperial-conversion-guide-everyday-units": {
    title: "Guía de conversión métrico a imperial: tabla de unidades",
    meta: "Tabla rápida para convertir cm a pulgadas, kg a libras, Celsius a Fahrenheit, km a millas y litros a galones, más conversor en vivo.",
    intro: "Tanto si sigues una receta estadounidense de repostería, revisas distancias en un coche de alquiler en el extranjero, envías un paquete internacional o lees un termostato fuera de casa, pasar con precisión del sistema métrico (SI) al imperial o estadounidense evita errores costosos.",
    sections: [
      {
        h2: "Tabla cotidiana de conversión Métrico ↔ Imperial",
        table: {
          headers: ["Categoría", "Unidad métrica", "Equivalente imperial / EE. UU.", "Atajo mental rápido"],
          rows: [
            ["Longitud", "1 pulgada = 2,54 cm", "1 metro ≈ 3,281 pies", "10 cm ≈ 4 pulgadas"],
            ["Distancia", "1 km ≈ 0,6214 millas", "1 milla = 1,609 km", "100 km/h ≈ 62 mph"],
            ["Peso", "1 kg ≈ 2,2046 lb", "1 lb = 453,6 g", "Duplica kg y suma 10 %"],
            ["Volumen (EE. UU.)", "1 litro ≈ 0,2642 gal EE. UU.", "1 taza EE. UU. ≈ 236,6 mL", "4 litros ≈ 1,06 gal EE. UU."],
            ["Temperatura", "0 °C = 32 °F · 100 °C = 212 °F", "°F = (°C × 9/5) + 32", "20 °C = 68 °F (ambiente)"]
          ]
        }
      },
      {
        h2: "Cuidado con los galones y pintas de EE. UU. vs. Reino Unido",
        p: [
          "Un galón líquido estadounidense equivale a 3,785 litros (16 tazas de EE. UU.), mientras que un galón imperial británico equivale a 4,546 litros: ¡un 20 % más! Verifica siempre si una receta o cifra de consumo usa volumen estadounidense o imperial británico."
        ]
      },
      {
        h2: "Paso a paso: convierte cualquier unidad con precisión",
        steps: [
          "Abre el Conversor de Unidades de Quicktoolls y elige una categoría: Longitud, Peso, Temperatura, Área, Volumen, Velocidad, Almacenamiento de datos o Consumo de combustible.",
          "Introduce tu valor (admite numerales arábigos y estándar) y elige las unidades De y A.",
          "Usa el botón Intercambiar para invertir la conversión al instante y consulta las comprobaciones de temperatura (la herramienta incluso advierte sobre valores por debajo del cero absoluto, −273,15 °C)."
        ]
      }
    ],
    faq: [
      ["¿Cuál es la fórmula exacta para pasar de Celsius a Fahrenheit?", "Multiplica los grados Celsius por 9/5 (1,8) y suma 32. Por ejemplo, 25 °C × 1,8 + 32 = 77 °F. Para volver atrás, resta 32 y divide entre 1,8."],
      ["¿Cuántos centímetros son 5 pies y 9 pulgadas?", "5 pies y 9 pulgadas son 69 pulgadas; 69 × 2,54 = 175,26 cm."],
      ["¿Cuál es la diferencia entre MB (decimal) y MiB (binario)?", "Los fabricantes de discos usan base decimal 1 MB = 1.000 KB, mientras los sistemas operativos suelen mostrar base binaria 1 MiB = 1.024 KiB; por eso un disco de 1 TB muestra ~931 GiB en Windows."],
      ["¿El Conversor de Unidades de Quicktoolls funciona sin conexión?", "Sí. Una vez cargado, todas las conversiones se calculan al instante en tu navegador."]
    ],
    conclusion: "Obtén conversiones exactas de longitud, peso, temperatura, volumen, velocidad y datos sin memorizar factores: abre el Conversor de Unidades de Quicktoolls."
  }
};
