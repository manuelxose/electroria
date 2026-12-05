import type { EditorialArticle } from "./types";

export const article: EditorialArticle = {
  slug: "punto-de-recarga-vehiculo-electrico-en-casa-garaje-comunitario",
  title: "Punto de recarga de vehículo eléctrico en casa o en un garaje comunitario: instalación, normativa y trámites",
  seoTitle: "Punto de recarga de coche eléctrico en casa",
  seoDescription:
    "Cómo instalar un punto de recarga de vehículo eléctrico en una vivienda o un garaje de comunidad: potencia, cuadro, ITC-BT-52, comunicación a la comunidad y errores que evitar.",
  summary:
    "Qué necesitas para instalar un cargador en casa o en un garaje de comunidad: potencia, protecciones, normativa, trámites con la comunidad y los fallos más comunes.",
  category: "Reformas y normativa",
  categorySlug: "reformas-y-normativa",
  publishedAt: "2026-10-12T09:00:00",
  updatedAt: "2026-11-24T09:00:00",
  featuredImage: "/assets/images/blog/recarga-vehiculo-electrico.webp",
  keywords: [
    "punto de recarga vehiculo electrico",
    "instalar cargador coche electrico garaje comunitario",
    "wallbox instalacion vigo",
    "ITC-BT-52",
  ],
  contentHtml: `
<p>Cada vez más conductores en Galicia se plantean pasarse al coche eléctrico o híbrido enchufable, y casi todos se hacen la misma pregunta antes de comprarlo: <em>¿dónde y cómo lo cargo?</em> La respuesta más cómoda y más barata es cargar en casa, durante la noche. Pero «cargar en casa» no consiste en enchufar el coche a la primera toma que haya en el garaje. Una carga larga y de alta potencia es uno de los usos más exigentes que puede tener una instalación doméstica, y hacerla mal es una forma bastante eficaz de sobrecalentar un enchufe o de disparar el diferencial cada noche.</p>
<p>Esta guía explica cómo se plantea correctamente un punto de recarga en una vivienda unifamiliar y en un garaje de comunidad: qué potencia elegir, qué protecciones lleva, qué dice la normativa, qué hay que comunicar a la comunidad de vecinos y qué errores es mejor evitar. Está pensada para particulares, pero también sirve a administradores de fincas y pequeñas empresas que quieren instalar puntos de recarga para flota o clientes.</p>

<h2>Cuánto tarda en cargar: potencia y tipos de carga</h2>
<p>La velocidad de carga depende de dos cosas: la potencia que admite el cargador y la que acepta el propio coche en su cargador interno. Como referencia, estos son los escenarios habituales en una vivienda:</p>
<table>
<thead><tr><th>Tipo de conexión</th><th>Potencia aproximada</th><th>Uso recomendable</th></tr></thead>
<tbody>
<tr><td>Enchufe doméstico (schuko) con cable de emergencia</td><td>Entre 1,8 y 2,3 kW de forma sostenida</td><td>Recurso ocasional, no para el uso diario</td></tr>
<tr><td>Punto de recarga monofásico (wallbox)</td><td>Hasta 7,4 kW</td><td>Opción más habitual en viviendas</td></tr>
<tr><td>Punto de recarga trifásico (wallbox)</td><td>Hasta 11 kW o más, según el suministro</td><td>Viviendas con trifásica o locales, y coches que admiten más potencia</td></tr>
</tbody>
</table>
<p>Para hacerse una idea del orden de magnitud: un coche eléctrico medio tiene una batería de varias decenas de kWh. Con un cargador de 7,4 kW, recuperar la mayor parte de esa batería durante la noche es perfectamente razonable. Con una toma doméstica de 2,3 kW, la misma carga puede requerir más de un día entero, y además mantiene el enchufe y el cable trabajando a una carga sostenida durante muchas horas. No es una buena idea como solución habitual.</p>
<p>Dos matices importantes: el coche limita lo que acepta aunque el punto de recarga pueda dar más, y muchos modelos híbridos enchufables solo cargan a potencias bajas. Compara siempre la potencia del cargador de a bordo con la del punto que vayas a instalar: pagar por un cargador trifásico de 22 kW para un coche que solo admite 7,4 kW es dinero tirado.</p>

<h2>Qué dice la normativa: la ITC-BT-52</h2>
<p>En España, las instalaciones para la recarga del vehículo eléctrico se regulan en la <strong>ITC-BT-52</strong> del Reglamento Electrotécnico para Baja Tensión, incorporada por el Real Decreto 1053/2014. Esta instrucción técnica establece los esquemas de instalación admitidos, las protecciones obligatorias y los requisitos de los circuitos de alimentación. Entre sus ideas más relevantes:</p>
<ul>
<li><strong>Circuito dedicado.</strong> El punto de recarga debe alimentarse mediante un circuito exclusivo para esa función, desde el cuadro, y no compartir línea con otros usos.</li>
<li><strong>Protecciones específicas.</strong> Cada punto de recarga lleva su propia protección magnetotérmica y su interruptor diferencial. Los diferenciales de tipo A son el mínimo habitual, y algunos cargadores incorporan detección de corriente continua de fuga para cumplirlo.</li>
<li><strong>Modo de carga con comunicación.</strong> Se prefiere el modo 3, en el que el punto de recarga se comunica con el vehículo y controla la corriente y la seguridad. Es el que utilizan los cargadores fijos (wallbox).</li>
<li><strong>Sección de cable proporcionada</strong> a la potencia y a la longitud, porque una carga larga se comporta como un consumo continuo y no como un consumo intermitente.</li>
<li><strong>Puesta a tierra</strong> adecuada de la instalación.</li>
</ul>
<p>No es necesario que memorices los detalles, pero sí es importante que quien lo instale los conozca y los cumpla. En la práctica, un instalador autorizado diseña el circuito, elige las protecciones y deja la instalación documentada.</p>

<h2>Por qué no basta con «un enchufe»</h2>
<p>Un enchufe doméstico está pensado para consumos intermitentes: encender una aspiradora, calentar agua en un hervidor. Un coche, en cambio, pide corriente alta durante horas seguidas. Esa diferencia es la que causa problemas:</p>
<ul>
<li>Las conexiones se calientan de forma sostenida, y una pequeña resistencia de contacto en un enchufe viejo se convierte en un punto caliente.</li>
<li>El cable de alimentación, si es de poca sección o largo, se calienta y pierde tensión.</li>
<li>Si el circuito comparte línea con otros aparatos, la suma de cargas puede disparar el magnetotérmico en mitad de la noche.</li>
<li>Sin comunicación con el coche, no hay un control activo que limite la corriente ni que detecte un problema en el conector.</li>
</ul>
<p>Por eso el estándar actual es el punto de recarga fijo, con su circuito y sus protecciones, y no el cable «de emergencia» enchufado a una toma común.</p>

<h2>Qué hay que revisar antes de instalar</h2>
<p>Antes de elegir marca y modelo, hay una revisión previa que determina casi todo el presupuesto:</p>
<ol>
<li><strong>Potencia contratada.</strong> Un cargador de 7,4 kW funcionando a la vez que la placa, el horno y el aire acondicionado puede superar la potencia de la vivienda. Hay que ver si compensa aumentar potencia, o si es preferible instalar un sistema de <strong>gestión dinámica de la carga</strong> que reduzca la potencia del cargador cuando la casa consume mucho.</li>
<li><strong>Estado y sección de la derivación individual y del cuadro</strong>, que han de soportar la carga prevista.</li>
<li><strong>Distancia entre el cuadro y la plaza de garaje.</strong> Cuanto mayor, más sección de cable y más obra de canalización.</li>
<li><strong>Tipo de suministro.</strong> Monofásico o trifásico, que condiciona la potencia máxima del cargador.</li>
<li><strong>Tarifa y horario.</strong> Cargar en las horas más baratas reduce el coste, y algunos cargadores permiten programarlo.</li>
</ol>
<p>Una buena visita previa evita dos errores caros: comprar un cargador que la instalación no puede alimentar y contratar más potencia de la necesaria. Si necesitas actualizar el cuadro para añadir el circuito, tienes más información en nuestro servicio de <a href="/servicios/cuadros-electricos">cuadros eléctricos</a>.</p>

<h2>Vivienda unifamiliar o plaza propia con acceso al cuadro</h2>
<p>El caso más sencillo es una casa con garaje propio. El procedimiento habitual es:</p>
<ol>
<li>Visita técnica para revisar cuadro, potencia y trazado hasta el garaje.</li>
<li>Diseño del circuito dedicado, con su magnetotérmico y diferencial.</li>
<li>Instalación del cable y de la canalización, con protección mecánica donde sea necesario.</li>
<li>Montaje y configuración del punto de recarga, incluida, si procede, la gestión dinámica de potencia.</li>
<li>Pruebas, puesta en servicio y entrega de la documentación.</li>
</ol>
<p>En muchas casas gallegas el garaje está en la planta baja o en un anexo, con humedad y cambios de temperatura. Conviene elegir un cargador con un grado de protección adecuado frente al agua y el polvo, y canalizar con materiales aptos para ambientes húmedos.</p>

<h2>Garaje de comunidad: qué dice la ley y cómo se hace</h2>
<p>Aquí es donde más dudas hay. La Ley de Propiedad Horizontal reconoce el <strong>derecho a instalar un punto de recarga en una plaza de aparcamiento individual</strong>, y para ello basta con comunicarlo previamente a la comunidad de propietarios, sin necesidad de que la junta lo autorice. Los gastos de la instalación y del consumo corren a cargo de quien la solicita. En la práctica, el proceso es este:</p>
<ol>
<li><strong>Comunicación a la comunidad.</strong> Se informa por escrito al presidente o al administrador de que se va a instalar un punto de recarga en tu plaza, con una descripción básica del trabajo.</li>
<li><strong>Proyecto o memoria técnica.</strong> El instalador define el trazado, el contador y las protecciones. En garajes colectivos hay que decidir de dónde sale la línea y por dónde pasa.</li>
<li><strong>Contador y alimentación.</strong> Según el esquema elegido, la recarga puede alimentarse desde el contador de la vivienda o desde un contador independiente. Las dos opciones son válidas, con ventajas e inconvenientes en coste de instalación y de tarifa.</li>
<li><strong>Instalación.</strong> Se tiende la línea por zonas comunes con canalización adecuada, respetando las condiciones de seguridad y de protección contra incendios del garaje.</li>
<li><strong>Legalización.</strong> El instalador emite el certificado y gestiona el registro, como en cualquier modificación de la instalación.</li>
</ol>
<p>Cuando se trata de varias plazas, o de instalar la infraestructura de recarga para todo el garaje, la decisión suele pasar por la junta de propietarios, y compensa estudiar una solución conjunta: una única línea principal con derivaciones para cada plaza resulta más ordenada y más barata que muchas instalaciones independientes. Los administradores de fincas que quieran ordenar este tema pueden consultar nuestros <a href="/administradores-de-fincas">planes para comunidades</a>.</p>

<h2>Conexión con la vivienda: contador propio o compartido</h2>
<p>Una duda frecuente es si conviene un contador independiente para el vehículo. La respuesta depende de tu situación:</p>
<ul>
<li><strong>Conectarlo a la vivienda</strong> es más sencillo y barato de instalar, pero suma el consumo del coche al de la casa y obliga a dimensionar bien la potencia contratada para que ambos convivan.</li>
<li><strong>Contador independiente</strong> permite separar el consumo y, en algunos casos, contratar una tarifa distinta, pero supone una instalación mayor, un segundo contrato y más trámites con la distribuidora.</li>
</ul>
<p>En muchos casos particulares compensa conectar a la vivienda con gestión dinámica de carga. Para empresas o comunidades con varios puntos, el contador independiente cobra más sentido. Un estudio previo, con tus hábitos de carga y tu tarifa, permite decidir.</p>

<h2>Gestión dinámica de la carga y cargas inteligentes</h2>
<p>Los cargadores modernos pueden medir el consumo total de la vivienda con una pinza amperimétrica y reducir su potencia cuando el resto de la casa consume mucho, de forma que nunca se supere la potencia contratada. Esto ofrece varias ventajas:</p>
<ul>
<li>Evita subir la potencia contratada, y por tanto el coste fijo de la factura.</li>
<li>Reduce el riesgo de que salte el interruptor general.</li>
<li>Permite aprovechar las horas valle: programar la carga cuando la electricidad es más barata.</li>
<li>En instalaciones con placas solares, puede aprovechar los excedentes para cargar el coche.</li>
</ul>
<p>Si ya tienes o planeas autoconsumo, merece la pena que el instalador lo tenga en cuenta desde el principio. Para entender cómo encaja la potencia con la factura, puedes leer nuestra guía sobre <a href="/blog/potencia-contratada-factura-luz-como-ajustarla">cómo ajustar la potencia contratada</a>.</p>

<h2>Seguridad: qué esperar de una instalación bien hecha</h2>
<p>Un punto de recarga correcto debería cumplir, como mínimo, con estos criterios:</p>
<ul>
<li>Circuito exclusivo con magnetotérmico y diferencial propios.</li>
<li>Cable con sección proporcionada a potencia y distancia, y protegido mecánicamente.</li>
<li>Cargador de modo 3 con control de corriente y comunicación con el vehículo.</li>
<li>Puesta a tierra verificada.</li>
<li>Conexiones apretadas y accesibles para inspección.</li>
<li>Etiquetado en el cuadro y esquema actualizado.</li>
<li>Certificado de instalación emitido por una empresa instaladora autorizada.</li>
</ul>
<p>Desconfía de las ofertas que consisten en «poner un enchufe reforzado» o que no incluyen protecciones propias. Además de ser menos seguras, pueden ocasionar problemas con el seguro del hogar o con la comunidad si algo sale mal.</p>

<h2>Errores frecuentes que conviene evitar</h2>
<ul>
<li><strong>Cargar a diario con el cable de emergencia</strong> en un enchufe cualquiera.</li>
<li><strong>Compartir el circuito</strong> con otros aparatos del garaje.</li>
<li><strong>No revisar la potencia contratada</strong> y descubrir que salta el general al arrancar la carga.</li>
<li><strong>Elegir un cargador sobredimensionado</strong> para un coche que no admite tanta potencia.</li>
<li><strong>Ignorar la comunicación a la comunidad,</strong> que es sencilla, pero obligatoria, y puede evitar conflictos.</li>
<li><strong>Comprar el cargador por su cuenta</strong> sin consultar si la instalación lo puede alimentar.</li>
<li><strong>Olvidar la legalización,</strong> que da problemas más tarde con la distribuidora o con el seguro.</li>
</ul>

<h2>Ayudas y bonificaciones</h2>
<p>Las ayudas para la instalación de puntos de recarga han ido cambiando con los años y varían entre el Estado, las comunidades autónomas y algunos ayuntamientos, con plazos y requisitos que se modifican con frecuencia. Por eso no te damos aquí cifras que podrían estar obsoletas: antes de contratar, consulta las ayudas y deducciones vigentes en tu comunidad y en tu ayuntamiento, y pregunta al instalador si la documentación que te entrega sirve para solicitarlas, porque suele exigirse factura detallada y certificado.</p>

<h2>Cuánto cuesta y de qué depende</h2>
<p>El precio de una instalación de recarga depende más de la obra que del propio cargador. Los factores que más influyen son:</p>
<ul>
<li>La distancia desde el cuadro hasta la plaza, y la dificultad de canalizar.</li>
<li>La necesidad de ampliar la potencia contratada o de actuar sobre la derivación individual.</li>
<li>La potencia y el tipo del cargador, monofásico o trifásico, con o sin gestión dinámica.</li>
<li>Si hace falta actualizar el cuadro para añadir el circuito y sus protecciones.</li>
<li>El contador, si es independiente.</li>
<li>Las gestiones de legalización y, en comunidad, la coordinación con el administrador.</li>
</ul>
<p>Solicita siempre una visita antes del presupuesto y pide que el precio se desglose: obra, cargador, protecciones y legalización.</p>

<h2>Preguntas frecuentes</h2>
<h3>¿Puedo cargar el coche en un enchufe normal?</h3>
<p>Técnicamente es posible con el cable de emergencia, pero a baja potencia y de forma sostenida, y no es lo recomendable como solución diaria. Un punto de recarga con circuito propio es más seguro y mucho más rápido.</p>
<h3>¿Necesito permiso de la comunidad para instalarlo en mi plaza?</h3>
<p>Para una plaza de aparcamiento individual basta con comunicarlo previamente a la comunidad, sin que la junta tenga que autorizarlo. Los costes corren por cuenta de quien instala.</p>
<h3>¿Tengo que subir la potencia contratada?</h3>
<p>No siempre. Con gestión dinámica de carga se puede cargar sin superar la potencia contratada, aunque la carga irá a menos potencia cuando la casa consuma mucho. Depende de tu uso.</p>
<h3>¿Cuánto tarda la instalación?</h3>
<p>En un caso sencillo, la instalación en sí puede resolverse en una jornada, pero el proceso completo incluye la visita, el presupuesto, la comunicación a la comunidad y la legalización, por lo que conviene planificarlo con margen.</p>
<h3>¿Sirve cualquier cargador con cualquier coche?</h3>
<p>En general los cargadores fijos de modo 3 son compatibles con los coches que usan el conector estándar europeo, pero conviene confirmar la potencia máxima que admite tu modelo para elegir bien.</p>

<h2>Conclusión</h2>
<p>Cargar el coche eléctrico en casa es cómodo y económico si la instalación se plantea bien: circuito exclusivo, protecciones propias, cargador de modo 3, potencia bien dimensionada y legalización. En un garaje de comunidad, el derecho a instalarlo en una plaza individual existe y el trámite principal es comunicarlo, pero la ejecución debe respetar la seguridad de las zonas comunes. Lo caro no es el cargador, sino la obra mal planteada.</p>
<p>Si quieres instalar un punto de recarga en una vivienda o garaje en Vigo, Pontevedra o el resto de Galicia, podemos visitarte, revisar la instalación y darte un presupuesto desglosado. Consulta los <a href="/punto-de-recarga">precios de instalación de punto de recarga</a>, <a href="/contacto">Pide presupuesto sin compromiso</a> o consulta nuestro servicio de <a href="/servicios/instalaciones-electricas/vigo">instalaciones eléctricas</a>.</p>
`,
};
