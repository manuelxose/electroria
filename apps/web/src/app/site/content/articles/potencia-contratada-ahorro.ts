import type { EditorialArticle } from "./types";

export const article: EditorialArticle = {
  slug: "potencia-contratada-factura-luz-como-ajustarla",
  title: "Potencia contratada y factura de la luz: cómo saber cuánta necesitas y ajustarla sin riesgos",
  seoTitle: "Potencia contratada: cuánta necesitas",
  seoDescription:
    "Cómo calcular la potencia contratada que necesitas, qué cambia con la tarifa 2.0TD, cuándo conviene bajarla o subirla y qué comprobar antes para no sufrir cortes ni pagar de más.",
  summary:
    "Cómo saber cuánta potencia necesitas, qué pagas realmente por ella, cuándo conviene bajarla o subirla y qué revisar en la instalación antes de cambiarla.",
  category: "Mantenimiento y ahorro",
  categorySlug: "mantenimiento-y-ahorro",
  publishedAt: "2026-11-23T09:00:00",
  updatedAt: "2026-11-28T09:00:00",
  featuredImage: "/assets/images/blog/potencia-contratada-ahorro.webp",
  keywords: [
    "potencia contratada",
    "cuanta potencia necesito en casa",
    "bajar potencia contratada factura luz",
    "tarifa 2.0TD potencia",
  ],
  contentHtml: `
<p>Si miras una factura de la luz con atención, verás que una parte importante no depende de cuánta electricidad consumes, sino de cuánta <em>podrías</em> consumir en un momento dado. Es el término de potencia: lo pagas cada mes, con independencia de que ese mes estés de vacaciones o enciendas todos los electrodomésticos a la vez. Por eso contratar de más es una forma silenciosa de pagar por algo que no usas, y contratar de menos es la causa de que salte el general justo cuando más molesta.</p>
<p>Acertar con la potencia contratada es una de las pocas decisiones de ahorro que no requieren obra ni inversión. Pero tampoco es tan simple como «bajarla para pagar menos»: hay que conocer cuánto se consume realmente, cómo funciona la tarifa y qué puede soportar la instalación. Esta guía te explica cómo hacerlo con criterio, en una vivienda o un pequeño negocio.</p>

<h2>Qué es la potencia contratada, exactamente</h2>
<p>La potencia contratada, medida en kilovatios (kW), es la <strong>máxima potencia que puedes tener en funcionamiento a la vez</strong> sin que el sistema de control de tu suministro corte la corriente. No es la energía que consumes (eso son los kWh), sino el «tamaño de la tubería» por la que puede pasar la electricidad en un instante.</p>
<p>Una imagen que ayuda: la potencia es la anchura de la puerta; la energía, el número de personas que pasan a lo largo del mes. Una puerta ancha permite que muchas personas pasen a la vez, pero la mantienes abierta (y la pagas) aunque no pase nadie.</p>
<p>Hay que distinguir tres conceptos que se confunden a menudo:</p>
<ul>
<li><strong>Potencia contratada:</strong> la que figura en tu contrato y que pagas en el término fijo.</li>
<li><strong>Potencia instalada:</strong> la suma de la potencia de todos los aparatos de la vivienda. Casi nunca funcionan todos a la vez.</li>
<li><strong>Potencia máxima admisible por la instalación:</strong> lo que soportan físicamente el cableado, el cuadro y la derivación individual. Es el límite técnico, y se refleja en el certificado de la instalación.</li>
</ul>

<h2>Cómo se paga la potencia en la factura</h2>
<p>En el mercado doméstico y de pequeño comercio (suministros de hasta 15 kW), la tarifa de acceso vigente es la <strong>2.0TD</strong>, que se aplica desde 2021 y que distingue periodos horarios tanto para la energía como para la potencia. En líneas generales:</p>
<ul>
<li>La <strong>potencia</strong> se divide en dos periodos: uno de punta, en horario diurno de lunes a viernes laborables, y uno de valle, que cubre las noches, los fines de semana y los festivos. Puedes contratar potencias distintas en cada periodo.</li>
<li>La <strong>energía</strong> se divide en tres periodos: punta, llano y valle, con precios distintos según la hora.</li>
</ul>
<p>La consecuencia práctica es que la potencia en periodo valle suele ser mucho más barata que la de punta, y que tiene sentido contratar la potencia que de verdad necesitas en cada franja. Por ejemplo, si cargas un coche eléctrico por la noche, puedes necesitar más potencia en valle que durante el día. Los precios y los periodos concretos los fija la normativa y los publica tu comercializadora, y pueden actualizarse, por lo que conviene consultar el contrato vigente.</p>

<h2>Cómo saber cuánta potencia usas realmente</h2>
<p>La clave está en medir, no en estimar. Hay tres maneras de hacerlo, de menos a más precisa:</p>

<h3>1. Datos de tu factura</h3>
<p>Tu factura indica la potencia contratada. Con un contador inteligente, la distribuidora registra además el consumo cada hora. Algunas comercializadoras muestran en su área de cliente la potencia máxima demandada en los últimos meses.</p>

<h3>2. La curva de consumo de tu distribuidora</h3>
<p>Los contadores digitales almacenan el consumo hora a hora, y puedes descargar esos datos a través del área de cliente de tu distribuidora o de portales que los centralizan, previa autorización. La curva horaria muestra tus picos reales: ves cuánto consumes en la hora de máxima demanda y en qué momento ocurre. Sirve para decidir con datos y no a ojo. Ten en cuenta que la curva horaria promedia el consumo por hora, de modo que un pico de pocos minutos puede quedar suavizado.</p>

<h3>3. Un cálculo por aparatos</h3>
<p>Si no tienes datos, puedes estimar la <strong>demanda simultánea</strong> sumando los aparatos que realmente se usan a la vez. Haz una lista de los consumos grandes con su potencia, que figura en la placa de características o en el manual. Como orientación, estos son órdenes de magnitud habituales:</p>
<table>
<thead><tr><th>Aparato</th><th>Potencia aproximada</th></tr></thead>
<tbody>
<tr><td>Placa de inducción (varias zonas)</td><td>De 3 a 7 kW</td></tr>
<tr><td>Horno eléctrico</td><td>De 2 a 3,5 kW</td></tr>
<tr><td>Termo eléctrico</td><td>De 1,5 a 2,5 kW</td></tr>
<tr><td>Aire acondicionado o bomba de calor</td><td>De 1 a 3 kW por equipo</td></tr>
<tr><td>Lavadora, lavavajillas o secadora</td><td>De 1 a 2,5 kW</td></tr>
<tr><td>Radiadores eléctricos</td><td>De 1 a 2 kW por unidad</td></tr>
<tr><td>Cargador de vehículo eléctrico</td><td>De 3,7 a 7,4 kW o más</td></tr>
</tbody>
</table>
<p>Lo importante no es sumar todos, sino pensar en el <strong>peor momento realista</strong>: la hora de la cena en invierno, con horno, placa y calefacción, o una tarde de verano con el aire acondicionado y la lavadora. Esa suma, con un pequeño margen, es una buena aproximación de lo que necesitas. Recuerda que el potencial de ahorro está en lo que <em>no</em> funciona a la vez.</p>

<h2>Cuándo conviene bajarla</h2>
<p>Bajar la potencia contratada tiene sentido cuando:</p>
<ul>
<li>Tu curva de consumo muestra que nunca llegas ni a la mitad de la potencia contratada, durante un año completo.</li>
<li>Has cambiado hábitos o aparatos: por ejemplo, sustituiste una calefacción eléctrica por otra fuente.</li>
<li>Es una vivienda de uso ocasional o una segunda residencia, con pocos aparatos simultáneos.</li>
<li>El contrato se hizo hace años con una potencia estándar que no responde a tu uso real.</li>
</ul>
<p>Antes de bajarla, ten presente dos cosas. Una, que si luego necesitas volver a subirla, puede haber trámites y costes, por lo que conviene no apurar al límite. Otra, que debes comprobar que no hay picos puntuales que, con menos potencia, harían saltar el general.</p>

<h2>Cuándo conviene subirla</h2>
<p>Subirla es razonable cuando:</p>
<ul>
<li>El general salta con frecuencia al usar varios aparatos a la vez, y has descartado una avería.</li>
<li>Vas a añadir consumos importantes: climatización, placa de inducción, calefacción eléctrica o un punto de recarga.</li>
<li>Has ampliado la vivienda o el local, o cambiado de actividad.</li>
</ul>
<p>Antes de contratar más potencia, comprueba que la instalación puede soportarla. Y valora alternativas que evitan pagar potencia extra: repartir el uso de los grandes aparatos a lo largo del día, programar la lavadora o el termo en horas valle o instalar gestión de carga en el cargador del coche. Lo tienes explicado en nuestra guía sobre el <a href="/blog/punto-de-recarga-vehiculo-electrico-en-casa-garaje-comunitario">punto de recarga de vehículo eléctrico</a>.</p>

<h2>Lo que limita realmente la potencia: la instalación</h2>
<p>Una confusión muy común es creer que basta con llamar a la comercializadora y pedir más potencia. Pero la potencia contratada <strong>no puede superar lo que admite físicamente la instalación</strong>. Los puntos que la limitan son:</p>
<ul>
<li><strong>Derivación individual:</strong> el cable que une el contador con tu cuadro tiene una sección máxima, y por tanto una potencia máxima admisible. En viviendas antiguas puede ser baja.</li>
<li><strong>Cuadro y protecciones:</strong> el interruptor general y los magnetotérmicos deben ser acordes a la potencia que se contrata.</li>
<li><strong>Tipo de suministro:</strong> en monofásico, la potencia máxima es menor que en trifásico.</li>
<li><strong>Certificado de la instalación:</strong> la potencia máxima admisible figura en el documento que la legaliza, y la distribuidora puede pedirlo para aumentar la potencia.</li>
</ul>
<p>Cuando la instalación no soporta lo que necesitas, hay que actualizarla: cuadro, derivación y, si procede, certificado. Si quieres entender qué documento se necesita, lee nuestra guía sobre el <a href="/blog/boletin-electrico-cie-que-es-cuando-hace-falta">boletín eléctrico</a>. Y para dimensionar el cuadro a tus consumos actuales y futuros, puedes consultar el servicio de <a href="/servicios/cuadros-electricos">cuadros eléctricos</a>.</p>

<h2>Otras formas de reducir la factura sin tocar la potencia</h2>
<p>La potencia es solo una parte de la factura. Estas medidas complementarias suelen dar buenos resultados con poca inversión:</p>
<ul>
<li><strong>Desplazar consumos a las horas valle.</strong> Lavadora, lavavajillas, termo y carga del coche se pueden programar para la noche o los fines de semana.</li>
<li><strong>Revisar los aparatos que más gastan.</strong> Termos y radiadores eléctricos antiguos, neveras viejas y equipos en espera suman más de lo que parece.</li>
<li><strong>Iluminación eficiente.</strong> Sustituir lámparas antiguas por LED reduce el consumo de forma inmediata.</li>
<li><strong>Climatización eficiente.</strong> Una bomba de calor bien dimensionada consume mucho menos que la calefacción eléctrica directa.</li>
<li><strong>Revisar la tarifa y la comercializadora.</strong> Compara condiciones, sobre todo si tu consumo se concentra en ciertas horas.</li>
<li><strong>Medir antes de invertir.</strong> Un análisis del consumo por circuitos identifica los aparatos que más pesan y evita gastar en mejoras que no compensan.</li>
</ul>
<p>Si gestionas una vivienda turística, un local o una pequeña oficina, un estudio de eficiencia energética permite priorizar las mejoras con su coste y su retorno estimado, sin prometer ahorros que no se puedan justificar con las facturas. Es lo que hacemos en nuestro servicio de <a href="/servicios/eficiencia-energetica">eficiencia energética</a>.</p>

<h2>Autoconsumo y potencia: un matiz importante</h2>
<p>Instalar paneles solares no reduce por sí solo la potencia contratada. Los paneles generan energía solo cuando hay sol, y cuando no la hay (de noche, en días muy nublados) sigues necesitando tu potencia de la red. Por eso, con autoconsumo conviene analizar a qué horas consumes y cuánto de ese consumo puedes cubrir con la producción propia. El autoconsumo reduce la energía que compras, no necesariamente la potencia que necesitas. Dimensionar bien la instalación y el cuadro desde el principio evita problemas posteriores.</p>

<h2>Pequeños negocios y locales</h2>
<p>En un comercio, una oficina o un taller, la potencia contratada se vuelve un coste fijo relevante, y el consumo suele concentrarse en el horario de actividad. Algunas ideas específicas:</p>
<ul>
<li>Revisa si tu actividad realmente coincide con el periodo de punta de potencia o si puedes desplazar cargas, como la carga de baterías o los equipos de producción menos críticos.</li>
<li>Si tienes maquinaria con picos de arranque, considera arrancadores o variadores que reduzcan el pico. Un arranque brusco puede obligar a contratar más potencia solo por unos segundos.</li>
<li>Comprueba el equilibrio entre fases en trifásica: una mala distribución de cargas puede disparar el general aunque la potencia total sea suficiente.</li>
<li>Si vas a reformar o ampliar, revisa antes la potencia y el cuadro; es el momento más barato para dejar una instalación bien dimensionada.</li>
</ul>
<p>En locales con consumos críticos —cámaras frigoríficas, servidores— un mantenimiento periódico del cuadro evita disparos por conexiones deficientes, que a menudo se confunden con falta de potencia.</p>

<h2>Cómo se cambia la potencia: trámites básicos</h2>
<p>El procedimiento es sencillo, pero conviene seguirlo en orden:</p>
<ol>
<li><strong>Decide la potencia</strong> con datos de consumo o con un estudio de aparatos simultáneos.</li>
<li><strong>Comprueba la instalación:</strong> que cuadro, derivación y certificado admitan esa potencia.</li>
<li><strong>Solicita el cambio a tu comercializadora,</strong> que lo tramita con la distribuidora.</li>
<li><strong>Atiende los posibles requisitos:</strong> en subidas importantes la distribuidora puede exigir documentación o cobrar derechos de acceso o de extensión.</li>
<li><strong>Revisa la primera factura</strong> para confirmar que se aplica la nueva potencia.</li>
</ol>
<p>Las condiciones exactas (plazos, costes, limitaciones en la frecuencia de cambios) dependen de la normativa vigente y de tu comercializadora. Consulta antes de decidir y guarda la documentación.</p>

<h2>Errores frecuentes</h2>
<ul>
<li><strong>Bajar la potencia a ciegas</strong> sin mirar la curva de consumo, y descubrir después que salta el general.</li>
<li><strong>Subirla sin revisar la instalación,</strong> pagando más sin poder usarla.</li>
<li><strong>Confundir potencia con consumo:</strong> reducir el gasto en kWh no baja el término de potencia, y viceversa.</li>
<li><strong>Ignorar el periodo valle,</strong> contratando la misma potencia para todo el día cuando solo la necesitas de noche.</li>
<li><strong>Atribuir los disparos a la potencia</strong> cuando en realidad hay una avería o una conexión floja.</li>
<li><strong>Fiarse de estimaciones genéricas</strong> sin ajustar a los hábitos reales de la vivienda.</li>
</ul>

<h2>Preguntas frecuentes</h2>
<h3>¿Cuánta potencia necesito para una vivienda media?</h3>
<p>Depende de los aparatos que uses a la vez. Una vivienda con cocina eléctrica y climatización requiere más que una con gas y sin aire acondicionado. Lo fiable es mirar tu curva de consumo o sumar los aparatos que funcionan simultáneamente.</p>
<h3>¿Puedo contratar potencias distintas de día y de noche?</h3>
<p>En la tarifa 2.0TD hay dos periodos de potencia, punta y valle, y puedes elegir potencia distinta en cada uno. Esto es útil si, por ejemplo, cargas el coche por la noche.</p>
<h3>¿Por qué salta el general si tengo potencia de sobra?</h3>
<p>Puede deberse a una avería, a una conexión floja o a un pico breve que supera el límite. Antes de subir la potencia, conviene revisar la instalación y no darlo por hecho.</p>
<h3>¿Bajar la potencia siempre ahorra?</h3>
<p>Reduce el término fijo, pero solo compensa si no provoca cortes ni te obliga a volver a subirla. Hazlo con datos reales de consumo.</p>
<h3>¿Necesito obra para aumentar la potencia?</h3>
<p>Solo si la instalación actual no admite la nueva potencia. En ese caso hay que actualizar cuadro, derivación o certificado antes de contratar.</p>

<h2>En resumen</h2>
<p>La potencia contratada es el coste fijo que pagas por poder usar muchos aparatos a la vez. Ajustarla bien exige mirar tus consumos reales, entender los periodos de la tarifa y comprobar qué admite la instalación. Bajarla puede ahorrar si nunca usas lo que pagas, y subirla es necesario cuando hay disparos o nuevos consumos, siempre que la instalación lo permita. Y recuerda que otras medidas, como desplazar consumos a las horas valle o renovar los aparatos que más gastan, completan el ahorro.</p>
<p>Para hacer una primera estimación en un minuto, usa nuestra <a href="/calculadora-potencia">calculadora de potencia contratada</a>.</p>
<p>Si quieres que analicemos tu consumo y la instalación para decirte qué potencia te conviene, <a href="/contacto">pide presupuesto</a> o consulta nuestra página de <a href="/servicios/eficiencia-energetica/pontevedra">eficiencia energética</a>.</p>
`,
};
