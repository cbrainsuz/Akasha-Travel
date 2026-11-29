// Español — translated text only (slugs, images, prices, filters come from the English data).
import type { ContentPack } from './types';

const INCLUDED = ['Guía profesional', 'Transporte privado', 'Recogida y regreso al hotel', 'Entradas a todos los monumentos', 'Agua embotellada'];
const NOT_INCLUDED = ['Vuelos internacionales', 'Tasas de visado en tu país', 'Seguro de viaje internacional', 'Propinas para guía y conductor', 'Comidas y gastos personales'];

const es: ContentPack = {
  tours: {
    'samarkand-in-one-day': {
      title: 'Samarcanda en un día – Tour de maravillas eternas',
      location: 'Samarcanda', duration: '1 día', group: 'Hasta 12 personas',
      teaser: 'El Registán, Gur-e-Amir, Bibi-Janym y Shah-i-Zinda en un solo día con el ritmo perfecto.',
      overview: 'Descubre la belleza eterna de Samarcanda en un día inolvidable. Este tour cuidadosamente diseñado te lleva por los lugares más emblemáticos de la ciudad, desde la majestuosa plaza del Registán hasta la sagrada necrópolis de Shah-i-Zinda. Recorre siglos de historia, admira una arquitectura islámica impresionante y vive el ambiente local en el animado bazar de Siab.',
      itinerary: [
        { title: 'Recogida en el hotel y presentación', text: 'Conoce a tu guía en el hotel y comienza el viaje por la rica historia de Samarcanda. Por el camino, una breve introducción a la ciudad, a su papel en la Ruta de la Seda y al legado de Amir Timur.' },
        { title: 'Plaza del Registán', text: 'Sitúate en el corazón de la Samarcanda timúrida, rodeado por las madrasas de Ulugh Beg, Sher-Dor y Tilla-Kari. Tu guía te explica la astronomía, la caligrafía y los azulejos ocultos en cada fachada, con tiempo para explorar los patios y los talleres artesanos.' },
        { title: 'Mausoleo de Gur-e-Amir', text: 'Visita la cúpula turquesa acanalada que alberga la tumba de Amir Timur y sus descendientes. En el interior, el techo de papel maché dorado y la lápida de jade verde oscuro son de los interiores más impactantes de Asia Central.' },
        { title: 'Mezquita de Bibi-Janym', text: 'En su día una de las mayores mezquitas del mundo islámico, Bibi-Janym sigue impresionando por sus dimensiones. Después de la visita, cruza la calle hasta el bazar de Siab para comprar frutos secos, pan non recién hecho y hacer una pausa tranquila para comer.' },
        { title: 'Necrópolis de Shah-i-Zinda', text: 'Termina en la «avenida de los mausoleos», una estrecha calle de santuarios cubiertos con la mejor mayólica y terracota tallada de Samarcanda. La luz de última hora de la tarde hace brillar los azules: un final inolvidable antes de volver al hotel.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'bukhara-heritage-escape': {
      title: 'Escapada al patrimonio de Bujará',
      location: 'Bujará', duration: '1 día', group: 'Hasta 12 personas',
      teaser: 'Pasea por calles antiguas, explora monumentos emblemáticos y vive el espíritu eterno de Bujará en una escapada corta y perfectamente organizada.',
      overview: 'Bujará es un museo vivo con más de 140 monumentos protegidos, casi todos a poca distancia a pie unos de otros. Esta escapada de un día sigue las antiguas rutas de caravanas entre cúpulas comerciales, madrasas y tranquilas callejuelas residenciales, y termina al atardecer junto al estanque de Lyabi-Hauz con una taza de té verde.',
      itinerary: [
        { title: 'Recogida en el hotel y fortaleza del Ark', text: 'Empieza por el Ark, la ciudadela real donde vivieron los emires de Bujará durante más de un milenio. Recorre sus murallas y su salón del trono mientras tu guía te pone en contexto.' },
        { title: 'Mezquita Bolo-Hauz y mausoleo de Ismail Samani', text: 'Contempla las veinte esbeltas columnas de madera de Bolo-Hauz reflejadas en su estanque y después el mausoleo samánida del siglo X, una obra maestra temprana de la decoración en ladrillo.' },
        { title: 'Conjunto Po-i-Kalyan', text: 'Sitúate al pie del minarete Kalyan, de 47 metros, que hasta Gengis Kan decidió respetar, entre la mezquita Kalyan y la madrasa Mir-i-Arab, todavía en funcionamiento.' },
        { title: 'Cúpulas comerciales y talleres artesanos', text: 'Recorre los bazares cubiertos del siglo XVI en busca de bordados suzani, tijeras forjadas a mano y miniaturas, y conoce a los artesanos que todavía trabajan allí.' },
        { title: 'Lyabi-Hauz al atardecer', text: 'Relájate en el lugar de encuentro favorito de Bujará, junto a la madrasa Nadir Divan-Begi, y regreso al hotel.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'khiva-ancient-city-discovery': {
      title: 'Descubre la antigua ciudad de Jiva',
      location: 'Jiva', duration: '2 días', group: 'Hasta 10 personas',
      teaser: 'Dos días dentro de Itchan Kala, la ciudad interior amurallada que parece detenida en el siglo XIX.',
      overview: 'Itchan Kala, en Jiva, es una ciudad amurallada completa: minaretes, palacios, mezquitas y caravasares rodeados por murallas de adobe. En dos días sin prisas la explorarás a la hora dorada y de noche, cuando las multitudes se marchan y la ciudad solo se ilumina con faroles.',
      itinerary: [
        { title: 'Llegada y paseo desde la puerta Oeste', text: 'Llegada desde Urgench y entrada en la ciudad antigua por Ata Darvoza. Visita al minarete Kalta Minor, la fortaleza Kunya Ark y la madrasa de Mohammed Amin Khan, y subida a la torre de vigilancia para ver el atardecer sobre las murallas.' },
        { title: 'Noche en Itchan Kala', text: 'Cena en el patio de una madrasa restaurada y paseo a la luz de los faroles por las callejuelas vacías.' },
        { title: 'Mezquita Juma y palacio Tash-Hauli', text: 'Pasea por el bosque de 218 columnas de madera tallada de la mezquita Juma y después por los patios alicatados del harén de Tash-Hauli.' },
        { title: 'Minarete Islam Khoja y salida', text: 'Sube al minarete más alto de Jiva para disfrutar de una vista de 360°, almuerzo de despedida y traslado a Urgench.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'tashkent-city-highlights': {
      title: 'Lo mejor de Taskent',
      location: 'Taskent', duration: '2 días', group: 'Hasta 12 personas',
      teaser: 'Mosaicos soviéticos, estaciones de metro ornamentadas, el bazar Chorsu y la nueva cara de una capital moderna.',
      overview: 'Taskent es el lugar donde se encuentran el pasado y el futuro de Uzbekistán. Este tour de dos días combina el casco antiguo en torno a Khast Imam —que guarda uno de los Coranes más antiguos del mundo— con la arquitectura modernista soviética, el famoso metro decorado y los modernos bulevares del parque Tashkent City.',
      itinerary: [
        { title: 'Casco antiguo y Khast Imam', text: 'Visita el complejo Khast Imam y el Corán de Uthman, y sumérgete después en el bazar abovedado de Chorsu entre especias, frutos secos y pan recién hecho.' },
        { title: 'Ruta artística por el metro', text: 'Viaja entre las estaciones Kosmonavtlar, Alisher Navoi y Tashkent, con sus lámparas de araña: cada una es una declaración artística distinta.' },
        { title: 'Plaza de la Independencia y plaza Amir Timur', text: 'Recorre el corazón verde de la ciudad, desde los edificios del Senado hasta la estatua ecuestre de Amir Timur.' },
        { title: 'Tashkent City y Centro del Plov', text: 'Termina con un almuerzo en el Centro del Plov de Asia Central, donde el plov se cocina en calderos gigantes, y un paseo por el parque Tashkent City.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'shahrisabz-mountains-history-tour': {
      title: 'Shahrisabz: montañas e historia',
      location: 'Shahrisabz', duration: '2 días', group: 'Hasta 10 personas',
      teaser: 'Cruza el paso de Takhtakaracha hasta la ciudad natal de Amir Timur y su colosal palacio Ak-Saray.',
      overview: 'Sal de Samarcanda por el espectacular paso de Takhtakaracha para llegar a Shahrisabz, la «ciudad verde» donde nació Amir Timur. Combina las ruinas de su Palacio Blanco con una noche en una casa de huéspedes de montaña y una caminata sencilla por las estribaciones del Hissar.',
      itinerary: [
        { title: 'Paso de Takhtakaracha', text: 'Ruta hacia el sur desde Samarcanda con paradas para fotos a 1.700 m y fruta fresca de los puestos junto a la carretera.' },
        { title: 'Ak-Saray y Dorut Tilavat', text: 'Explora el portal de 65 metros del Palacio Blanco y la mezquita Kok Gumbaz, y alójate en una casa de huéspedes familiar.' },
        { title: 'Caminata por las estribaciones', text: 'Una caminata guiada de 3 a 4 horas entre nogales y senderos de pastores, con almuerzo de pícnic junto a un arroyo de montaña.' },
        { title: 'Regreso a Samarcanda', text: 'Vuelta por el paso con la luz de última hora de la tarde y llegada a Samarcanda para la cena.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'desert-yurt-experience-kyzylkum': {
      title: 'Desierto y yurta – Aventura en el Kyzylkum',
      location: 'Navoí', duration: '3 días', group: 'Hasta 14 personas',
      teaser: 'Paseos en camello, una noche bajo las estrellas en una yurta de fieltro y un baño en el lago Aydarkul.',
      overview: 'Cambia las ciudades por el silencio del Kyzylkum, el desierto de las «arenas rojas». Dormirás en un campamento de yurtas tradicionales de fieltro, montarás en camello por las dunas, compartirás historias junto al fuego con un cantor akyn kazajo y te refrescarás en el inmenso lago Aydarkul.',
      itinerary: [
        { title: 'Ruta a Nurata', text: 'Visita la fortaleza de Alejandro Magno y el manantial sagrado de Chashma antes de adentrarte en el desierto.' },
        { title: 'Campamento de yurtas y hoguera', text: 'Instalación en el campamento, cena y canciones populares junto al fuego, y observación de estrellas lejos de las luces de la ciudad.' },
        { title: 'Camellos y lago Aydarkul', text: 'Paseo en camello por las dunas al amanecer y traslado al lago Aydarkul para bañarse y almorzar pescado a la parrilla.' },
        { title: 'Pueblo de Sentob y regreso', text: 'Caminata por el pueblo de montaña de Sentob y traslado a Samarcanda o Bujará.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'samarkand-bukhara-express-journey': {
      title: 'Samarcanda y Bujará exprés',
      location: 'Samarcanda', duration: '3 días', group: 'Hasta 12 personas',
      teaser: 'Dos legendarias ciudades de la Ruta de la Seda unidas por el tren de alta velocidad Afrosiyob.',
      overview: 'La pareja imprescindible de Uzbekistán en solo tres días. Explora la monumental arquitectura timúrida de Samarcanda, viaja en el tren de alta velocidad Afrosiyob y pasa un día entero en el casco histórico peatonal de Bujará. Hoteles, billetes de tren y guías: todo organizado para ti.',
      itinerary: [
        { title: 'Lo mejor de Samarcanda', text: 'El Registán, Gur-e-Amir y Bibi-Janym con un guía local, y cena con vistas al Registán iluminado.' },
        { title: 'Shah-i-Zinda y tren Afrosiyob', text: 'Mañana en Shah-i-Zinda y el observatorio de Ulugh Beg, y después 90 minutos en tren de alta velocidad hasta Bujará.' },
        { title: 'Bujará, día completo', text: 'El Ark, Po-i-Kalyan, las cúpulas comerciales y Lyabi-Hauz, para terminar con una cena de despedida.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'fergana-valley-cultural-discovery': {
      title: 'Descubrimiento cultural del valle de Fergana',
      location: 'Fergana', duration: '2 días', group: 'Hasta 10 personas',
      teaser: 'Tejido de seda en Margilán, cerámica en Rishtán y el corazón verde de Uzbekistán.',
      overview: 'El valle de Fergana es la capital artesanal de Uzbekistán. Conoce a las familias que tejen seda ikat en Margilán desde hace generaciones, prueba el torno de alfarero en Rishtán y saborea la legendaria fruta y el pan del valle.',
      itinerary: [
        { title: 'Del paso de Kamchik a Kokand', text: 'Ruta panorámica desde Taskent por el paso de Kamchik y visita al palacio de Khudayar Khan en Kokand.' },
        { title: 'Fábrica de seda Yodgorlik', text: 'Descubre cada paso de la producción del ikat en Margilán, desde el capullo del gusano de seda hasta la tela teñida a mano.' },
        { title: 'Cerámica de Rishtán', text: 'Visita el taller de un maestro alfarero famoso por su esmalte turquesa «ishkor» y pinta tu propio plato.' },
        { title: 'Bazar de Kumtepa y regreso', text: 'Una mañana en el bazar tradicional, abierto de jueves a domingo, antes de regresar a Taskent.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'nurata-mountains-aydarkul-lake': {
      title: 'Montañas de Nurata y lago Aydarkul',
      location: 'Yizaj', duration: '1 día', group: 'Hasta 12 personas',
      teaser: 'Un día de pueblos de montaña, petroglifos y un baño en un lago en pleno desierto.',
      overview: 'Una refrescante excursión de un día desde Samarcanda a la cordillera de Nurata y al lago Aydarkul. Contempla petroglifos antiguos, almuerza con una familia del pueblo y báñate en un lago turquesa rodeado de desierto.',
      itinerary: [
        { title: 'Salida desde Samarcanda', text: 'Ruta hacia el norte entre campos de algodón y la estepa de Yizaj.' },
        { title: 'Petroglifos de Sarmishsay', text: 'Recorre un desfiladero con más de 4.000 grabados rupestres de hasta 5.000 años de antigüedad.' },
        { title: 'Almuerzo en el pueblo', text: 'Almuerzo casero con una familia local en las estribaciones de Nurata.' },
        { title: 'Lago Aydarkul', text: 'Tiempo libre para nadar y descansar en la orilla antes de volver a Samarcanda al anochecer.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
  },

  posts: {
    '5-essential-tips-for-traveling-uzbekistan': {
      title: '5 consejos esenciales para viajar por Uzbekistán como un experto',
      excerpt: 'Planifica tu ruta, usa los trenes rápidos y lleva la ropa adecuada: cinco consejos para viajar mejor.',
      intro: 'Viajar a Uzbekistán es una experiencia inolvidable: historia riquísima, arquitectura impresionante y una hospitalidad cálida. Pero para disfrutar de verdad del viaje y evitar errores habituales, conviene contar con algo de conocimiento local. Aquí tienes 5 consejos esenciales para viajar de forma inteligente y aprovechar al máximo tu viaje.',
      sections: [
        { heading: '1. Planifica tu ruta en torno a las ciudades principales', paragraphs: ['Los grandes atractivos de Uzbekistán están repartidos entre varias ciudades, así que la ruta importa. El itinerario clásico es Taskent → Samarcanda → Bujará → Jiva. Este orden ahorra tiempo y hace los desplazamientos más eficientes.', 'Si tienes poco tiempo, céntrate en Samarcanda y Bujará: ofrecen la experiencia cultural más rica.'] },
        { heading: '2. Usa trenes de alta velocidad en lugar de vuelos', paragraphs: ['El tren de alta velocidad Afrosiyob es una de las mejores formas de viajar entre ciudades. Es cómodo, rápido y fiable.', 'Hay vuelos, pero el tren suele ser más práctico y te permite disfrutar del paisaje.'] },
        { heading: '3. Vístete con sentido y respeta la cultura local', paragraphs: ['Uzbekistán es moderno, pero valora la tradición. No hay códigos de vestimenta estrictos, aunque se recomienda ropa discreta, sobre todo al visitar lugares religiosos.', 'La ropa ligera y transpirable es ideal por el clima cálido, pero lleva una capa extra para las noches.'] },
        { heading: '4. Lleva algo de efectivo en som uzbeko', paragraphs: ['En hoteles y restaurantes grandes aceptan tarjeta, pero en bazares, taxis y cafeterías pequeñas todavía prefieren efectivo. Hay cajeros fáciles de encontrar en todas las ciudades principales: saca som en lugar de dólares para obtener el mejor cambio.'] },
        { heading: '5. Compra una SIM local al llegar', paragraphs: ['Los datos móviles son baratos y rápidos. Con una SIM local es muy fácil usar los taxis Yandex Go, las apps de traducción y los mapas. Lleva tu pasaporte: el registro tarda unos diez minutos en cualquier tienda de Beeline, Ucell o Mobiuz.'] },
      ],
      quote: 'Uzbekistán sigue siendo un destino infravalorado, y eso lo hace aún más especial. Con la preparación adecuada, disfrutarás de un viaje fluido, auténtico y profundamente memorable.',
      outro: 'Si quieres una experiencia sin estrés, plantéate reservar un tour guiado que se encargue de todo —del transporte al itinerario— para que solo tengas que disfrutar del viaje.',
    },
    '10-reasons-uzbekistan-next-destination': {
      title: '10 razones por las que Uzbekistán debería ser tu próximo destino',
      excerpt: 'De la entrada sin visado a la gente más amable de la Ruta de la Seda: por qué es el momento de ir.',
      intro: 'Uzbekistán se ha convertido, casi sin hacer ruido, en uno de los destinos más gratificantes de Asia. Estas son diez razones por las que merece el primer puesto de tu lista.',
      sections: [
        { heading: '1–3. Arquitectura, historia y entrada fácil', paragraphs: ['Pocos lugares concentran tanta arquitectura de primer nivel en ciudades tan compactas. Samarcanda, Bujará y Jiva son Patrimonio de la Humanidad de la UNESCO, y los ciudadanos de más de 90 países pueden viajar sin visado o con un sencillo visado electrónico.'] },
        { heading: '4–6. Comida, hospitalidad y seguridad', paragraphs: ['El plov, la samsa y el pan recién salido del tandoor ya justifican el viaje. Los uzbekos son famosos por su hospitalidad —espera invitaciones a tomar el té— y el país figura siempre entre los más seguros de la región.'] },
        { heading: '7–10. Trenes, artesanía, naturaleza y precios', paragraphs: ['Modernos trenes de alta velocidad conectan las ciudades principales, los maestros artesanos todavía trabajan la seda, la cerámica y la madera, montañas y desiertos están a poca distancia y tu presupuesto rinde muchísimo.'] },
      ],
      quote: 'Aquí la Ruta de la Seda no es un museo: es un país vivo y acogedor que espera ser descubierto.',
      outro: '¿Listo para verlo con tus propios ojos? Explora nuestros tours o envíanos una solicitud y diseñaremos un viaje a tu medida.',
    },
    'ultimate-uzbekistan-travel-guide-2026': {
      title: 'Guía definitiva de Uzbekistán: ciudades, rutas y consejos (edición 2026)',
      excerpt: 'Todo lo que necesitas para planificar un primer viaje: ciudades, rutas, presupuesto y consejos prácticos.',
      intro: '¿Planeas tu primer viaje a Uzbekistán? Esta guía reúne todo lo que necesitas: adónde ir, cómo moverte entre ciudades, cuánto tiempo quedarte y cuánto cuesta.',
      sections: [
        { heading: 'Adónde ir', paragraphs: ['Taskent por su vida moderna y su metro; Samarcanda por su monumental arquitectura timúrida; Bujará por su centro medieval para recorrer a pie; Jiva por su ciudad amurallada perfectamente conservada. Añade el valle de Fergana por la artesanía o el Kyzylkum por las noches en el desierto.'] },
        { heading: 'Rutas recomendadas', paragraphs: ['7 días: Taskent – Samarcanda – Bujará. 10 días: añade Jiva en tren o en avión. 14 días: añade el valle de Fergana y una noche en yurta en el Kyzylkum.'] },
        { heading: 'Presupuesto y aspectos prácticos', paragraphs: ['Los viajeros de gama media gastan unos 70–120 $ al día, incluyendo hoteles boutique, trenes, guías y buena comida. En temporada alta, reserva los billetes del Afrosiyob con unas semanas de antelación.'] },
      ],
      quote: 'Tómatelo con calma: Uzbekistán recompensa a quien se detiene a tomar un té y conversar.',
      outro: '¿Quieres que preparemos la ruta por ti? Nuestro equipo planifica cada detalle, de la llegada a la salida.',
    },
    'samarkand-in-one-day-itinerary': {
      title: 'Samarcanda en un día: el itinerario perfecto para tu primera visita',
      excerpt: 'Un plan paso a paso para ver los grandes monumentos de Samarcanda en un solo día.',
      intro: '¿Solo tienes un día en Samarcanda? Con un comienzo temprano y una ruta bien pensada podrás ver todo lo esencial sin prisas.',
      sections: [
        { heading: 'Mañana: el Registán y Gur-e-Amir', paragraphs: ['Llega al Registán antes de las 9 para disfrutar de luz suave y poca gente, y camina diez minutos hasta el mausoleo de Gur-e-Amir, donde descansa Amir Timur.'] },
        { heading: 'Mediodía: Bibi-Janym y el bazar de Siab', paragraphs: ['Toma la calle peatonal hasta la colosal mezquita de Bibi-Janym y come entre los puestos del bazar de Siab.'] },
        { heading: 'Tarde: Shah-i-Zinda', paragraphs: ['Termina en la necrópolis de Shah-i-Zinda, donde el sol de la tarde hace brillar los azulejos. Vuelve al Registán al anochecer para ver el espectáculo de luces.'] },
      ],
      quote: 'Samarcanda al atardecer, viendo cómo se ilumina el Registán, es un momento que no olvidarás.',
      outro: '¿Prefieres ir con guía? Nuestro tour Samarcanda en un día sigue exactamente esta ruta, con recogida en el hotel.',
    },
    'bukhara-travel-guide': {
      title: 'Guía de viaje de Bujará: qué ver, qué comer y qué vivir',
      excerpt: 'Monumentos, hamanes, cúpulas comerciales y el mejor plov de la ciudad.',
      intro: 'Bujará es la ciudad con más encanto de Uzbekistán: un lugar para pasear, perderse y bajar el ritmo.',
      sections: [
        { heading: 'Qué ver', paragraphs: ['La fortaleza del Ark, el conjunto Po-i-Kalyan, Chor-Minor, la mezquita Bolo-Hauz y el mausoleo de los Samánidas son imprescindibles. La mayoría están a menos de 20 minutos a pie.'] },
        { heading: 'Qué comer', paragraphs: ['Prueba el plov de Bujará con garbanzos y pasas, el oshi sabzi y la samsa recién salida del horno de barro. Termina el día con un té verde en Lyabi-Hauz.'] },
        { heading: 'Qué vivir', paragraphs: ['Reserva un hamán tradicional, asiste a un espectáculo folclórico en la madrasa Nadir Divan-Begi y compra suzanis bordados a mano en las cúpulas comerciales.'] },
      ],
      quote: 'En Bujará, el mejor plan es no tener plan: camina y deja que la ciudad se revele.',
      outro: 'Únete a nuestra Escapada al patrimonio de Bujará para descubrir la ciudad con guía.',
    },
    'khiva-old-town-walking-guide': {
      title: 'El casco antiguo de Jiva: guía completa para un paseo por la historia',
      excerpt: 'Una ruta por libre por cada callejuela de Itchan Kala.',
      intro: 'Itchan Kala, en Jiva, se recorre de punta a punta en quince minutos, pero es tan rica que da para dos días completos.',
      sections: [
        { heading: 'Empieza en la puerta Oeste', paragraphs: ['Compra la entrada combinada en Ata Darvoza y dirígete directamente al minarete inacabado Kalta Minor y a la fortaleza Kunya Ark.'] },
        { heading: 'El corazón del casco antiguo', paragraphs: ['Continúa hasta la mezquita Juma, con sus 218 columnas de madera, y sube al minarete Islam Khoja para ver los tejados.'] },
        { heading: 'Dónde comer', paragraphs: ['Prueba el shivit oshi, los fideos verdes al eneldo de Jiva, y el tuxum barak, empanadillas de huevo, en una terraza con vistas a las murallas.'] },
      ],
      quote: 'Duerme dentro de las murallas: Jiva de noche es pura magia.',
      outro: 'Nuestro tour Descubre la antigua ciudad de Jiva incluye un paseo guiado nocturno.',
    },
    'top-7-hidden-gems-uzbekistan': {
      title: 'Las 7 joyas ocultas de Uzbekistán que la mayoría de turistas se pierde',
      excerpt: 'Siete lugares fuera de la ruta clásica que merecen el desvío.',
      intro: 'Más allá de las famosas ciudades de la Ruta de la Seda hay lugares que pocos viajeros llegan a ver. Estos son siete de nuestros favoritos.',
      sections: [
        { heading: 'Montañas y pueblos', paragraphs: ['1. El pueblo de Sentob, en las montañas de Nurata. 2. Los petroglifos de Sarmishsay. 3. El parque nacional de Zaamin, la «Suiza uzbeka».'] },
        { heading: 'Desiertos y fortalezas', paragraphs: ['4. Las fortalezas del desierto del antiguo Corasmia (Ayaz-Kala). 5. El Museo Savitsky de Nukus, hogar del arte vanguardista soviético prohibido.'] },
        { heading: 'Pueblos artesanos', paragraphs: ['6. Los talleres de cerámica de Rishtán. 7. Gijduvan, una dinastía familiar de alfareros cerca de Bujará.'] },
      ],
      quote: 'El verdadero Uzbekistán suele empezar donde paran los autobuses turísticos.',
      outro: 'Pídenos que añadamos cualquiera de estas joyas a tu itinerario a medida.',
    },
    'what-to-eat-in-uzbekistan': {
      title: 'Qué comer en Uzbekistán: platos tradicionales que debes probar',
      excerpt: 'Plov, samsa, lagman y mucho más: tu guía de la cocina uzbeka.',
      intro: 'La comida uzbeka es contundente, generosa y está muy ligada a la hospitalidad. Esto es lo que debes pedir.',
      sections: [
        { heading: 'Plov', paragraphs: ['El plato nacional: arroz, zanahoria, cordero y especias cocinados a fuego lento en un kazán. Cada región tiene su estilo: prueba el plov de boda de Taskent a la hora del almuerzo.'] },
        { heading: 'Samsa, lagman y shashlik', paragraphs: ['La samsa hojaldrada horneada en tandoor, los fideos lagman estirados a mano y las brochetas ahumadas de shashlik son los favoritos del día a día.'] },
        { heading: 'Pan y té', paragraphs: ['El pan non es sagrado: nunca lo pongas boca abajo. El té verde acompaña cada comida y se sirve tres veces para «casarlo».'] },
      ],
      quote: 'En Uzbekistán, una comida nunca es solo comida: es una invitación.',
      outro: 'Los amantes de la gastronomía pueden añadir una clase de cocina a cualquier tour.',
    },
    'best-time-to-visit-uzbekistan': {
      title: 'Mejor época para visitar Uzbekistán: clima, estaciones y consejos',
      excerpt: 'La primavera y el otoño son ideales, pero cada estación tiene su encanto.',
      intro: 'Uzbekistán tiene un clima marcadamente continental, así que elegir bien la fecha importa.',
      sections: [
        { heading: 'Primavera (marzo–mayo)', paragraphs: ['Temperaturas suaves, huertos en flor y la fiesta de Navruz en marzo. Nuestra estación favorita.'] },
        { heading: 'Verano (junio–agosto)', paragraphs: ['Calor en las ciudades (a menudo 40 °C), pero perfecto para montañas, lagos y visitas a primera hora.'] },
        { heading: 'Otoño e invierno', paragraphs: ['De septiembre a noviembre llega la temporada de cosecha y la luz dorada. El invierno es tranquilo, frío y muy económico.'] },
      ],
      quote: 'Ven en primavera o en otoño y tendrás lo mejor de todo.',
      outro: '¿No sabes cuándo ir? Dinos tus fechas y te aconsejaremos.',
    },
    'travel-uzbekistan-on-a-budget': {
      title: 'Cómo viajar por Uzbekistán con poco presupuesto (sin perderte lo mejor)',
      excerpt: 'Formas inteligentes de ahorrar en trenes, alojamiento y comida.',
      intro: 'Uzbekistán ya es un destino económico; así puedes hacer que tu dinero rinda aún más.',
      sections: [
        { heading: 'Transporte', paragraphs: ['Elige los trenes Sharq o convencionales en lugar del Afrosiyob, y usa Yandex Go en vez de los taxis de la calle.'] },
        { heading: 'Alojamiento', paragraphs: ['Las casas de huéspedes familiares ofrecen buenos desayunos y consejos locales por una fracción del precio de un hotel.'] },
        { heading: 'Visitas', paragraphs: ['Compra entradas combinadas en Jiva y Bujará, y visita los monumentos temprano, cuando aún no hay multitudes.'] },
      ],
      quote: 'Viajar con poco presupuesto aquí no significa perderse nada: significa conocer a más gente local.',
      outro: 'Pídenos un itinerario pensado para ahorrar.',
    },
    '10-must-see-attractions-uzbekistan': {
      title: '10 lugares imprescindibles de Uzbekistán',
      excerpt: 'Los diez lugares que todo viajero primerizo debería ver.',
      intro: 'Si solo vas a ver diez lugares en Uzbekistán, que sean estos.',
      sections: [
        { heading: 'Samarcanda', paragraphs: ['1. La plaza del Registán. 2. Shah-i-Zinda. 3. Gur-e-Amir.'] },
        { heading: 'Bujará', paragraphs: ['4. Po-i-Kalyan. 5. La fortaleza del Ark. 6. Lyabi-Hauz.'] },
        { heading: 'Jiva y más allá', paragraphs: ['7. Itchan Kala. 8. La mezquita Juma. 9. El metro de Taskent. 10. El lago Aydarkul.'] },
      ],
      quote: 'Cada uno de estos lugares cuenta un capítulo de la historia de la Ruta de la Seda.',
      outro: 'Los diez están incluidos en nuestros paquetes de tours.',
    },
    'first-time-travelers-guide-silk-road': {
      title: 'Guía de la Ruta de la Seda para primerizos',
      excerpt: 'Qué fue la Ruta de la Seda y cómo recorrerla hoy.',
      intro: 'La Ruta de la Seda nunca fue un único camino, sino una red de rutas que unía China con el Mediterráneo.',
      sections: [
        { heading: 'Un cruce de culturas', paragraphs: ['Los comerciantes transportaban seda, especias, papel e ideas a través de Samarcanda y Bujará, que se enriquecieron como centros caravaneros.'] },
        { heading: 'Recorrerla hoy', paragraphs: ['Hoy, trenes modernos unen las mismas ciudades-oasis. Alójate en un caravasar restaurado para sentir la historia.'] },
      ],
      quote: 'Recorrer la Ruta de la Seda es seguir 2.000 años de huellas.',
      outro: 'Nuestro Samarcanda y Bujará exprés es el primer viaje perfecto por la Ruta de la Seda.',
    },
    'samarkand-vs-bukhara': {
      title: 'Samarcanda o Bujará: ¿cuál elegir?',
      excerpt: '¿Monumentos grandiosos o ambiente medieval? Te ayudamos a elegir entre dos iconos.',
      intro: '¿Poco tiempo y tienes que elegir? Así se comparan las dos ciudades.',
      sections: [
        { heading: 'Elige Samarcanda si…', paragraphs: ['Buscas grandiosidad: el Registán, Bibi-Janym y Shah-i-Zinda quitan el aliento.'] },
        { heading: 'Elige Bujará si…', paragraphs: ['Prefieres el ambiente: un casco antiguo sin coches, casas de té y artesanos trabajando.'] },
      ],
      quote: '¿Sinceramente? Toma el tren de 90 minutos y visita las dos.',
      outro: 'Nuestro Samarcanda y Bujará exprés incluye ambas en tres días.',
    },
  },

  destinations: {
    uzbekistan: 'Uzbekistán', tajikistan: 'Tayikistán', kyrgyzstan: 'Kirguistán',
    kazakhstan: 'Kazajistán', turkmenistan: 'Turkmenistán', combined: 'Tours combinados',
  },

  faq: [
    { q: '¿Necesito visado para visitar Uzbekistán?', a: 'Muchas nacionalidades pueden entrar sin visado u obtener un visado electrónico. Te orientaremos según tu pasaporte antes de reservar.' },
    { q: '¿Cuál es la mejor época para viajar a Uzbekistán?', a: 'La primavera (abril–mayo) y el otoño (septiembre–octubre) ofrecen días cálidos y noches frescas, ideales para hacer turismo. El verano es perfecto para montañas y lagos.' },
    { q: '¿Vuestros tours son privados o en grupo?', a: 'Ambos. Cualquier tour puede reservarse en privado, y también organizamos salidas en grupos reducidos de hasta 12 personas en fechas fijas.' },
    { q: '¿Puedo personalizar mi itinerario?', a: 'Por supuesto. Cuéntanos tus fechas, intereses y presupuesto, y adaptaremos rutas, hoteles y guías a tu medida.' },
  ],

  comments: [
    'Acabo de volver de Uzbekistán y esto es totalmente cierto. El tren entre Samarcanda y Bujará era comodísimo, y tener un guía local marcó la diferencia: si no, nos habríamos perdido muchísima historia.',
    '¡Muy buenos consejos! No sabía lo importante que era planificar la ruta. Ojalá lo hubiera leído antes de mi viaje: perdí mucho tiempo yendo y viniendo entre ciudades 😅',
  ],

  pages: {
    home: {
      heroKicker: 'Te espera un viaje inolvidable',
      heroTitle: 'Descubre Asia Central',
      heroText: 'Vive la emoción de explorar los destinos más fascinantes del mundo con nuestros paquetes de viaje diseñados por expertos.',
      searchDests: ['Samarcanda, Uzbekistán', 'Bujará, Uzbekistán', 'Jiva, Uzbekistán', 'Taskent, Uzbekistán', 'Fergana, Uzbekistán', 'Kirguistán', 'Tayikistán', 'Kazajistán'],
      feats: [
        { t: 'Clientes encantados', d: 'Ofrecemos el mejor servicio<br>y experiencia a nuestros clientes.' },
        { t: 'Aventura auténtica', d: 'Hacemos vivir a nuestros clientes<br>una aventura de verdad.' },
        { t: 'Guías expertos', d: 'Solo trabajamos con<br>guías turísticos expertos.' },
        { t: 'Fechas flexibles', d: 'Nos adaptamos<br>a tus fechas de viaje.' },
      ],
      introTitle: 'Viajes sin esfuerzo,<br>servicio excepcional',
      introP1: 'Diseñamos viajes que van más allá del turismo: experiencias arraigadas en la cultura, la autenticidad y una comodidad sin complicaciones. De las antiguas ciudades de la Ruta de la Seda a paisajes ocultos que pocos turistas ven, cada itinerario se crea con cuidado para adaptarse a tus intereses, tu ritmo y tu forma de viajar.',
      introP2: 'Nuestra experiencia local hace que no te limites a visitar destinos: conectas de verdad con ellos.',
      introImgAlt: 'Viajera en una madrasa de Bujará',
      promo1Title: 'Escápate al paraíso',
      promo1Text: '¡Reserva ahora y ahorra un 20 %<br>en tu escapada!',
      promo2Title: 'La aventura<br>te espera',
      promo2Text: '¡Reserva un tour hoy y llévate<br>una excursión de senderismo GRATIS!',
      steps: [
        { t: 'Planificación', d: 'Planificamos qué hacer<br>cada día del viaje.' },
        { t: 'Reservas', d: 'Reservamos los hoteles<br>y traslados necesarios.' },
        { t: 'Preparación', d: 'Preparamos el alojamiento<br>y todo lo necesario.' },
        { t: 'Experiencia', d: 'Te ofrecemos el mejor viaje<br>con nuestro guía.' },
      ],
      qualityTitle: 'Solo la mejor calidad para ti',
      qualityText: 'Mereces la mejor calidad<br>para experiencias inolvidables.',
      qualityImgAlt: 'Plaza del Registán',
      stats: ['años de experiencia', 'destinos', 'clientes satisfechos', 'clientes atendidos'],
      testimonials: [
        { q: 'Todo estuvo perfectamente organizado, desde los guías hasta los hoteles. En Samarcanda y Bujará parecía que viajábamos atrás en el tiempo, y nuestro guía daba vida a cada historia. Muy recomendable para quien busque una experiencia cultural más profunda.', f: 'Clienta del Reino Unido' },
        { q: 'El viaje superó todas nuestras expectativas. El itinerario tenía el ritmo justo, el servicio fue excelente y descubrimos lugares que nunca habríamos encontrado por nuestra cuenta. Uzbekistán es precioso, y este equipo lo hizo todo muy fácil.', f: 'Cliente de Nueva Zelanda' },
      ],
      mustSeeTitle: '10 lugares<br>imprescindibles<br>de Uzbekistán',
      sideBlogTitles: ['Guía de la<br>Ruta de la Seda<br>para primerizos', 'Samarcanda o<br>Bujará: ¿cuál<br>elegir?'],
      newsletterText: 'Suscríbete a nuestro boletín y recibe ofertas de viaje exclusivas, consejos de expertos e inspiración para tus destinos. No te pierdas la aventura: ¡únete hoy a nuestra lista de correo!',
    },
    about: {
      intro: [
        'Somos un equipo de viajes local apasionado por mostrar la verdadera belleza de Uzbekistán. Gracias a nuestro profundo conocimiento de la historia, la cultura y las joyas ocultas de nuestro país, creamos viajes cuidadosamente diseñados que van más allá de las rutas turísticas habituales. De la icónica arquitectura de Samarcanda al encanto tranquilo de ciudades antiguas como Bujará y Jiva, cada experiencia está pensada para ofrecerte una conexión auténtica y memorable con Uzbekistán.',
        'Nuestro objetivo es sencillo: que tu viaje sea fluido, personal e inspirador. Nos encargamos de cada detalle, desde planificar las rutas y elegir a los mejores guías hasta garantizar tu comodidad durante todo el viaje. Tanto si vienes por primera vez como si vuelves para conocer más a fondo el país, estamos aquí para crear un viaje que se adapte a tu ritmo, tus intereses y tus expectativas.',
      ],
      services: [
        { t: 'Tours a medida', d: 'Itinerarios hechos a mano según tu ritmo, intereses y presupuesto' },
        { t: 'Tours urbanos y de un día', d: 'Paseos y excursiones guiadas en Samarcanda, Bujará, Jiva y Taskent' },
        { t: 'Billetes de tren y avión', d: 'Trenes Afrosiyob y vuelos nacionales reservados y coordinados con tu ruta' },
        { t: 'Hoteles y yurtas', d: 'Hoteles céntricos de 3 a 5*, hoteles boutique y campamentos de yurtas' },
        { t: 'Guías locales con licencia', d: 'Expertos narradores de historia, cultura y lugares ocultos' },
        { t: 'Asistencia 24/7', d: 'Ayuda con el visado electrónico / carta de invitación y asistencia por WhatsApp / Telegram' },
      ],
      roles: ['CEO', 'Operadora turística', 'Guía', 'Guía'],
      ceoQuote: '«Creo en ofrecer a nuestros clientes solo un servicio de viaje de la mejor calidad».',
    },
    contact: {
      addressHtml: 'Samarcanda,<br>Uzbekistán,<br>140100',
      hoursHtml: 'Lun – Vie<br>de 8:00 a 17:00',
    },
    uzbekistan: {
      cities: ['Samarcanda', 'Bujará', 'Jiva', 'Samarcanda'],
      paragraphs: [
        'Samarcanda es una de las ciudades habitadas de forma continua más antiguas del mundo, donde la historia se siente viva a cada paso. Antigua parada clave de la Ruta de la Seda, combina influencias persas, islámicas y centroasiáticas en una experiencia cultural única. La icónica plaza del Registán, con sus grandiosas madrasas cubiertas de intrincados azulejos azules, transmite una sensación de escala y belleza que pocos lugares igualan. Al recorrer la ciudad te rodean obras maestras de la arquitectura como Shah-i-Zinda y Gur-e-Amir, que cuentan historias de imperios, sabios y antiguas rutas comerciales.',
        'Más allá de sus monumentos, Samarcanda ofrece un ambiente cálido y auténtico que hace que el viaje sea profundamente personal. Los bazares locales están llenos de especias, pan recién hecho y dulces tradicionales, y el ritmo de vida es tranquilo en comparación con las grandes ciudades. Es un lugar donde explorar una historia riquísima durante el día y disfrutar por la noche de momentos sencillos y memorables, ya sea compartiendo un plov con los vecinos o viendo cómo se pone el sol sobre cúpulas centenarias.',
      ],
    },
  },
};

export default es;
