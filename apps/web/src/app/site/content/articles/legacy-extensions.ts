/**
 * Ampliaciones de los artículos migrados de la web anterior. Se insertan justo antes de su
 * conclusión (ver `extendLegacyHtml`), de modo que el texto original se conserva intacto.
 */

const FUNCIONAMIENTO = `
<h2 class="wp-block-heading">6. Cómo se dimensiona un cuadro: del cálculo a los módulos</h2>
<p>Elegir un cuadro no consiste en comprar una caja con espacio «de sobra». Un cuadro bien resuelto es el resultado de un cálculo sencillo pero ordenado, que un instalador hace antes de tocar un solo cable:</p>
<ol>
<li><strong>Lista de circuitos.</strong> Se enumeran todas las líneas que saldrán del cuadro: iluminación, tomas de uso general, cocina, horno, lavadora, climatización, agua caliente, recarga de vehículo, etc. En una vivienda, el número mínimo de circuitos lo fija la ITC-BT-25 del REBT en función del grado de electrificación.</li>
<li><strong>Potencia y corriente de cada circuito.</strong> A partir de los aparatos conectados y de un coeficiente de simultaneidad realista (no todo funciona a la vez), se calcula la corriente que circulará por cada línea.</li>
<li><strong>Sección del cable y calibre de la protección.</strong> Cada magnetotérmico debe proteger al cable que alimenta: su calibre nunca puede superar la corriente que soporta el conductor. Este es el motivo por el que no se puede «subir el automático» para que deje de saltar.</li>
<li><strong>Reparto en filas y módulos.</strong> Cada protección ocupa uno o varios módulos de 18 mm sobre un carril. Se suman los módulos necesarios y se añade una <strong>reserva</strong>, habitualmente de en torno a un veinte o un treinta por ciento, para ampliaciones futuras.</li>
<li><strong>Envolvente.</strong> Se elige según el lugar: empotrada en vivienda, de superficie en garaje o trastero, estanca en exterior, metálica o con grado de protección superior en zonas con polvo o humedad.</li>
</ol>
<p>El error más habitual al dimensionar es no dejar reserva. Un cuadro lleno obliga a sustituirlo entera cuando se añade un circuito, y los cuadros saturados son los que acaban con cableado forzado, conexiones apretadas contra la tapa y calentamientos.</p>

<h2 class="wp-block-heading">7. Las protecciones en detalle</h2>
<h3 class="wp-block-heading">7.1. Magnetotérmicos: calibre y curva</h3>
<p>El magnetotérmico («automático» o PIA) protege contra sobrecargas, mediante su disparo térmico, y contra cortocircuitos, mediante su disparo magnético. Se caracteriza por su calibre en amperios y por su <strong>curva de disparo</strong>. Las curvas más comunes son la B, de disparo rápido y habitual en circuitos domésticos largos o sensibles; la C, la más extendida en vivienda y terciario, que tolera picos de arranque moderados; y la D, para cargas con arranques muy intensos como motores o transformadores. Elegir mal la curva produce disparos «inexplicables» al conectar un motor o, al revés, protecciones que no actúan a tiempo.</p>
<h3 class="wp-block-heading">7.2. Diferenciales: sensibilidad y tipo</h3>
<p>El diferencial mide la diferencia entre la corriente que entra y la que vuelve por un circuito. Si falta una parte, es que se está escapando por otro camino, y corta. En vivienda se usan diferenciales de <strong>alta sensibilidad, 30 mA</strong>, pensados para proteger a las personas. Además de la sensibilidad, importa el <strong>tipo</strong>: el tipo AC detecta corrientes de fuga alternas, el tipo A detecta también componentes pulsantes que generan electrodomésticos con electrónica, y existen tipos con mayor inmunidad a disparos intempestivos. Hoy es habitual recomendar el tipo A en circuitos con lavadoras, placas de inducción o cargadores.</p>
<p>Conviene saber también que un diferencial puede agrupar varios circuitos, y que si uno solo protege toda la vivienda, una fuga mínima en un aparato deja sin luz toda la casa. Repartir los circuitos entre dos o más diferenciales mejora la continuidad del servicio.</p>
<h3 class="wp-block-heading">7.3. Protección contra sobretensiones</h3>
<p>Una descarga atmosférica cercana o una maniobra en la red pueden provocar subidas de tensión de muy corta duración que dañan aparatos electrónicos. El protector contra sobretensiones, que se instala en el cuadro, las desvía a tierra. En zonas con tormentas frecuentes, o con equipos sensibles, es una protección de bajo coste y alto valor.</p>
<h3 class="wp-block-heading">7.4. ¿Y los fusibles?</h3>
<p>En los cuadros de vivienda modernos casi no se usan fusibles, porque el magnetotérmico se rearma y el fusible hay que sustituirlo. Se mantienen en la caja general de protección, en cuadros industriales y en protecciones específicas de alta capacidad de corte. Si en tu cuadro ves fusibles de rosca o de porcelana, es señal de una instalación antigua que merece una revisión.</p>

<h2 class="wp-block-heading">8. Mantenimiento: señales de que tu cuadro necesita atención</h2>
<p>Un cuadro no necesita cuidados diarios, pero tampoco es eterno. Estas son las señales que conviene no ignorar:</p>
<ul>
<li>Disparos repetidos del mismo magnetotérmico o del diferencial.</li>
<li>Olor a quemado, plástico caliente o decoloración en bornes y carcasas.</li>
<li>Zumbidos o chasquidos dentro del cuadro.</li>
<li>Palancas que no se mantienen rearmadas o que se notan flojas.</li>
<li>Humedad, óxido o restos de agua en el interior.</li>
<li>Falta de etiquetado: si no sabes qué protege cada interruptor, hay un riesgo añadido cuando alguien tenga que intervenir.</li>
</ul>
<p>Como medida de higiene, prueba el diferencial pulsando su botón «T» cada pocos meses: debe saltar al instante. En comunidades y locales, una revisión periódica con apriete de conexiones y, si procede, termografía, detecta los puntos calientes antes de que fallen; lo explicamos en nuestra guía de <a href="/blog/mantenimiento-electrico-comunidades-vecinos-locales-checklist">mantenimiento eléctrico para comunidades y locales</a>.</p>

<h2 class="wp-block-heading">9. Cuadros en Galicia: humedad, salitre y reservas</h2>
<p>El clima atlántico es un factor de diseño. En garajes, bajos, trasteros y viviendas cercanas a la costa, la humedad y el salitre corroen bornes, barras y mecanismos. Para estos entornos conviene elegir envolventes con un grado de protección adecuado, juntas en buen estado y, cuando el cuadro se sitúa en el exterior o en un garaje con condensación, valorar un cuadro estanco. También es buena práctica dejar siempre reserva de módulos: en Galicia muchas viviendas pasan de calefacción de gas a bomba de calor, o añaden un punto de recarga, y eso exige circuitos nuevos. Puedes ver cómo trabajamos estos proyectos en nuestro servicio de <a href="/servicios/cuadros-electricos">cuadros eléctricos a medida</a> y en la página de <a href="/servicios/cuadros-electricos/vigo">cuadros eléctricos en Vigo</a>.</p>

<h2 class="wp-block-heading">10. Qué debe entregarte el instalador</h2>
<p>Cuando se instala o se sustituye un cuadro, el trabajo no termina al cerrar la tapa. Una entrega correcta incluye:</p>
<ul>
<li>Cuadro <strong>etiquetado</strong>, con cada interruptor identificado por el circuito al que protege.</li>
<li>Un <strong>esquema unifilar</strong> actualizado, aunque sea sencillo, que muestre protecciones, calibres y secciones.</li>
<li>El resultado de las <strong>pruebas</strong> realizadas: continuidad de tierra, aislamiento y disparo de diferenciales.</li>
<li>El <strong>certificado de instalación</strong> cuando la actuación modifica sustancialmente la instalación, que explicamos en la guía sobre el <a href="/blog/boletin-electrico-cie-que-es-cuando-hace-falta">boletín eléctrico (CIE)</a>.</li>
</ul>

<h2 class="wp-block-heading">11. Preguntas frecuentes sobre cuadros eléctricos</h2>
<h3 class="wp-block-heading">¿Cada cuánto debe cambiarse un cuadro eléctrico?</h3>
<p>No hay una fecha de caducidad fija. Se cambia cuando está obsoleto (sin diferenciales, con fusibles antiguos), cuando no tiene reserva para nuevos circuitos o cuando presenta signos de deterioro. En viviendas con décadas de antigüedad es recomendable revisarlo.</p>
<h3 class="wp-block-heading">¿Puedo ampliar un cuadro existente en lugar de cambiarlo?</h3>
<p>Si hay espacio libre y la aparamenta existente es adecuada, se puede ampliar. Si el cuadro está lleno, es muy antiguo o sus protecciones no son las exigibles, sustituirlo suele ser más seguro y económico a medio plazo.</p>
<h3 class="wp-block-heading">¿Qué diferencia hay entre un cuadro doméstico y uno industrial?</h3>
<p>El doméstico se rige por la ITC-BT-25 y utiliza aparamenta modular de potencia moderada. El industrial maneja mayores corrientes, motores y automatismos, y se diseña como un conjunto con sus propias normas de verificación y su documentación específica.</p>
<h3 class="wp-block-heading">¿Es seguro abrir el cuadro para cambiar un automático?</h3>
<p>Manipular el interior del cuadro exige cortar el suministro, comprobar ausencia de tensión y conocer el esquema. Es un trabajo para alguien con la cualificación necesaria, sobre todo si afecta a protecciones y calibres.</p>
`;

