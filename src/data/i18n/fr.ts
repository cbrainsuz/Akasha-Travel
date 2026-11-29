// Français — translated text only (slugs, images, prices, filters come from the English data).
import type { ContentPack } from './types';

const INCLUDED = ['Guide professionnel', 'Transport privé', 'Prise en charge et retour à l’hôtel', 'Billets d’entrée de tous les monuments', 'Eau en bouteille'];
const NOT_INCLUDED = ['Vols internationaux', 'Frais de visa dans votre pays', 'Assurance voyage internationale', 'Pourboires pour le guide et le chauffeur', 'Repas et dépenses personnelles'];

const fr: ContentPack = {
  tours: {
    'samarkand-in-one-day': {
      title: 'Samarcande en une journée – Circuit des merveilles intemporelles',
      location: 'Samarcande', duration: '1 jour', group: 'Jusqu’à 12 personnes',
      teaser: 'Le Régistan, Gour-Emir, Bibi-Khanym et Chah-i-Zinda en une seule journée parfaitement rythmée.',
      overview: 'Découvrez la beauté intemporelle de Samarcande en une journée inoubliable. Ce circuit soigneusement conçu vous emmène vers les monuments les plus emblématiques de la ville, de la majestueuse place du Régistan à la nécropole sacrée de Chah-i-Zinda. Traversez des siècles d’histoire, admirez une architecture islamique à couper le souffle et vivez l’ambiance locale du bazar animé de Siab.',
      itinerary: [
        { title: 'Prise en charge à l’hôtel et présentation', text: 'Retrouvez votre guide à l’hôtel et plongez dans la riche histoire de Samarcande. En route, une courte introduction à la ville, à son rôle sur la route de la soie et à l’héritage d’Amir Timour.' },
        { title: 'Place du Régistan', text: 'Tenez-vous au cœur de la Samarcande timouride, encadrée par les médersas d’Ouloug Beg, de Cher-Dor et de Tilla-Kari. Votre guide décrypte l’astronomie, la calligraphie et les céramiques cachées dans chaque façade, avec du temps pour explorer les cours et les ateliers d’artisans.' },
        { title: 'Mausolée Gour-Emir', text: 'Visitez le dôme côtelé turquoise qui abrite le tombeau d’Amir Timour et de ses descendants. À l’intérieur, le plafond en papier mâché doré et la pierre tombale en jade vert sombre comptent parmi les intérieurs les plus saisissants d’Asie centrale.' },
        { title: 'Mosquée Bibi-Khanym', text: 'Autrefois l’une des plus grandes mosquées du monde islamique, Bibi-Khanym impressionne toujours par ses dimensions. Après la visite, traversez la rue vers le bazar de Siab pour des fruits secs, du pain non tout frais et une pause déjeuner tranquille.' },
        { title: 'Nécropole de Chah-i-Zinda', text: 'Terminez par « l’allée des mausolées », une ruelle de sanctuaires couverts des plus belles majoliques et terres cuites sculptées de Samarcande. La lumière de fin d’après-midi fait briller les bleus — une fin de journée inoubliable avant le retour à l’hôtel.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'bukhara-heritage-escape': {
      title: 'Escapade patrimoniale à Boukhara',
      location: 'Boukhara', duration: '1 jour', group: 'Jusqu’à 12 personnes',
      teaser: 'Flânez dans des rues millénaires, explorez des monuments emblématiques et ressentez l’esprit intemporel de Boukhara lors d’une courte escapade parfaitement organisée.',
      overview: 'Boukhara est un musée vivant de plus de 140 monuments protégés, presque tous accessibles à pied les uns des autres. Cette escapade d’une journée suit les anciennes routes caravanières à travers les coupoles marchandes, les médersas et les ruelles résidentielles paisibles, et se termine au coucher du soleil au bord du bassin de Lyab-i-Haouz, autour d’une tasse de thé vert.',
      itinerary: [
        { title: 'Prise en charge et forteresse de l’Ark', text: 'Commencez par l’Ark, la citadelle royale qui abrita les émirs de Boukhara pendant plus d’un millénaire. Parcourez ses remparts et sa salle du trône pendant que votre guide plante le décor de la journée.' },
        { title: 'Mosquée Bolo-Haouz et mausolée d’Ismaïl Samani', text: 'Admirez les vingt fines colonnes de bois de Bolo-Haouz se refléter dans son bassin, puis le mausolée samanide du Xe siècle, chef-d’œuvre précoce de l’ornementation en brique.' },
        { title: 'Ensemble Poi-Kalon', text: 'Tenez-vous au pied du minaret Kalon, haut de 47 mètres, que même Gengis Khan choisit d’épargner, entre la mosquée Kalon et la médersa Mir-i-Arab, toujours en activité.' },
        { title: 'Coupoles marchandes et ateliers d’artisans', text: 'Parcourez les bazars couverts du XVIe siècle à la recherche de broderies suzani, de ciseaux forgés à la main et de miniatures, et rencontrez les artisans qui y travaillent encore.' },
        { title: 'Lyab-i-Haouz au coucher du soleil', text: 'Détendez-vous au lieu de rendez-vous préféré de Boukhara, à côté de la médersa Nadir Divan-Begui, puis retour à votre hôtel.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'khiva-ancient-city-discovery': {
      title: 'Découverte de la cité antique de Khiva',
      location: 'Khiva', duration: '2 jours', group: 'Jusqu’à 10 personnes',
      teaser: 'Deux jours dans l’Itchan Kala, la ville intérieure fortifiée qui semble figée au XIXe siècle.',
      overview: 'L’Itchan Kala de Khiva est une ville fortifiée complète : minarets, palais, mosquées et caravansérails, le tout enserré dans des remparts de briques crues. Pendant deux jours sans précipitation, vous l’explorerez à l’heure dorée et de nuit, quand la foule s’en va et que la ville n’est plus éclairée que par des lanternes.',
      itinerary: [
        { title: 'Arrivée et balade depuis la porte Ouest', text: 'Arrivée depuis Ourguentch et entrée dans la vieille ville par Ata Darvoza. Visite du minaret Kalta Minor, de la forteresse Kounya Ark et de la médersa Mohammed Amin Khan, puis montée sur la tour de guet pour le coucher du soleil sur les remparts.' },
        { title: 'Soirée dans l’Itchan Kala', text: 'Dîner dans la cour d’une médersa restaurée, suivi d’une promenade aux lanternes dans les ruelles désertes.' },
        { title: 'Mosquée Djouma et palais Tach-Khaouli', text: 'Promenez-vous dans la forêt de 218 colonnes de bois sculpté de la mosquée Djouma, puis dans les cours carrelées du harem de Tach-Khaouli.' },
        { title: 'Minaret Islam Khodja et départ', text: 'Montez au plus haut minaret de Khiva pour un panorama à 360°, profitez d’un déjeuner d’adieu, puis transfert vers Ourguentch.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'tashkent-city-highlights': {
      title: 'Les incontournables de Tachkent',
      location: 'Tachkent', duration: '2 jours', group: 'Jusqu’à 12 personnes',
      teaser: 'Mosaïques soviétiques, stations de métro ornées, bazar Tchorsou et le nouveau visage d’une capitale moderne.',
      overview: 'Tachkent est le lieu où le passé et l’avenir de l’Ouzbékistan se rencontrent. Ce circuit de deux jours associe la vieille ville autour de Khast Imam — qui abrite l’un des plus anciens Corans du monde — à l’architecture moderniste soviétique, au célèbre métro décoré et aux boulevards modernes du parc Tashkent City.',
      itinerary: [
        { title: 'Vieille ville et Khast Imam', text: 'Visite de l’ensemble Khast Imam et du Coran d’Othman, puis plongée dans le bazar couvert de Tchorsou pour ses épices, ses fruits secs et son pain frais.' },
        { title: 'Le métro, une galerie d’art', text: 'Voyagez entre les stations Kosmonavtlar, Alicher Navoï et Tachkent, ornées de lustres — chacune est une déclaration artistique différente.' },
        { title: 'Place de l’Indépendance et place Amir Timour', text: 'Parcourez le cœur vert de la ville, des bâtiments du Sénat à la statue équestre d’Amir Timour.' },
        { title: 'Tashkent City et centre du plov', text: 'Terminez par un déjeuner au Centre du plov d’Asie centrale, où le plov cuit dans des chaudrons géants, puis promenez-vous dans le parc Tashkent City.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'shahrisabz-mountains-history-tour': {
      title: 'Chakhrisabz : montagnes et histoire',
      location: 'Chakhrisabz', duration: '2 jours', group: 'Jusqu’à 10 personnes',
      teaser: 'Franchissez le col de Takhtakaratcha jusqu’à la ville natale d’Amir Timour et son colossal palais Ak-Saraï.',
      overview: 'Quittez Samarcande par le spectaculaire col de Takhtakaratcha pour rejoindre Chakhrisabz, la « ville verte » où naquit Amir Timour. Associez les ruines de son Palais blanc à une nuit en maison d’hôtes de montagne et une randonnée facile dans les contreforts du Hissar.',
      itinerary: [
        { title: 'Col de Takhtakaratcha', text: 'Route vers le sud depuis Samarcande, avec arrêts photo à 1 700 m et fruits frais achetés aux étals du bord de la route.' },
        { title: 'Ak-Saraï et Dorout Tilavat', text: 'Découvrez le portail de 65 mètres du Palais blanc et la mosquée Kok Goumbaz, puis installation dans une maison d’hôtes familiale.' },
        { title: 'Randonnée dans les contreforts', text: 'Une marche guidée de 3 à 4 heures à travers les noyeraies et les sentiers de bergers, avec pique-nique au bord d’un torrent de montagne.' },
        { title: 'Retour à Samarcande', text: 'Retour par le col dans la lumière de fin d’après-midi et arrivée à Samarcande pour le dîner.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'desert-yurt-experience-kyzylkum': {
      title: 'Désert et yourte – Aventure dans le Kyzylkoum',
      location: 'Navoï', duration: '3 jours', group: 'Jusqu’à 14 personnes',
      teaser: 'Balades à dos de chameau, une nuit à la belle étoile dans une yourte de feutre et une baignade dans le lac Aïdarkoul.',
      overview: 'Échangez les villes contre le silence du Kyzylkoum, le désert des « sables rouges ». Vous dormirez dans un campement de yourtes traditionnelles en feutre, chevaucherez des chameaux à travers les dunes, partagerez des histoires autour du feu avec un chanteur akyn kazakh et vous rafraîchirez dans l’immense lac Aïdarkoul.',
      itinerary: [
        { title: 'Route vers Nourata', text: 'Visite de la forteresse d’Alexandre le Grand et de la source sacrée de Tchachma avant de poursuivre vers le désert.' },
        { title: 'Campement de yourtes et feu de camp', text: 'Installation au campement, dîner et chants traditionnels autour du feu, puis observation des étoiles loin de toute lumière urbaine.' },
        { title: 'Chameaux et lac Aïdarkoul', text: 'Balade à dos de chameau sur les dunes au lever du soleil, puis route vers le lac Aïdarkoul pour une baignade et un déjeuner de poisson grillé.' },
        { title: 'Village de Sentob et retour', text: 'Randonnée dans le village de montagne de Sentob, puis transfert vers Samarcande ou Boukhara.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'samarkand-bukhara-express-journey': {
      title: 'Samarcande et Boukhara express',
      location: 'Samarcande', duration: '3 jours', group: 'Jusqu’à 12 personnes',
      teaser: 'Deux villes légendaires de la route de la soie reliées par le train à grande vitesse Afrosiyob.',
      overview: 'Le duo incontournable de l’Ouzbékistan en seulement trois jours. Explorez l’architecture timouride monumentale de Samarcande, embarquez à bord du train à grande vitesse Afrosiyob et passez une journée entière dans le centre historique piéton de Boukhara. Hôtels, billets de train et guides sont organisés pour vous.',
      itinerary: [
        { title: 'Les incontournables de Samarcande', text: 'Le Régistan, Gour-Emir et Bibi-Khanym avec un guide local, puis dîner avec vue sur le Régistan illuminé.' },
        { title: 'Chah-i-Zinda et train Afrosiyob', text: 'Matinée à Chah-i-Zinda et à l’observatoire d’Ouloug Beg, puis 90 minutes de train à grande vitesse jusqu’à Boukhara.' },
        { title: 'Boukhara, journée complète', text: 'L’Ark, Poi-Kalon, les coupoles marchandes et Lyab-i-Haouz, pour finir par un dîner d’adieu.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'fergana-valley-cultural-discovery': {
      title: 'Découverte culturelle de la vallée de Ferghana',
      location: 'Ferghana', duration: '2 jours', group: 'Jusqu’à 10 personnes',
      teaser: 'Tissage de la soie à Marguilan, céramique à Richtan et le cœur verdoyant de l’Ouzbékistan.',
      overview: 'La vallée de Ferghana est la capitale artisanale de l’Ouzbékistan. Rencontrez les familles qui tissent la soie ikat à Marguilan depuis des générations, essayez le tour de potier à Richtan et goûtez aux fruits et aux pains légendaires de la vallée.',
      itinerary: [
        { title: 'Du col de Kamtchik à Kokand', text: 'Route panoramique depuis Tachkent par le col de Kamtchik, puis visite du palais de Khoudayar Khan à Kokand.' },
        { title: 'Fabrique de soie Yodgorlik', text: 'Découvrez chaque étape de la fabrication de l’ikat à Marguilan, du cocon de ver à soie au tissu teint à la main.' },
        { title: 'Céramiques de Richtan', text: 'Visitez l’atelier d’un maître potier réputé pour sa glaçure turquoise « ichkor » et peignez votre propre assiette.' },
        { title: 'Bazar de Koumtepa et retour', text: 'Une matinée au bazar traditionnel, ouvert du jeudi au dimanche, avant le retour à Tachkent.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'nurata-mountains-aydarkul-lake': {
      title: 'Monts Nourata et lac Aïdarkoul',
      location: 'Djizak', duration: '1 jour', group: 'Jusqu’à 12 personnes',
      teaser: 'Une journée de villages de montagne, de pétroglyphes et de baignade dans un lac du désert.',
      overview: 'Une excursion rafraîchissante d’une journée depuis Samarcande vers la chaîne de Nourata et le lac Aïdarkoul. Découvrez des pétroglyphes anciens, déjeunez chez une famille du village et baignez-vous dans un lac turquoise entouré de désert.',
      itinerary: [
        { title: 'Départ de Samarcande', text: 'Route vers le nord à travers les champs de coton et la steppe de Djizak.' },
        { title: 'Pétroglyphes de Sarmichsaï', text: 'Parcourez une gorge abritant plus de 4 000 gravures rupestres, dont certaines remontent à 5 000 ans.' },
        { title: 'Déjeuner au village', text: 'Déjeuner fait maison chez une famille locale dans les contreforts de Nourata.' },
        { title: 'Lac Aïdarkoul', text: 'Temps libre pour se baigner et se détendre sur la rive avant le retour à Samarcande en soirée.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
  },

  posts: {
    '5-essential-tips-for-traveling-uzbekistan': {
      title: '5 conseils essentiels pour voyager en Ouzbékistan comme un pro',
      excerpt: 'Planifiez votre itinéraire, prenez les trains rapides et emportez les bons vêtements : cinq conseils pour voyager malin.',
      intro: 'Voyager en Ouzbékistan est une expérience inoubliable : une histoire riche, une architecture spectaculaire et une hospitalité chaleureuse. Mais pour vraiment profiter de votre séjour et éviter les erreurs courantes, un peu de savoir local est précieux. Voici 5 conseils essentiels pour voyager malin et tirer le meilleur parti de votre voyage.',
      sections: [
        { heading: '1. Construisez votre itinéraire autour des grandes villes', paragraphs: ['Les incontournables de l’Ouzbékistan sont répartis entre plusieurs villes : votre itinéraire compte donc. Le parcours classique est Tachkent → Samarcande → Boukhara → Khiva. Cet enchaînement fait gagner du temps et rend les trajets efficaces.', 'Si vous manquez de temps, concentrez-vous sur Samarcande et Boukhara : ce sont elles qui offrent l’expérience culturelle la plus riche.'] },
        { heading: '2. Préférez les trains à grande vitesse aux vols', paragraphs: ['Le train à grande vitesse Afrosiyob est l’un des meilleurs moyens de voyager entre les villes. Il est confortable, rapide et fiable.', 'Il existe des vols, mais le train est généralement plus pratique et vous permet de profiter des paysages.'] },
        { heading: '3. Habillez-vous avec soin et respectez la culture locale', paragraphs: ['L’Ouzbékistan est moderne mais reste attaché à ses traditions. Il n’y a pas de code vestimentaire strict, mais une tenue sobre est recommandée, surtout pour visiter les sites religieux.', 'Des vêtements légers et respirants sont idéaux sous ce climat chaud, mais prévoyez une couche pour les soirées.'] },
        { heading: '4. Ayez un peu d’espèces en soums ouzbeks', paragraphs: ['Les cartes sont acceptées dans les hôtels et les grands restaurants, mais les bazars, les taxis et les petits cafés préfèrent encore les espèces. Les distributeurs sont faciles à trouver dans toutes les grandes villes : retirez des soums plutôt que des dollars pour obtenir le meilleur taux.'] },
        { heading: '5. Achetez une carte SIM locale dès votre arrivée', paragraphs: ['Les données mobiles sont bon marché et rapides. Une SIM locale facilite les taxis Yandex Go, les applications de traduction et les cartes. Munissez-vous de votre passeport : l’enregistrement prend une dizaine de minutes dans n’importe quelle boutique Beeline, Ucell ou Mobiuz.'] },
      ],
      quote: 'L’Ouzbékistan reste une destination sous-estimée, ce qui la rend d’autant plus spéciale. Avec une bonne préparation, vous profiterez d’un voyage fluide, authentique et profondément mémorable.',
      outro: 'Pour une expérience sans stress, pensez à réserver un circuit guidé qui s’occupe de tout — du transport à l’itinéraire — pour que vous puissiez simplement profiter du voyage.',
    },
    '10-reasons-uzbekistan-next-destination': {
      title: '10 raisons de faire de l’Ouzbékistan votre prochaine destination',
      excerpt: 'De l’entrée sans visa aux habitants les plus accueillants de la route de la soie : pourquoi c’est le moment d’y aller.',
      intro: 'L’Ouzbékistan est discrètement devenu l’une des destinations les plus enrichissantes d’Asie. Voici dix raisons pour lesquelles il mérite la première place sur votre liste.',
      sections: [
        { heading: '1 à 3. Architecture, histoire et entrée facile', paragraphs: ['Peu d’endroits concentrent autant d’architecture de premier plan dans des villes aussi compactes. Samarcande, Boukhara et Khiva sont toutes inscrites au patrimoine mondial de l’UNESCO, et les ressortissants de plus de 90 pays peuvent désormais s’y rendre sans visa ou avec un simple e-visa.'] },
        { heading: '4 à 6. Gastronomie, hospitalité et sécurité', paragraphs: ['Le plov, les samsas et le pain tout juste sorti du tandoor justifient à eux seuls le voyage. Les Ouzbeks sont réputés pour leur hospitalité — attendez-vous à être invité à prendre le thé — et le pays figure régulièrement parmi les plus sûrs de la région.'] },
        { heading: '7 à 10. Trains, artisanat, nature et budget', paragraphs: ['Des trains modernes à grande vitesse relient les grandes villes, des maîtres artisans travaillent encore la soie, la céramique et le bois, montagnes et déserts ne sont qu’à quelques heures de route, et votre budget va remarquablement loin.'] },
      ],
      quote: 'Ici, la route de la soie n’est pas un musée : c’est un pays vivant et accueillant qui n’attend que d’être exploré.',
      outro: 'Prêt à le découvrir par vous-même ? Parcourez nos circuits ou envoyez-nous une demande, et nous créerons un voyage sur mesure.',
    },
    'ultimate-uzbekistan-travel-guide-2026': {
      title: 'Le guide ultime de l’Ouzbékistan : villes, itinéraires et conseils (édition 2026)',
      excerpt: 'Tout ce qu’il faut pour préparer un premier voyage : villes, itinéraires, budget et conseils pratiques.',
      intro: 'Vous préparez votre premier voyage en Ouzbékistan ? Ce guide réunit l’essentiel : où aller, comment circuler entre les villes, combien de temps rester et combien cela coûte.',
      sections: [
        { heading: 'Où aller', paragraphs: ['Tachkent pour la vie moderne et le métro ; Samarcande pour l’architecture timouride monumentale ; Boukhara pour son centre médiéval à parcourir à pied ; Khiva pour sa ville fortifiée parfaitement préservée. Ajoutez la vallée de Ferghana pour l’artisanat ou le Kyzylkoum pour des nuits dans le désert.'] },
        { heading: 'Itinéraires conseillés', paragraphs: ['7 jours : Tachkent – Samarcande – Boukhara. 10 jours : ajoutez Khiva en train ou en avion. 14 jours : ajoutez la vallée de Ferghana et une nuit en yourte dans le Kyzylkoum.'] },
        { heading: 'Budget et aspects pratiques', paragraphs: ['Les voyageurs en milieu de gamme dépensent environ 70 à 120 $ par jour, hôtels de charme, trains, guides et bonne cuisine compris. Réservez les billets de l’Afrosiyob quelques semaines à l’avance en haute saison.'] },
      ],
      quote: 'Prenez votre temps : l’Ouzbékistan récompense ceux qui s’attardent autour d’un thé et d’une conversation.',
      outro: 'Vous voulez que nous construisions l’itinéraire pour vous ? Notre équipe s’occupe de chaque détail, de l’arrivée au départ.',
    },
    'samarkand-in-one-day-itinerary': {
      title: 'Samarcande en une journée : l’itinéraire idéal pour une première visite',
      excerpt: 'Un programme étape par étape pour voir les plus grands monuments de Samarcande en une seule journée.',
      intro: 'Vous n’avez qu’une journée à Samarcande ? Avec un départ matinal et un itinéraire bien pensé, vous pouvez voir tous les sites essentiels sans vous presser.',
      sections: [
        { heading: 'Matin : le Régistan et Gour-Emir', paragraphs: ['Arrivez au Régistan avant 9 h pour une lumière douce et peu de monde, puis marchez dix minutes jusqu’au mausolée Gour-Emir, où repose Amir Timour.'] },
        { heading: 'Midi : Bibi-Khanym et le bazar de Siab', paragraphs: ['Empruntez la rue piétonne jusqu’à la colossale mosquée Bibi-Khanym et déjeunez parmi les étals du bazar de Siab.'] },
        { heading: 'Après-midi : Chah-i-Zinda', paragraphs: ['Terminez à la nécropole de Chah-i-Zinda, où le soleil de fin d’après-midi fait briller les céramiques. Revenez au Régistan à la nuit tombée pour le spectacle de lumières.'] },
      ],
      quote: 'Samarcande au coucher du soleil, en regardant le Régistan s’illuminer : un moment que vous n’oublierez pas.',
      outro: 'Vous préférez un guide ? Notre circuit « Samarcande en une journée » suit exactement cet itinéraire, avec prise en charge à l’hôtel.',
    },
    'bukhara-travel-guide': {
      title: 'Guide de voyage de Boukhara : que voir, que manger, que vivre',
      excerpt: 'Monuments, hammams, coupoles marchandes et le meilleur plov de la ville.',
      intro: 'Boukhara est la ville la plus envoûtante d’Ouzbékistan : un lieu où flâner, se perdre et ralentir.',
      sections: [
        { heading: 'Que voir', paragraphs: ['La forteresse de l’Ark, l’ensemble Poi-Kalon, Tchor-Minor, la mosquée Bolo-Haouz et le mausolée des Samanides sont incontournables. La plupart se trouvent à moins de 20 minutes à pied.'] },
        { heading: 'Que manger', paragraphs: ['Goûtez le plov de Boukhara aux pois chiches et aux raisins secs, l’ochi sabzi et les samsas tout juste sortis du four en terre. Terminez la journée par un thé vert à Lyab-i-Haouz.'] },
        { heading: 'Que vivre', paragraphs: ['Réservez un hammam traditionnel, assistez à un spectacle folklorique à la médersa Nadir Divan-Begui et achetez des suzanis brodés à la main sous les coupoles marchandes.'] },
      ],
      quote: 'À Boukhara, le meilleur programme est de ne pas en avoir : marchez et laissez la ville se révéler.',
      outro: 'Rejoignez notre Escapade patrimoniale à Boukhara pour une découverte guidée de la ville.',
    },
    'khiva-old-town-walking-guide': {
      title: 'La vieille ville de Khiva : guide complet d’une promenade à travers l’histoire',
      excerpt: 'Un itinéraire en autonomie à travers chaque ruelle de l’Itchan Kala.',
      intro: 'L’Itchan Kala de Khiva se traverse à pied en quinze minutes, mais elle est assez riche pour remplir deux journées entières.',
      sections: [
        { heading: 'Commencez par la porte Ouest', paragraphs: ['Achetez votre billet combiné à Ata Darvoza, puis dirigez-vous vers le minaret inachevé de Kalta Minor et la forteresse Kounya Ark.'] },
        { heading: 'Le cœur de la vieille ville', paragraphs: ['Continuez vers la mosquée Djouma et ses 218 colonnes de bois, puis montez au minaret Islam Khodja pour une vue sur les toits.'] },
        { heading: 'Où manger', paragraphs: ['Goûtez le chivit ochi, les nouilles vertes à l’aneth de Khiva, et les tukhum barak, des raviolis à l’œuf, sur une terrasse donnant sur les remparts.'] },
      ],
      quote: 'Passez la nuit à l’intérieur des remparts : Khiva après la tombée de la nuit, c’est de la pure magie.',
      outro: 'Notre circuit Découverte de la cité antique de Khiva comprend une promenade guidée en soirée.',
    },
    'top-7-hidden-gems-uzbekistan': {
      title: 'Les 7 trésors cachés de l’Ouzbékistan que la plupart des touristes manquent',
      excerpt: 'Sept lieux hors des sentiers battus qui valent le détour.',
      intro: 'Au-delà des célèbres villes de la route de la soie se trouvent des lieux que peu de voyageurs découvrent. Voici sept de nos favoris.',
      sections: [
        { heading: 'Montagnes et villages', paragraphs: ['1. Le village de Sentob dans les monts Nourata. 2. Les pétroglyphes de Sarmichsaï. 3. Le parc national de Zaamin, la « Suisse ouzbèke ».'] },
        { heading: 'Déserts et forteresses', paragraphs: ['4. Les forteresses du désert de l’ancien Khorezm (Ayaz-Kala). 5. Le musée Savitsky à Noukous, qui abrite l’art d’avant-garde soviétique interdit.'] },
        { heading: 'Villes d’artisans', paragraphs: ['6. Les ateliers de céramique de Richtan. 7. Guijdouvan, une dynastie familiale de potiers près de Boukhara.'] },
      ],
      quote: 'Le véritable Ouzbékistan commence souvent là où s’arrêtent les cars de touristes.',
      outro: 'Demandez-nous d’ajouter l’un de ces trésors à votre itinéraire sur mesure.',
    },
    'what-to-eat-in-uzbekistan': {
      title: 'Que manger en Ouzbékistan : les plats traditionnels à goûter absolument',
      excerpt: 'Plov, samsa, lagman et plus encore : votre guide de la cuisine ouzbèke.',
      intro: 'La cuisine ouzbèke est copieuse, généreuse et profondément liée à l’hospitalité. Voici ce qu’il faut commander.',
      sections: [
        { heading: 'Le plov', paragraphs: ['Le plat national : riz, carottes, agneau et épices mijotés dans un kazan. Chaque région a son style — goûtez le plov de mariage de Tachkent à l’heure du déjeuner.'] },
        { heading: 'Samsa, lagman et chachlik', paragraphs: ['Les samsas feuilletés cuits au tandoor, les nouilles lagman tirées à la main et les brochettes de chachlik fumées sont les favoris du quotidien.'] },
        { heading: 'Le pain et le thé', paragraphs: ['Le pain non est sacré : ne le posez jamais à l’envers. Le thé vert accompagne chaque repas et se verse trois fois pour le « marier ».'] },
      ],
      quote: 'En Ouzbékistan, un repas n’est jamais seulement de la nourriture : c’est une invitation.',
      outro: 'Les gourmands peuvent ajouter un cours de cuisine à n’importe quel circuit.',
    },
    'best-time-to-visit-uzbekistan': {
      title: 'Quand partir en Ouzbékistan : météo, saisons et conseils de voyage',
      excerpt: 'Le printemps et l’automne sont idéaux, mais chaque saison a son charme.',
      intro: 'L’Ouzbékistan connaît un climat continental très marqué : le choix de la période compte.',
      sections: [
        { heading: 'Printemps (mars–mai)', paragraphs: ['Températures douces, vergers en fleurs et fête de Navrouz en mars. Notre saison préférée.'] },
        { heading: 'Été (juin–août)', paragraphs: ['Chaud en ville (souvent 40 °C), mais parfait pour les montagnes, les lacs et les visites tôt le matin.'] },
        { heading: 'Automne et hiver', paragraphs: ['De septembre à novembre, c’est la saison des récoltes et de la lumière dorée. L’hiver est calme, froid et très avantageux.'] },
      ],
      quote: 'Venez au printemps ou à l’automne et vous aurez le meilleur de tout.',
      outro: 'Vous ne savez pas quand partir ? Donnez-nous vos dates et nous vous conseillerons.',
    },
    'travel-uzbekistan-on-a-budget': {
      title: 'Voyager en Ouzbékistan avec un petit budget (sans rien manquer)',
      excerpt: 'Des astuces pour économiser sur les trains, l’hébergement et les repas.',
      intro: 'L’Ouzbékistan offre déjà un excellent rapport qualité-prix : voici comment faire durer votre budget encore plus longtemps.',
      sections: [
        { heading: 'Transport', paragraphs: ['Choisissez les trains Sharq ou classiques plutôt que l’Afrosiyob, et utilisez Yandex Go plutôt que les taxis hélés dans la rue.'] },
        { heading: 'Hébergement', paragraphs: ['Les maisons d’hôtes familiales offrent de bons petits-déjeuners et des conseils locaux pour une fraction du prix d’un hôtel.'] },
        { heading: 'Visites', paragraphs: ['Achetez des billets combinés à Khiva et à Boukhara, et visitez les monuments tôt, quand il n’y a pas encore de foule.'] },
      ],
      quote: 'Voyager petit budget ici ne veut pas dire se priver : cela veut dire rencontrer davantage d’habitants.',
      outro: 'Demandez-nous un itinéraire axé sur le budget.',
    },
    '10-must-see-attractions-uzbekistan': {
      title: '10 sites incontournables en Ouzbékistan',
      excerpt: 'Les dix sites que tout voyageur doit voir lors d’un premier séjour.',
      intro: 'Si vous ne deviez voir que dix lieux en Ouzbékistan, choisissez ceux-ci.',
      sections: [
        { heading: 'Samarcande', paragraphs: ['1. La place du Régistan. 2. Chah-i-Zinda. 3. Gour-Emir.'] },
        { heading: 'Boukhara', paragraphs: ['4. Poi-Kalon. 5. La forteresse de l’Ark. 6. Lyab-i-Haouz.'] },
        { heading: 'Khiva et au-delà', paragraphs: ['7. L’Itchan Kala. 8. La mosquée Djouma. 9. Le métro de Tachkent. 10. Le lac Aïdarkoul.'] },
      ],
      quote: 'Chacun de ces lieux raconte un chapitre de l’histoire de la route de la soie.',
      outro: 'Les dix sont couverts par l’ensemble de nos circuits.',
    },
    'first-time-travelers-guide-silk-road': {
      title: 'La route de la soie : guide pour une première découverte',
      excerpt: 'Ce qu’était la route de la soie et comment la suivre aujourd’hui.',
      intro: 'La route de la soie n’a jamais été une seule route, mais un réseau d’itinéraires reliant la Chine à la Méditerranée.',
      sections: [
        { heading: 'Un carrefour de cultures', paragraphs: ['Les marchands transportaient soie, épices, papier et idées à travers Samarcande et Boukhara, qui s’enrichirent en tant que carrefours caravaniers.'] },
        { heading: 'La suivre aujourd’hui', paragraphs: ['Des trains modernes relient désormais les mêmes villes-oasis. Dormez dans un caravansérail restauré pour ressentir l’histoire.'] },
      ],
      quote: 'Parcourir la route de la soie, c’est marcher dans 2 000 ans de pas.',
      outro: 'Notre circuit Samarcande et Boukhara express est le premier voyage idéal sur la route de la soie.',
    },
    'samarkand-vs-bukhara': {
      title: 'Samarcande ou Boukhara : laquelle choisir ?',
      excerpt: 'Monuments grandioses ou atmosphère médiévale ? Nos conseils pour choisir entre deux icônes.',
      intro: 'Peu de temps et un choix à faire ? Voici comment les deux villes se comparent.',
      sections: [
        { heading: 'Choisissez Samarcande si…', paragraphs: ['Vous recherchez le grandiose : le Régistan, Bibi-Khanym et Chah-i-Zinda sont à couper le souffle.'] },
        { heading: 'Choisissez Boukhara si…', paragraphs: ['Vous préférez l’atmosphère : une vieille ville sans voitures, des maisons de thé et des artisans au travail.'] },
      ],
      quote: 'Franchement ? Prenez le train de 90 minutes et visitez les deux.',
      outro: 'Notre circuit Samarcande et Boukhara express couvre les deux en trois jours.',
    },
  },

  destinations: {
    uzbekistan: 'Ouzbékistan', tajikistan: 'Tadjikistan', kyrgyzstan: 'Kirghizistan',
    kazakhstan: 'Kazakhstan', turkmenistan: 'Turkménistan', combined: 'Circuits combinés',
  },

  faq: [
    { q: 'Ai-je besoin d’un visa pour visiter l’Ouzbékistan ?', a: 'De nombreuses nationalités peuvent entrer sans visa ou obtenir un e-visa. Nous vous conseillerons en fonction de votre passeport avant la réservation.' },
    { q: 'Quelle est la meilleure période pour voyager en Ouzbékistan ?', a: 'Le printemps (avril–mai) et l’automne (septembre–octobre) offrent des journées chaudes et des soirées fraîches, idéales pour les visites. L’été est parfait pour les montagnes et les lacs.' },
    { q: 'Vos circuits sont-ils privés ou en groupe ?', a: 'Les deux. Chaque circuit peut être réservé en privé, et nous organisons aussi des départs en petits groupes de 12 personnes maximum à dates fixes.' },
    { q: 'Puis-je personnaliser mon itinéraire ?', a: 'Absolument. Indiquez-nous vos dates, vos centres d’intérêt et votre budget, et nous adapterons itinéraires, hôtels et guides à vos envies.' },
  ],

  comments: [
    'Je rentre tout juste d’Ouzbékistan et c’est tout à fait juste. Le train entre Samarcande et Boukhara était très confortable, et avoir un guide local a vraiment fait la différence — sinon, nous serions passés à côté de tant d’histoire.',
    'Super conseils ! Je ne pensais pas que l’organisation de l’itinéraire était si importante. J’aurais aimé lire ça avant mon voyage — j’ai perdu du temps à faire des allers-retours entre les villes 😅',
  ],

  pages: {
    home: {
      heroKicker: 'Un voyage inoubliable vous attend',
      heroTitle: 'Découvrez l’Asie centrale',
      heroText: 'Vivez le frisson de la découverte des destinations les plus fascinantes du monde grâce à nos circuits conçus par des experts.',
      searchDests: ['Samarcande, Ouzbékistan', 'Boukhara, Ouzbékistan', 'Khiva, Ouzbékistan', 'Tachkent, Ouzbékistan', 'Ferghana, Ouzbékistan', 'Kirghizistan', 'Tadjikistan', 'Kazakhstan'],
      feats: [
        { t: 'Clients ravis', d: 'Nous offrons le meilleur service<br>et la meilleure expérience à nos clients.' },
        { t: 'Aventure authentique', d: 'Nous faisons vivre une vraie<br>aventure à nos clients.' },
        { t: 'Guides experts', d: 'Nous ne travaillons qu’avec<br>des guides experts.' },
        { t: 'Dates flexibles', d: 'Nous nous adaptons<br>à vos dates de voyage.' },
      ],
      introTitle: 'Voyager sans effort,<br>un service exceptionnel',
      introP1: 'Nous concevons des voyages qui vont au-delà des visites — des expériences ancrées dans la culture, l’authenticité et un confort sans faille. Des cités antiques de la route de la soie aux paysages secrets rarement vus par les touristes, chaque itinéraire est pensé pour correspondre à vos centres d’intérêt, à votre rythme et à votre façon de voyager.',
      introP2: 'Grâce à notre expertise locale, vous ne vous contentez pas de visiter des destinations : vous tissez un vrai lien avec elles.',
      introImgAlt: 'Voyageuse dans une médersa de Boukhara',
      promo1Title: 'Évadez-vous au paradis',
      promo1Text: 'Réservez maintenant et économisez 20 %<br>sur votre escapade !',
      promo2Title: 'L’aventure<br>vous attend',
      promo2Text: 'Réservez un circuit aujourd’hui et recevez<br>une randonnée OFFERTE !',
      steps: [
        { t: 'Planification', d: 'Nous planifions le programme<br>de chaque journée.' },
        { t: 'Réservation', d: 'Nous réservons les hôtels<br>et les trajets nécessaires.' },
        { t: 'Préparation', d: 'Nous préparons l’hébergement<br>et tout le nécessaire.' },
        { t: 'Expérience', d: 'Nous vous offrons le meilleur voyage<br>avec notre guide.' },
      ],
      qualityTitle: 'Seulement le meilleur pour vous',
      qualityText: 'Vous méritez la meilleure qualité<br>pour des souvenirs inoubliables.',
      qualityImgAlt: 'Place du Régistan',
      stats: ['ans d’expérience', 'destinations couvertes', 'clients satisfaits', 'clients accompagnés'],
      testimonials: [
        { q: 'Tout était parfaitement organisé, des guides aux hôtels. À Samarcande et Boukhara, on avait l’impression de remonter le temps, et notre guide donnait vie à chaque histoire. Je recommande vivement à tous ceux qui recherchent une expérience culturelle plus profonde.', f: 'Cliente du Royaume-Uni' },
        { q: 'Le voyage a dépassé toutes nos attentes. L’itinéraire était bien rythmé, le service excellent, et nous avons découvert des lieux que nous n’aurions jamais trouvés seuls. L’Ouzbékistan est magnifique, et cette équipe a tout rendu facile.', f: 'Client de Nouvelle-Zélande' },
      ],
      mustSeeTitle: '10 sites<br>incontournables<br>en Ouzbékistan',
      sideBlogTitles: ['La route de la soie :<br>guide pour une<br>première découverte', 'Samarcande ou<br>Boukhara : laquelle<br>choisir ?'],
      newsletterText: 'Inscrivez-vous à notre newsletter et recevez des offres de voyage exclusives, des conseils d’initiés et de l’inspiration. Ne manquez pas l’aventure : rejoignez notre liste de diffusion dès aujourd’hui !',
    },
    about: {
      intro: [
        'Nous sommes une équipe de voyage locale, passionnée par la vraie beauté de l’Ouzbékistan. Grâce à notre connaissance approfondie de l’histoire, de la culture et des trésors cachés de notre pays, nous créons des voyages soigneusement conçus qui vont au-delà des circuits touristiques classiques. De l’architecture emblématique de Samarcande au charme paisible des cités anciennes comme Boukhara et Khiva, chaque expérience est pensée pour vous offrir un lien authentique et mémorable avec l’Ouzbékistan.',
        'Notre objectif est simple : rendre votre voyage fluide, personnel et inspirant. Nous nous occupons de chaque détail, de la préparation des itinéraires au choix des meilleurs guides, en passant par votre confort tout au long du séjour. Que ce soit votre première visite ou un retour pour approfondir, nous sommes là pour créer un voyage adapté à votre rythme, à vos envies et à vos attentes.',
      ],
      services: [
        { t: 'Circuits sur mesure', d: 'Des itinéraires conçus selon votre rythme, vos envies et votre budget' },
        { t: 'Visites de villes et excursions', d: 'Promenades guidées et excursions à Samarcande, Boukhara, Khiva et Tachkent' },
        { t: 'Billets de train et d’avion', d: 'Trains Afrosiyob et vols intérieurs réservés et synchronisés avec votre itinéraire' },
        { t: 'Hôtels et yourtes', d: 'Hôtels centraux 3 à 5*, hôtels de charme et campements de yourtes' },
        { t: 'Guides locaux agréés', d: 'Des conteurs experts en histoire, culture et lieux secrets' },
        { t: 'Assistance 24 h/24, 7 j/7', d: 'Aide pour l’e-visa / la lettre d’invitation et assistance WhatsApp / Telegram' },
      ],
      roles: ['Directeur', 'Tour-opérateur', 'Guide', 'Guide'],
      ceoQuote: '« Je crois qu’il faut offrir à nos clients uniquement un service de voyage de la meilleure qualité. »',
    },
    contact: {
      addressHtml: 'Samarcande,<br>Ouzbékistan,<br>140100',
      hoursHtml: 'Du lundi au vendredi<br>de 8 h à 17 h',
    },
    uzbekistan: {
      cities: ['Samarcande', 'Boukhara', 'Khiva', 'Samarcande'],
      paragraphs: [
        'Samarcande est l’une des plus anciennes villes habitées sans interruption au monde, où l’histoire semble vivante à chaque pas. Étape majeure de la route de la soie, elle mêle influences persanes, islamiques et centrasiatiques en une expérience culturelle unique. L’emblématique place du Régistan, avec ses grandes médersas couvertes de céramiques bleues finement travaillées, dégage une ampleur et une beauté que peu d’endroits égalent. En parcourant la ville, vous êtes entouré de chefs-d’œuvre architecturaux comme Chah-i-Zinda et Gour-Emir, qui racontent chacun des histoires d’empires, de savants et d’anciennes routes commerciales.',
        'Au-delà de ses monuments, Samarcande offre une atmosphère chaleureuse et authentique qui rend le voyage profondément personnel. Les bazars regorgent d’épices, de pain frais et de douceurs traditionnelles, et le rythme de vie y est paisible comparé aux grandes villes. C’est un lieu où l’on explore une histoire riche le jour et où l’on savoure, le soir, des moments simples et mémorables — un plov partagé avec les habitants ou le soleil qui se couche sur des coupoles séculaires.',
      ],
    },
  },
};

export default fr;