const NORMATIVA = `
<h2 class="wp-block-heading">Qué instrucciones del REBT afectan directamente a un cuadro</h2>
<p>El Reglamento Electrotécnico para Baja Tensión (Real Decreto 842/2002) se desarrolla en instrucciones técnicas complementarias (ITC-BT). No todas se refieren al cuadro, pero un buen número de ellas lo condicionan. Esta es una guía rápida de las más relevantes:</p>
<table>
<thead><tr><th>Instrucción</th><th>De qué trata</th><th>Por qué importa en un cuadro</th></tr></thead>
<tbody>
<tr><td>ITC-BT-17</td><td>Dispositivos generales e individuales de mando y protección; interruptor de control de potencia</td><td>Define la cabecera del cuadro: interruptor general, protecciones generales y limitación de potencia</td></tr>
<tr><td>ITC-BT-22</td><td>Protección contra sobreintensidades</td><td>Exige proteger cada circuito frente a sobrecargas y cortocircuitos, con calibre acorde al cable</td></tr>
<tr><td>ITC-BT-23</td><td>Protección contra sobretensiones</td><td>Establece cuándo conviene o es necesario proteger la instalación frente a sobretensiones transitorias</td></tr>
<tr><td>ITC-BT-24</td><td>Protección contra contactos directos e indirectos</td><td>Base de los diferenciales y de las medidas de protección de las personas</td></tr>
<tr><td>ITC-BT-18</td><td>Instalaciones de puesta a tierra</td><td>La tierra condiciona la eficacia de los diferenciales</td></tr>
<tr><td>ITC-BT-19</td><td>Prescripciones generales de las instalaciones interiores</td><td>Secciones, identificación de conductores, conexiones y reparto de cargas</td></tr>
<tr><td>ITC-BT-25</td><td>Instalaciones interiores en viviendas: número de circuitos y características</td><td>Circuitos mínimos y secciones asociados al grado de electrificación</td></tr>
<tr><td>ITC-BT-28 y ITC-BT-30</td><td>Locales de pública concurrencia y locales de características especiales</td><td>Requisitos adicionales para locales de público, húmedos o con riesgo</td></tr>
<tr><td>ITC-BT-04 e ITC-BT-05</td><td>Documentación y puesta en servicio; verificaciones e inspecciones</td><td>Qué documentación hay que entregar y qué instalaciones se inspeccionan</td></tr>
</tbody>
</table>
<p>No es necesario memorizar el reglamento, pero sí saber que el cuadro no es un elemento «libre»: cada decisión sobre calibres, diferenciales o reparto de circuitos tiene respaldo, o incumplimiento, en alguna de estas instrucciones.</p>

<h2 class="wp-block-heading">Normas UNE de producto: la parte que no se ve</h2>
<p>Además del reglamento, los componentes y los conjuntos de aparamenta se fabrican y verifican conforme a normas de producto. Las más relevantes para un cuadro son:</p>
<ul>
<li><strong>UNE-EN 60898:</strong> interruptores automáticos magnetotérmicos de uso doméstico y análogo.</li>
<li><strong>UNE-EN 61008 y UNE-EN 61009:</strong> interruptores diferenciales, con y sin protección magnetotérmica incorporada.</li>
<li><strong>UNE-EN 60670:</strong> cajas y envolventes para instalaciones eléctricas fijas domésticas y análogas.</li>
<li><strong>UNE-EN 61439:</strong> conjuntos de aparamenta de baja tensión, la referencia para cuadros de mayor complejidad, industriales y terciarios, que exige verificar el diseño del conjunto, entre otras cosas por calentamiento y resistencia a cortocircuito.</li>
</ul>
<p>La utilidad práctica es que un cuadro bien resuelto usa aparamenta con marcado CE y de fabricantes reconocidos, y que el montador deja constancia de lo instalado. Un cuadro «cableado a ojo» con componentes de origen dudoso puede parecer igual por fuera y comportarse de forma muy distinta ante un cortocircuito.</p>

<h2 class="wp-block-heading">Una aclaración sobre el RITE</h2>
<p>El Reglamento de Instalaciones Térmicas en los Edificios (RITE) regula calefacción, climatización y agua caliente sanitaria, y no es una norma de cuadros eléctricos en sí. Se cruza con ellos solo porque los equipos térmicos se alimentan eléctricamente: el circuito que alimenta una bomba de calor o una caldera, con su protección en el cuadro, debe cumplir el REBT, y el equipo debe cumplir el RITE. Conviene tener clara esa distinción para no buscar en el RITE requisitos del cuadro que figuran en el REBT.</p>

<h2 class="wp-block-heading">Cómo se demuestra que un cuadro cumple</h2>
<p>Cumplir la norma y poder demostrarlo son cosas distintas, y la segunda es la que importa cuando llega una inspección, una venta o un siniestro. La documentación habitual es:</p>
<ol>
<li><strong>Esquema unifilar</strong> con circuitos, protecciones, calibres y secciones.</li>
<li><strong>Memoria técnica de diseño o proyecto,</strong> según la potencia y el tipo de instalación.</li>
<li><strong>Declaración de conformidad</strong> de los componentes y, en conjuntos complejos, la verificación del conjunto.</li>
<li><strong>Resultados de las pruebas:</strong> continuidad de los conductores de protección, aislamiento y funcionamiento de diferenciales.</li>
<li><strong>Certificado de instalación eléctrica,</strong> emitido por una empresa instaladora autorizada y registrado ante el órgano competente. En nuestra guía sobre el <a href="/blog/boletin-electrico-cie-que-es-cuando-hace-falta">boletín eléctrico</a> explicamos cuándo se exige y cómo se tramita.</li>
</ol>

<h2 class="wp-block-heading">Quién es responsable de qué</h2>
<p>La normativa reparte las responsabilidades. La empresa instaladora responde de que la instalación se ejecute conforme al reglamento y de emitir el certificado; el fabricante, de la conformidad de sus productos; y el titular de la instalación, de mantenerla en condiciones seguras y de pasar las inspecciones cuando le correspondan. Esto tiene consecuencias prácticas: contratar a quien no está autorizado, o no exigir la documentación, traslada el riesgo al propietario, que puede encontrarse sin cobertura del seguro o con problemas para dar de alta o ampliar el suministro.</p>
<p>En Galicia, el registro de las instalaciones y las inspecciones dependen del órgano autonómico competente en industria. Los procedimientos concretos y los formularios pueden variar, por lo que es prudente que lo gestione el propio instalador y confirmar el trámite aplicable a tu caso.</p>

<h2 class="wp-block-heading">Locales, comunidades e industria: requisitos adicionales</h2>
<p>El panorama cambia según el tipo de instalación:</p>
<ul>
<li><strong>Vivienda.</strong> Se aplica la ITC-BT-25: circuitos mínimos, diferenciales de 30 mA y una protección acorde con cada línea.</li>
<li><strong>Local de pública concurrencia</strong> (hostelería, comercio con aforo, espectáculos). Se añaden exigencias sobre alumbrado de emergencia y señalización, y suelen aplicarse inspecciones periódicas por un organismo de control.</li>
<li><strong>Locales húmedos o con riesgo.</strong> Cocinas industriales, lavanderías, garajes o instalaciones con polvo exigen envolventes con mayor grado de protección y medidas adicionales.</li>
<li><strong>Comunidades de vecinos.</strong> El cuadro de servicios generales alimenta ascensor, alumbrado, bombas y garaje, con sus requisitos y su documentación propios.</li>
<li><strong>Industria.</strong> Los cuadros se diseñan como conjuntos conforme a la UNE-EN 61439, con selectividad, protección de motores y, en muchos casos, automatismos.</li>
</ul>
<p>Si gestionas un negocio o una finca y quieres saber cómo se aplica esto a tu caso, nuestro servicio de <a href="/servicios/cuadros-electricos">cuadros eléctricos a medida</a> parte siempre de levantar las cargas reales y de documentar el resultado.</p>

<h2 class="wp-block-heading">Errores de cumplimiento más frecuentes en cuadros</h2>
<ul>
<li><strong>Calibres que no corresponden al cable,</strong> con automáticos mayores que la capacidad del conductor.</li>
<li><strong>Un único diferencial para toda la vivienda,</strong> sin reparto de circuitos, que reduce la continuidad del servicio.</li>
<li><strong>Falta de etiquetado y de esquema,</strong> que dificulta cualquier intervención y se considera una deficiencia.</li>
<li><strong>Cuadros saturados</strong> sin reserva, con cableado forzado y conexiones comprimidas.</li>
<li><strong>Envolventes inadecuadas para el entorno,</strong> por ejemplo cuadros de interior en garajes húmedos.</li>
<li><strong>Ausencia de tierra efectiva,</strong> que vuelve ineficaz la protección diferencial.</li>
<li><strong>Componentes sin marcado CE</strong> o de origen dudoso.</li>
<li><strong>Modificaciones sin legalizar,</strong> con circuitos añadidos que no figuran en el certificado.</li>
</ul>

<h2 class="wp-block-heading">Checklist rápido antes de dar por bueno un cuadro</h2>
<ol>
<li>¿Tiene interruptor general y protección diferencial de alta sensibilidad?</li>
<li>¿Cada circuito tiene su magnetotérmico, con calibre acorde al cable?</li>
<li>¿Están todos los interruptores etiquetados y existe un esquema?</li>
<li>¿Hay reserva de espacio para futuras ampliaciones?</li>
<li>¿La envolvente es adecuada al entorno (humedad, polvo, exterior)?</li>
<li>¿Se han medido y registrado tierra, aislamiento y disparo de diferenciales?</li>
<li>¿Hay certificado de instalación emitido por una empresa autorizada?</li>
</ol>
<p>Si alguna respuesta es «no» o «no lo sé», conviene una revisión. En nuestra guía sobre <a href="/blog/revision-instalacion-electrica-vivienda-antigua">cómo revisar una instalación antigua</a> tienes un recorrido completo, y en el servicio de <a href="/servicios/cuadros-electricos/pontevedra">cuadros eléctricos en Pontevedra</a> o en <a href="/servicios/cuadros-electricos/vigo">Vigo</a> puedes ver cómo lo abordamos.</p>

<h2 class="wp-block-heading">Dudas habituales sobre el cumplimiento normativo</h2>
<h3 class="wp-block-heading">¿Tengo que adaptar mi cuadro antiguo a la normativa actual?</h3>
<p>Una instalación existente no está obligada a adaptarse mientras no se modifique de forma sustancial, pero sí debe mantenerse en condiciones seguras. Si se modifica el cuadro o se amplía la potencia, la parte modificada debe cumplir el reglamento vigente.</p>
<h3 class="wp-block-heading">¿Quién puede firmar el certificado de un cuadro?</h3>
<p>Solo una empresa instaladora autorizada en baja tensión, con un responsable técnico acreditado. Un electricista sin esa habilitación puede hacer el trabajo, pero no puede legalizarlo.</p>
<h3 class="wp-block-heading">¿Es obligatorio el diferencial de 30 mA en vivienda?</h3>
<p>Sí, la normativa exige protección diferencial de alta sensibilidad en los circuitos de una vivienda. Que el cuadro de una vivienda antigua no lo tenga es una de las deficiencias más habituales.</p>
<h3 class="wp-block-heading">¿Qué pasa si se instala un cuadro sin cumplir la norma?</h3>
<p>Además del riesgo de seguridad, puede haber problemas para legalizar, dar de alta el suministro o reclamar al seguro tras un siniestro. La responsabilidad recae en quien ejecutó y en quien mantiene la instalación.</p>
`;

const EXTENSIONS: Record<string, string> = {
  "cuadros-electricos-funcionamiento-y-componentes": FUNCIONAMIENTO,
  "cuadros-electricos-regulaciones-y-normativa": NORMATIVA,
};

/** Inserta la ampliación justo antes del encabezado de conclusión del artículo original. */
export function extendLegacyHtml(slug: string, html: string): string {
  const extra = EXTENSIONS[slug];
  if (!extra) return html;
  const marker = html.search(/<span class="ez-toc-section" id="Conclusion/);
  const at = marker === -1 ? -1 : html.lastIndexOf("<h", marker);
  return at === -1 ? html + extra : html.slice(0, at) + extra + html.slice(at);
}
