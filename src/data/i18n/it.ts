// Italiano — translated text only (slugs, images, prices, filters come from the English data).
import type { ContentPack } from './types';

const INCLUDED = ['Guida professionale', 'Trasporto privato', 'Prelievo e rientro in hotel', 'Biglietti d’ingresso a tutti i monumenti', 'Acqua in bottiglia'];
const NOT_INCLUDED = ['Voli internazionali', 'Costi del visto nel paese d’origine', 'Assicurazione di viaggio internazionale', 'Mance per guida e autista', 'Pasti e spese personali'];

const it: ContentPack = {
  tours: {
    'samarkand-in-one-day': {
      title: 'Samarcanda in un giorno – Tour delle meraviglie senza tempo',
      location: 'Samarcanda', duration: '1 giorno', group: 'Fino a 12 persone',
      teaser: 'Registan, Gur-e-Amir, Bibi-Khanym e Shah-i-Zinda in un’unica giornata dal ritmo perfetto.',
      overview: 'Scopri la bellezza senza tempo di Samarcanda in una giornata indimenticabile. Questo tour studiato con cura ti accompagna tra i luoghi più iconici della città, dalla maestosa piazza del Registan alla sacra necropoli di Shah-i-Zinda. Attraversa secoli di storia, ammira una splendida architettura islamica e vivi la vita locale nel vivace bazar di Siab.',
      itinerary: [
        { title: 'Prelievo in hotel e introduzione al tour', text: 'Incontra la tua guida in hotel e inizia il viaggio nella ricca storia di Samarcanda. Lungo il tragitto, una breve introduzione alla città, al suo ruolo sulla Via della Seta e all’eredità di Amir Timur.' },
        { title: 'Piazza del Registan', text: 'Trovati nel cuore della Samarcanda timuride, circondato dalle madrase di Ulugbek, Sher-Dor e Tilla-Kari. La guida ti svela l’astronomia, la calligrafia e le maioliche nascoste in ogni facciata, con tempo per esplorare i cortili e le botteghe artigiane.' },
        { title: 'Mausoleo di Gur-e-Amir', text: 'Visita la cupola turchese a costoloni che custodisce la tomba di Amir Timur e dei suoi discendenti. All’interno, il soffitto in cartapesta dorata e la lapide in giada verde scuro sono tra gli interni più sorprendenti dell’Asia centrale.' },
        { title: 'Moschea di Bibi-Khanym', text: 'Un tempo una delle più grandi moschee del mondo islamico, Bibi-Khanym impressiona ancora per le sue dimensioni. Dopo la visita, attraversa la strada fino al bazar di Siab per frutta secca, pane non appena sfornato e una pausa pranzo rilassata.' },
        { title: 'Necropoli di Shah-i-Zinda', text: 'Concludi sul “Viale dei Mausolei”, una stretta strada di santuari rivestiti delle più belle maioliche e terrecotte intagliate di Samarcanda. La luce del tardo pomeriggio fa risplendere i blu: un finale indimenticabile prima del rientro in hotel.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'bukhara-heritage-escape': {
      title: 'Fuga nel patrimonio di Bukhara',
      location: 'Bukhara', duration: '1 giorno', group: 'Fino a 12 persone',
      teaser: 'Passeggia tra strade antiche, esplora monumenti iconici e vivi lo spirito senza tempo di Bukhara in una breve fuga perfettamente organizzata.',
      overview: 'Bukhara è un museo a cielo aperto con oltre 140 monumenti protetti, quasi tutti raggiungibili a piedi l’uno dall’altro. Questa escursione di un giorno segue le antiche rotte carovaniere tra cupole commerciali, madrase e tranquilli vicoli residenziali, e termina al tramonto accanto alla vasca di Lyabi-Hauz con una tazza di tè verde.',
      itinerary: [
        { title: 'Prelievo in hotel e fortezza dell’Ark', text: 'Inizia dall’Ark, la cittadella reale che ospitò gli emiri di Bukhara per oltre un millennio. Percorri i bastioni e la sala del trono mentre la guida introduce la giornata.' },
        { title: 'Moschea Bolo-Hauz e mausoleo di Ismail Samani', text: 'Ammira le venti esili colonne di legno di Bolo-Hauz riflesse nella vasca, poi il mausoleo samanide del X secolo, un capolavoro precoce della decorazione in mattoni.' },
        { title: 'Complesso Po-i-Kalyan', text: 'Fermati ai piedi del minareto Kalyan, alto 47 metri, che perfino Gengis Khan scelse di risparmiare, tra la moschea Kalyan e la madrasa Mir-i-Arab, ancora in attività.' },
        { title: 'Cupole commerciali e botteghe artigiane', text: 'Curiosa tra i bazar coperti del XVI secolo alla ricerca di ricami suzani, forbici forgiate a mano e miniature, e incontra gli artigiani che vi lavorano ancora.' },
        { title: 'Lyabi-Hauz al tramonto', text: 'Rilassati nel luogo di ritrovo preferito di Bukhara, accanto alla madrasa Nadir Divan-Begi, poi rientro in hotel.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'khiva-ancient-city-discovery': {
      title: 'Alla scoperta dell’antica Khiva',
      location: 'Khiva', duration: '2 giorni', group: 'Fino a 10 persone',
      teaser: 'Due giorni dentro Itchan Kala, la città interna fortificata che sembra ferma al XIX secolo.',
      overview: 'Itchan Kala, a Khiva, è un’intera città fortificata: minareti, palazzi, moschee e caravanserragli racchiusi da mura di mattoni crudi. In due giorni senza fretta la esplorerai all’ora d’oro e di notte, quando la folla se ne va e la città è illuminata solo dalle lanterne.',
      itinerary: [
        { title: 'Arrivo e passeggiata dalla Porta Ovest', text: 'Arrivo da Urgench e ingresso nella città vecchia dalla porta Ata Darvoza. Visita al minareto Kalta Minor, alla fortezza Kunya Ark e alla madrasa di Mohammed Amin Khan, poi salita sulla torre di guardia per il tramonto sulle mura.' },
        { title: 'Serata a Itchan Kala', text: 'Cena nel cortile di una madrasa restaurata e passeggiata a lume di lanterna tra i vicoli deserti.' },
        { title: 'Moschea Juma e palazzo Tash-Hauli', text: 'Cammina nella foresta di 218 colonne di legno intagliato della moschea Juma, poi tra i cortili piastrellati dell’harem di Tash-Hauli.' },
        { title: 'Minareto Islam Khoja e partenza', text: 'Sali sul minareto più alto di Khiva per un panorama a 360°, goditi un pranzo d’addio e trasferimento a Urgench.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'tashkent-city-highlights': {
      title: 'Il meglio di Tashkent',
      location: 'Tashkent', duration: '2 giorni', group: 'Fino a 12 persone',
      teaser: 'Mosaici sovietici, stazioni della metro decorate, il bazar Chorsu e il nuovo volto di una capitale moderna.',
      overview: 'Tashkent è il luogo in cui passato e futuro dell’Uzbekistan si incontrano. Questo tour di due giorni unisce la città vecchia intorno a Khast Imam — che custodisce uno dei Corani più antichi del mondo — all’architettura modernista sovietica, alla famosa metropolitana decorata e ai viali moderni del parco Tashkent City.',
      itinerary: [
        { title: 'Città vecchia e Khast Imam', text: 'Visita il complesso di Khast Imam e il Corano di Uthman, poi tuffati nel bazar a cupola di Chorsu tra spezie, frutta secca e pane fresco.' },
        { title: 'Tour artistico della metro', text: 'Viaggia tra le stazioni Kosmonavtlar, Alisher Navoi e Tashkent, illuminate da lampadari: ognuna è una diversa dichiarazione artistica.' },
        { title: 'Piazza dell’Indipendenza e piazza Amir Timur', text: 'Passeggia nel cuore verde della città, dagli edifici del Senato alla statua equestre di Amir Timur.' },
        { title: 'Tashkent City e Centro del plov', text: 'Concludi con un pranzo al Centro del plov dell’Asia centrale, dove il plov si cuoce in calderoni giganti, poi una passeggiata nel parco Tashkent City.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'shahrisabz-mountains-history-tour': {
      title: 'Shahrisabz tra montagne e storia',
      location: 'Shahrisabz', duration: '2 giorni', group: 'Fino a 10 persone',
      teaser: 'Attraversa il passo Takhtakaracha fino alla città natale di Amir Timur e al suo colossale palazzo Ak-Saray.',
      overview: 'Lascia Samarcanda attraverso lo spettacolare passo Takhtakaracha per raggiungere Shahrisabz, la “Città verde” dove nacque Amir Timur. Unisci le rovine del suo Palazzo Bianco a una notte in una guesthouse di montagna e a una facile escursione sulle pendici dell’Hissar.',
      itinerary: [
        { title: 'Passo Takhtakaracha', text: 'Viaggio verso sud da Samarcanda con soste fotografiche a 1.700 m e frutta fresca dalle bancarelle lungo la strada.' },
        { title: 'Ak-Saray e Dorut Tilavat', text: 'Esplora il portale di 65 metri del Palazzo Bianco e la moschea Kok Gumbaz, poi sistemazione in una guesthouse a gestione familiare.' },
        { title: 'Escursione sulle colline', text: 'Una camminata guidata di 3–4 ore tra noceti e sentieri di pastori, con pranzo al sacco accanto a un torrente di montagna.' },
        { title: 'Rientro a Samarcanda', text: 'Ritorno attraverso il passo nella luce del tardo pomeriggio e arrivo a Samarcanda per cena.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'desert-yurt-experience-kyzylkum': {
      title: 'Deserto e yurta – Avventura nel Kyzylkum',
      location: 'Navoi', duration: '3 giorni', group: 'Fino a 14 persone',
      teaser: 'Passeggiate in cammello, una notte sotto le stelle in una yurta di feltro e un bagno nel lago Aydarkul.',
      overview: 'Lascia le città per il silenzio del Kyzylkum, il deserto delle “Sabbie Rosse”. Dormirai in un campo di yurte tradizionali in feltro, cavalcherai cammelli tra le dune, condividerai storie attorno al fuoco con un cantastorie akyn kazako e ti rinfrescherai nell’immenso lago Aydarkul.',
      itinerary: [
        { title: 'In viaggio verso Nurata', text: 'Visita la fortezza di Alessandro Magno e la sacra sorgente di Chashma prima di proseguire nel deserto.' },
        { title: 'Campo di yurte e falò', text: 'Sistemazione nel campo, cena e canti popolari attorno al fuoco, poi osservazione delle stelle lontano dalle luci della città.' },
        { title: 'Cammelli e lago Aydarkul', text: 'Una passeggiata in cammello tra le dune all’alba, poi trasferimento al lago Aydarkul per un bagno e un pranzo a base di pesce alla griglia.' },
        { title: 'Villaggio di Sentob e rientro', text: 'Escursione nel villaggio di montagna di Sentob e trasferimento a Samarcanda o Bukhara.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'samarkand-bukhara-express-journey': {
      title: 'Samarcanda e Bukhara express',
      location: 'Samarcanda', duration: '3 giorni', group: 'Fino a 12 persone',
      teaser: 'Due leggendarie città della Via della Seta collegate dal treno ad alta velocità Afrosiyob.',
      overview: 'La coppia imperdibile dell’Uzbekistan in soli tre giorni. Esplora la monumentale architettura timuride di Samarcanda, sali sul treno ad alta velocità Afrosiyob e trascorri un’intera giornata nel centro storico pedonale di Bukhara. Hotel, biglietti del treno e guide sono organizzati per te.',
      itinerary: [
        { title: 'Il meglio di Samarcanda', text: 'Registan, Gur-e-Amir e Bibi-Khanym con una guida locale, poi cena con vista sul Registan illuminato.' },
        { title: 'Shah-i-Zinda e treno Afrosiyob', text: 'Mattinata a Shah-i-Zinda e all’osservatorio di Ulugbek, poi 90 minuti di treno ad alta velocità fino a Bukhara.' },
        { title: 'Bukhara, giornata intera', text: 'L’Ark, Po-i-Kalyan, le cupole commerciali e Lyabi-Hauz, per finire con una cena d’addio.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'fergana-valley-cultural-discovery': {
      title: 'Alla scoperta della valle di Fergana',
      location: 'Fergana', duration: '2 giorni', group: 'Fino a 10 persone',
      teaser: 'Tessitura della seta a Margilan, ceramiche a Rishtan e il cuore verde dell’Uzbekistan.',
      overview: 'La valle di Fergana è la capitale dell’artigianato uzbeko. Incontra le famiglie che tessono la seta ikat a Margilan da generazioni, prova il tornio del vasaio a Rishtan e assaggia la leggendaria frutta e il pane della valle.',
      itinerary: [
        { title: 'Dal passo Kamchik a Kokand', text: 'Strada panoramica da Tashkent attraverso il passo Kamchik, poi il palazzo di Khudayar Khan a Kokand.' },
        { title: 'Fabbrica di seta Yodgorlik', text: 'Osserva ogni fase della produzione dell’ikat a Margilan, dal bozzolo del baco da seta al tessuto tinto a mano.' },
        { title: 'Ceramiche di Rishtan', text: 'Visita la bottega di un maestro vasaio famoso per la sua smaltatura turchese “ishkor” e dipingi il tuo piatto.' },
        { title: 'Bazar di Kumtepa e rientro', text: 'Una mattinata al bazar tradizionale, aperto dal giovedì alla domenica, prima del rientro a Tashkent.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
    'nurata-mountains-aydarkul-lake': {
      title: 'Monti Nurata e lago Aydarkul',
      location: 'Jizzakh', duration: '1 giorno', group: 'Fino a 12 persone',
      teaser: 'Una giornata tra villaggi di montagna, petroglifi e un bagno in un lago nel deserto.',
      overview: 'Una rigenerante gita di un giorno da Samarcanda alla catena del Nurata e al lago Aydarkul. Scopri antichi petroglifi, pranza con una famiglia del villaggio e fai il bagno in un lago turchese circondato dal deserto.',
      itinerary: [
        { title: 'Partenza da Samarcanda', text: 'Viaggio verso nord tra campi di cotone e la steppa di Jizzakh.' },
        { title: 'Petroglifi di Sarmishsay', text: 'Percorri una gola con oltre 4.000 incisioni rupestri, alcune risalenti a 5.000 anni fa.' },
        { title: 'Pranzo al villaggio', text: 'Pranzo casalingo con una famiglia locale ai piedi dei monti Nurata.' },
        { title: 'Lago Aydarkul', text: 'Tempo libero per nuotare e rilassarsi sulla riva prima del rientro a Samarcanda in serata.' },
      ],
      included: INCLUDED, not_included: NOT_INCLUDED,
    },
  },

  posts: {
    '5-essential-tips-for-traveling-uzbekistan': {
      title: '5 consigli essenziali per viaggiare in Uzbekistan come un esperto',
      excerpt: 'Pianifica il percorso, usa i treni veloci e porta i vestiti giusti: cinque consigli per viaggiare in modo intelligente.',
      intro: 'Viaggiare in Uzbekistan è un’esperienza indimenticabile: storia ricchissima, architettura straordinaria e un’ospitalità calorosa. Ma per goderti davvero il viaggio ed evitare gli errori più comuni, serve un po’ di conoscenza locale. Ecco 5 consigli essenziali per viaggiare in modo intelligente e ottenere il massimo dal tuo viaggio.',
      sections: [
        { heading: '1. Organizza il percorso intorno alle città principali', paragraphs: ['Le attrazioni dell’Uzbekistan sono distribuite in diverse città, quindi il percorso conta. L’itinerario classico è Tashkent → Samarcanda → Bukhara → Khiva. Questa sequenza fa risparmiare tempo e rende gli spostamenti efficienti.', 'Se hai poco tempo, concentrati su Samarcanda e Bukhara: offrono l’esperienza culturale più ricca.'] },
        { heading: '2. Preferisci i treni ad alta velocità agli aerei', paragraphs: ['Il treno ad alta velocità Afrosiyob è uno dei modi migliori per spostarsi tra le città. È comodo, veloce e affidabile.', 'Esistono anche voli, ma di solito il treno è più pratico e ti permette di goderti il paesaggio.'] },
        { heading: '3. Vestiti con criterio e rispetta la cultura locale', paragraphs: ['L’Uzbekistan è moderno ma tiene alle tradizioni. Non ci sono codici d’abbigliamento rigidi, ma si consiglia un abbigliamento sobrio, soprattutto nei luoghi religiosi.', 'Vestiti leggeri e traspiranti sono ideali per il clima caldo, ma porta uno strato in più per la sera.'] },
        { heading: '4. Tieni con te un po’ di contanti in som uzbeki', paragraphs: ['Le carte sono accettate negli hotel e nei ristoranti più grandi, ma bazar, taxi e piccoli caffè preferiscono ancora i contanti. Gli sportelli bancomat si trovano facilmente in tutte le città principali: preleva in som anziché in dollari per avere il cambio migliore.'] },
        { heading: '5. Acquista una SIM locale all’arrivo', paragraphs: ['I dati mobili sono economici e veloci. Con una SIM locale usare i taxi Yandex Go, le app di traduzione e le mappe diventa semplicissimo. Porta il passaporto: la registrazione richiede circa dieci minuti in qualsiasi negozio Beeline, Ucell o Mobiuz.'] },
      ],
      quote: 'L’Uzbekistan è ancora una destinazione sottovalutata, e questo la rende ancora più speciale. Con la giusta preparazione vivrai un viaggio fluido, autentico e profondamente memorabile.',
      outro: 'Se desideri un’esperienza senza stress, valuta un tour guidato che si occupi di tutto, dai trasporti all’itinerario, così potrai pensare solo a goderti il viaggio.',
    },
    '10-reasons-uzbekistan-next-destination': {
      title: '10 motivi per cui l’Uzbekistan dovrebbe essere la tua prossima meta',
      excerpt: 'Dall’ingresso senza visto alle persone più cordiali della Via della Seta: perché è il momento giusto per partire.',
      intro: 'L’Uzbekistan è diventato, quasi in sordina, una delle mete più appaganti dell’Asia. Ecco dieci motivi per metterlo in cima alla tua lista.',
      sections: [
        { heading: '1–3. Architettura, storia e ingresso facile', paragraphs: ['Pochi luoghi concentrano tanta architettura di livello mondiale in città così compatte. Samarcanda, Bukhara e Khiva sono tutte patrimonio mondiale UNESCO, e i cittadini di oltre 90 paesi possono ora entrare senza visto o con un semplice e-visa.'] },
        { heading: '4–6. Cibo, ospitalità e sicurezza', paragraphs: ['Plov, samsa e pane appena sfornato dal tandoor valgono da soli il viaggio. Gli uzbeki sono famosi per la loro ospitalità — aspettati inviti a prendere il tè — e il paese è costantemente tra i più sicuri della regione.'] },
        { heading: '7–10. Treni, artigianato, natura e prezzi', paragraphs: ['Moderni treni ad alta velocità collegano le città principali, maestri artigiani lavorano ancora seta, ceramica e legno, montagne e deserti sono a breve distanza e il tuo budget va sorprendentemente lontano.'] },
      ],
      quote: 'Qui la Via della Seta non è un museo: è un paese vivo e accogliente che aspetta solo di essere scoperto.',
      outro: 'Pronto a vederlo con i tuoi occhi? Sfoglia i nostri tour o inviaci una richiesta e creeremo un viaggio su misura per te.',
    },
    'ultimate-uzbekistan-travel-guide-2026': {
      title: 'Guida completa all’Uzbekistan: città, itinerari e consigli (edizione 2026)',
      excerpt: 'Tutto ciò che serve per organizzare un primo viaggio: città, itinerari, budget e consigli pratici.',
      intro: 'Stai organizzando il tuo primo viaggio in Uzbekistan? Questa guida raccoglie tutto ciò che ti serve: dove andare, come spostarti tra le città, quanto fermarti e quanto costa.',
      sections: [
        { heading: 'Dove andare', paragraphs: ['Tashkent per la vita moderna e la metro; Samarcanda per la monumentale architettura timuride; Bukhara per il centro medievale da girare a piedi; Khiva per una città fortificata perfettamente conservata. Aggiungi la valle di Fergana per l’artigianato o il Kyzylkum per le notti nel deserto.'] },
        { heading: 'Itinerari consigliati', paragraphs: ['7 giorni: Tashkent – Samarcanda – Bukhara. 10 giorni: aggiungi Khiva in treno o in aereo. 14 giorni: aggiungi la valle di Fergana e una notte in yurta nel Kyzylkum.'] },
        { heading: 'Budget e informazioni pratiche', paragraphs: ['Chi viaggia con un budget medio spende circa 70–120 $ al giorno tra boutique hotel, treni, guide e ottimo cibo. In alta stagione prenota i biglietti dell’Afrosiyob qualche settimana prima.'] },
      ],
      quote: 'Prenditela con calma: l’Uzbekistan premia chi si ferma per un tè e due chiacchiere.',
      outro: 'Vuoi che organizziamo noi l’itinerario? Il nostro team cura ogni dettaglio, dall’arrivo alla partenza.',
    },
    'samarkand-in-one-day-itinerary': {
      title: 'Samarcanda in un giorno: l’itinerario perfetto per chi la visita la prima volta',
      excerpt: 'Un piano passo dopo passo per vedere i grandi monumenti di Samarcanda in una sola giornata.',
      intro: 'Hai un solo giorno a Samarcanda? Partendo presto e seguendo un percorso intelligente puoi vedere tutti i luoghi essenziali senza correre.',
      sections: [
        { heading: 'Mattina: Registan e Gur-e-Amir', paragraphs: ['Arriva al Registan prima delle 9 per una luce morbida e poca folla, poi cammina dieci minuti fino al mausoleo di Gur-e-Amir, dove riposa Amir Timur.'] },
        { heading: 'Mezzogiorno: Bibi-Khanym e bazar di Siab', paragraphs: ['Percorri la via pedonale fino alla colossale moschea di Bibi-Khanym e pranza tra le bancarelle del bazar di Siab.'] },
        { heading: 'Pomeriggio: Shah-i-Zinda', paragraphs: ['Concludi alla necropoli di Shah-i-Zinda, dove il sole del tardo pomeriggio fa risplendere le maioliche. Torna al Registan dopo il tramonto per lo spettacolo di luci.'] },
      ],
      quote: 'Samarcanda al tramonto, mentre il Registan si illumina, è un momento che non dimenticherai.',
      outro: 'Preferisci una guida? Il nostro tour Samarcanda in un giorno segue esattamente questo percorso, con prelievo in hotel.',
    },
    'bukhara-travel-guide': {
      title: 'Guida di viaggio a Bukhara: cosa vedere, mangiare e vivere',
      excerpt: 'Monumenti, hammam, cupole commerciali e il miglior plov della città.',
      intro: 'Bukhara è la città più suggestiva dell’Uzbekistan: un luogo in cui passeggiare, perdersi e rallentare.',
      sections: [
        { heading: 'Cosa vedere', paragraphs: ['La fortezza dell’Ark, il complesso Po-i-Kalyan, Chor-Minor, la moschea Bolo-Hauz e il mausoleo dei Samanidi sono imperdibili. La maggior parte si trova entro 20 minuti a piedi.'] },
        { heading: 'Cosa mangiare', paragraphs: ['Assaggia il plov di Bukhara con ceci e uvetta, l’oshi sabzi e la samsa appena sfornata dal forno di argilla. Concludi la giornata con un tè verde a Lyabi-Hauz.'] },
        { heading: 'Cosa vivere', paragraphs: ['Prenota un hammam tradizionale, assisti a uno spettacolo folkloristico nella madrasa Nadir Divan-Begi e acquista suzani ricamati a mano sotto le cupole commerciali.'] },
      ],
      quote: 'A Bukhara il miglior programma è non averne uno: cammina e lascia che la città si riveli.',
      outro: 'Unisciti alla nostra Fuga nel patrimonio di Bukhara per una scoperta guidata della città.',
    },
    'khiva-old-town-walking-guide': {
      title: 'La città vecchia di Khiva: guida completa a una passeggiata nella storia',
      excerpt: 'Un itinerario fai-da-te attraverso ogni vicolo di Itchan Kala.',
      intro: 'Itchan Kala, a Khiva, si attraversa a piedi in quindici minuti, ma è abbastanza ricca da riempire due giornate intere.',
      sections: [
        { heading: 'Parti dalla Porta Ovest', paragraphs: ['Acquista il biglietto cumulativo ad Ata Darvoza, poi dirigiti subito verso il minareto incompiuto Kalta Minor e la fortezza Kunya Ark.'] },
        { heading: 'Il cuore della città vecchia', paragraphs: ['Prosegui verso la moschea Juma con le sue 218 colonne di legno, poi sali sul minareto Islam Khoja per una vista sui tetti.'] },
        { heading: 'Dove mangiare', paragraphs: ['Assaggia lo shivit oshi, i noodle verdi all’aneto di Khiva, e i tuxum barak, ravioli all’uovo, su una terrazza affacciata sulle mura.'] },
      ],
      quote: 'Dormi dentro le mura: Khiva dopo il tramonto è pura magia.',
      outro: 'Il nostro tour Alla scoperta dell’antica Khiva include una passeggiata serale guidata.',
    },
    'top-7-hidden-gems-uzbekistan': {
      title: 'I 7 tesori nascosti dell’Uzbekistan che quasi tutti i turisti si perdono',
      excerpt: 'Sette luoghi fuori dal percorso classico che valgono la deviazione.',
      intro: 'Oltre le celebri città della Via della Seta ci sono luoghi che pochi viaggiatori vedono. Ecco sette dei nostri preferiti.',
      sections: [
        { heading: 'Montagne e villaggi', paragraphs: ['1. Il villaggio di Sentob sui monti Nurata. 2. I petroglifi di Sarmishsay. 3. Il parco nazionale di Zaamin, la “Svizzera uzbeka”.'] },
        { heading: 'Deserti e fortezze', paragraphs: ['4. Le fortezze nel deserto dell’antico Khorezm (Ayaz-Kala). 5. Il Museo Savitsky di Nukus, che custodisce l’arte d’avanguardia sovietica proibita.'] },
        { heading: 'Città di artigiani', paragraphs: ['6. Le botteghe di ceramica di Rishtan. 7. Gijduvan, una dinastia familiare di vasai vicino a Bukhara.'] },
      ],
      quote: 'Il vero Uzbekistan spesso inizia dove si fermano i pullman turistici.',
      outro: 'Chiedici di aggiungere uno di questi tesori al tuo itinerario su misura.',
    },
    'what-to-eat-in-uzbekistan': {
      title: 'Cosa mangiare in Uzbekistan: i piatti tradizionali da non perdere',
      excerpt: 'Plov, samsa, lagman e altro ancora: la tua guida alla cucina uzbeka.',
      intro: 'La cucina uzbeka è sostanziosa, generosa e profondamente legata all’ospitalità. Ecco cosa ordinare.',
      sections: [
        { heading: 'Il plov', paragraphs: ['Il piatto nazionale: riso, carote, agnello e spezie cotti lentamente in un kazan. Ogni regione ha il suo stile: assaggia il plov nuziale di Tashkent all’ora di pranzo.'] },
        { heading: 'Samsa, lagman e shashlik', paragraphs: ['La samsa sfogliata cotta nel tandoor, i noodle lagman tirati a mano e gli spiedini di shashlik affumicati sono i preferiti di tutti i giorni.'] },
        { heading: 'Pane e tè', paragraphs: ['Il pane non è sacro: non va mai appoggiato capovolto. Il tè verde accompagna ogni pasto e viene versato tre volte per “sposarlo”.'] },
      ],
      quote: 'In Uzbekistan un pasto non è mai solo cibo: è un invito.',
      outro: 'Gli amanti della cucina possono aggiungere una lezione di cucina a qualsiasi tour.',
    },
    'best-time-to-visit-uzbekistan': {
      title: 'Quando visitare l’Uzbekistan: clima, stagioni e consigli di viaggio',
      excerpt: 'Primavera e autunno sono ideali, ma ogni stagione ha il suo fascino.',
      intro: 'L’Uzbekistan ha un clima fortemente continentale, quindi il periodo del viaggio conta.',
      sections: [
        { heading: 'Primavera (marzo–maggio)', paragraphs: ['Temperature miti, frutteti in fiore e la festa di Navruz a marzo. La nostra stagione preferita.'] },
        { heading: 'Estate (giugno–agosto)', paragraphs: ['Caldo in città (spesso 40 °C), ma perfetto per montagne, laghi e visite al mattino presto.'] },
        { heading: 'Autunno e inverno', paragraphs: ['Da settembre a novembre è la stagione del raccolto e della luce dorata. L’inverno è tranquillo, freddo e molto conveniente.'] },
      ],
      quote: 'Vieni in primavera o in autunno e avrai il meglio di tutto.',
      outro: 'Non sai quando partire? Dicci le tue date e ti consiglieremo.',
    },
    'travel-uzbekistan-on-a-budget': {
      title: 'Come viaggiare in Uzbekistan spendendo poco (senza perdere il meglio)',
      excerpt: 'Modi intelligenti per risparmiare su treni, alloggi e cibo.',
      intro: 'L’Uzbekistan è già una meta conveniente: ecco come far durare ancora di più il tuo budget.',
      sections: [
        { heading: 'Trasporti', paragraphs: ['Scegli i treni Sharq o regionali invece dell’Afrosiyob e usa Yandex Go anziché i taxi presi per strada.'] },
        { heading: 'Alloggio', paragraphs: ['Le guesthouse a gestione familiare offrono ottime colazioni e consigli locali a una frazione del prezzo di un hotel.'] },
        { heading: 'Visite', paragraphs: ['Acquista i biglietti cumulativi a Khiva e Bukhara e visita i monumenti presto, quando non c’è folla.'] },
      ],
      quote: 'Viaggiare low cost qui non significa rinunciare a qualcosa: significa incontrare più persone del posto.',
      outro: 'Chiedici un itinerario pensato per il risparmio.',
    },
    '10-must-see-attractions-uzbekistan': {
      title: '10 attrazioni imperdibili in Uzbekistan',
      excerpt: 'I dieci luoghi che ogni viaggiatore alla prima visita dovrebbe vedere.',
      intro: 'Se in Uzbekistan potessi vedere solo dieci luoghi, scegli questi.',
      sections: [
        { heading: 'Samarcanda', paragraphs: ['1. Piazza del Registan. 2. Shah-i-Zinda. 3. Gur-e-Amir.'] },
        { heading: 'Bukhara', paragraphs: ['4. Po-i-Kalyan. 5. La fortezza dell’Ark. 6. Lyabi-Hauz.'] },
        { heading: 'Khiva e dintorni', paragraphs: ['7. Itchan Kala. 8. Moschea Juma. 9. Metro di Tashkent. 10. Lago Aydarkul.'] },
      ],
      quote: 'Ognuno di questi luoghi racconta un capitolo della storia della Via della Seta.',
      outro: 'Tutti e dieci sono inclusi nei nostri pacchetti tour.',
    },
    'first-time-travelers-guide-silk-road': {
      title: 'Guida alla Via della Seta per chi parte la prima volta',
      excerpt: 'Che cos’era la Via della Seta e come seguirla oggi.',
      intro: 'La Via della Seta non è mai stata una sola strada, ma una rete di percorsi che collegava la Cina al Mediterraneo.',
      sections: [
        { heading: 'Un crocevia di culture', paragraphs: ['I mercanti trasportavano seta, spezie, carta e idee attraverso Samarcanda e Bukhara, che si arricchirono come snodi carovanieri.'] },
        { heading: 'Seguirla oggi', paragraphs: ['Oggi treni moderni collegano le stesse città-oasi. Dormi in un caravanserraglio restaurato per respirare la storia.'] },
      ],
      quote: 'Percorrere la Via della Seta significa seguire le orme di 2.000 anni.',
      outro: 'Il nostro Samarcanda e Bukhara express è il primo viaggio perfetto sulla Via della Seta.',
    },
    'samarkand-vs-bukhara': {
      title: 'Samarcanda o Bukhara: quale scegliere?',
      excerpt: 'Monumenti grandiosi o atmosfera medievale? Ti aiutiamo a scegliere tra due icone.',
      intro: 'Poco tempo e una scelta da fare? Ecco come si confrontano le due città.',
      sections: [
        { heading: 'Scegli Samarcanda se…', paragraphs: ['Cerchi la grandiosità: Registan, Bibi-Khanym e Shah-i-Zinda tolgono il fiato.'] },
        { heading: 'Scegli Bukhara se…', paragraphs: ['Preferisci l’atmosfera: una città vecchia senza auto, case da tè e artigiani al lavoro.'] },
      ],
      quote: 'Sinceramente? Prendi il treno da 90 minuti e visitale entrambe.',
      outro: 'Il nostro Samarcanda e Bukhara express le comprende entrambe in tre giorni.',
    },
  },

  destinations: {
    uzbekistan: 'Uzbekistan', tajikistan: 'Tagikistan', kyrgyzstan: 'Kirghizistan',
    kazakhstan: 'Kazakistan', turkmenistan: 'Turkmenistan', combined: 'Tour combinati',
  },

  faq: [
    { q: 'Serve un visto per visitare l’Uzbekistan?', a: 'Molte nazionalità possono entrare senza visto o ottenere un e-visa. Prima della prenotazione ti consiglieremo in base al tuo passaporto.' },
    { q: 'Qual è il periodo migliore per viaggiare in Uzbekistan?', a: 'La primavera (aprile–maggio) e l’autunno (settembre–ottobre) offrono giornate calde e serate fresche, ideali per le visite. L’estate è perfetta per montagne e laghi.' },
    { q: 'I vostri tour sono privati o di gruppo?', a: 'Entrambi. Ogni tour può essere prenotato in forma privata e organizziamo anche partenze in piccoli gruppi fino a 12 persone in date fisse.' },
    { q: 'Posso personalizzare il mio itinerario?', a: 'Certamente. Dicci date, interessi e budget e adatteremo percorsi, hotel e guide alle tue esigenze.' },
  ],

  comments: [
    'Sono appena tornata dall’Uzbekistan ed è tutto vero. Il treno tra Samarcanda e Bukhara era comodissimo e avere una guida locale ha fatto davvero la differenza: altrimenti ci saremmo persi tantissima storia.',
    'Ottimi consigli! Non pensavo che pianificare il percorso fosse così importante. Avrei voluto leggerlo prima del viaggio: ho perso un sacco di tempo andando avanti e indietro tra le città 😅',
  ],

  pages: {
    home: {
      heroKicker: 'Ti aspetta un viaggio indimenticabile',
      heroTitle: 'Scopri l’Asia centrale',
      heroText: 'Vivi l’emozione di esplorare le mete più affascinanti del mondo con i nostri pacchetti di viaggio curati da esperti.',
      searchDests: ['Samarcanda, Uzbekistan', 'Bukhara, Uzbekistan', 'Khiva, Uzbekistan', 'Tashkent, Uzbekistan', 'Fergana, Uzbekistan', 'Kirghizistan', 'Tagikistan', 'Kazakistan'],
      feats: [
        { t: 'Clienti soddisfatti', d: 'Offriamo il miglior servizio<br>e la migliore esperienza.' },
        { t: 'Avventura autentica', d: 'Facciamo vivere ai nostri clienti<br>un’avventura vera.' },
        { t: 'Guide esperte', d: 'Lavoriamo solo con<br>guide turistiche esperte.' },
        { t: 'Date flessibili', d: 'Ci adattiamo volentieri<br>alle tue date di viaggio.' },
      ],
      introTitle: 'Viaggi senza pensieri,<br>servizio eccezionale',
      introP1: 'Progettiamo viaggi che vanno oltre le visite turistiche: esperienze radicate nella cultura, nell’autenticità e in un comfort impeccabile. Dalle antiche città della Via della Seta a paesaggi nascosti raramente visti dai turisti, ogni itinerario è studiato per adattarsi ai tuoi interessi, al tuo ritmo e al tuo stile di viaggio.',
      introP2: 'La nostra esperienza locale fa sì che tu non ti limiti a visitare i luoghi: entri davvero in contatto con loro.',
      introImgAlt: 'Viaggiatrice in una madrasa di Bukhara',
      promo1Title: 'Fuga in paradiso',
      promo1Text: 'Prenota ora e risparmia il 20%<br>sulla tua vacanza!',
      promo2Title: 'L’avventura<br>ti aspetta',
      promo2Text: 'Prenota un tour oggi e ricevi<br>un’escursione GRATUITA!',
      steps: [
        { t: 'Pianificazione', d: 'Pianifichiamo cosa fare<br>in ogni giorno di viaggio.' },
        { t: 'Prenotazione', d: 'Prenotiamo hotel<br>e spostamenti necessari.' },
        { t: 'Preparazione', d: 'Prepariamo alloggi<br>e tutto il necessario.' },
        { t: 'Esperienza', d: 'Ti offriamo il viaggio migliore<br>con la nostra guida.' },
      ],
      qualityTitle: 'Solo la migliore qualità per te',
      qualityText: 'Meriti la massima qualità<br>per esperienze indimenticabili.',
      qualityImgAlt: 'Piazza del Registan',
      stats: ['anni di esperienza', 'destinazioni', 'clienti soddisfatti', 'clienti serviti'],
      testimonials: [
        { q: 'Tutto era organizzato alla perfezione, dalle guide agli hotel. A Samarcanda e Bukhara sembrava di tornare indietro nel tempo, e la nostra guida dava vita a ogni storia. Consigliatissimo a chi cerca un’esperienza culturale più profonda.', f: 'Cliente dal Regno Unito' },
        { q: 'L’intero viaggio ha superato le nostre aspettative. L’itinerario aveva il ritmo giusto, il servizio era eccellente e abbiamo scoperto luoghi che da soli non avremmo mai trovato. L’Uzbekistan è splendido e questo team ha reso tutto semplicissimo.', f: 'Cliente dalla Nuova Zelanda' },
      ],
      mustSeeTitle: '10 attrazioni<br>imperdibili<br>in Uzbekistan',
      sideBlogTitles: ['Guida alla<br>Via della Seta per chi<br>parte la prima volta', 'Samarcanda o<br>Bukhara: quale<br>scegliere?'],
      newsletterText: 'Iscriviti alla nostra newsletter e ricevi offerte di viaggio esclusive, consigli da insider e ispirazione per le tue mete. Non perderti l’avventura: unisciti alla nostra mailing list oggi stesso!',
    },
    about: {
      intro: [
        'Siamo un team di viaggio locale, appassionato nel mostrare la vera bellezza dell’Uzbekistan. Grazie alla profonda conoscenza della storia, della cultura e dei tesori nascosti del nostro paese, creiamo viaggi studiati con cura che vanno oltre i percorsi turistici standard. Dall’iconica architettura di Samarcanda al fascino tranquillo di antiche città come Bukhara e Khiva, ogni esperienza è pensata per offrirti un legame autentico e memorabile con l’Uzbekistan.',
        'Il nostro obiettivo è semplice: rendere il tuo viaggio fluido, personale e stimolante. Ci occupiamo di ogni dettaglio, dalla pianificazione dei percorsi alla scelta delle guide migliori, fino al tuo comfort per tutta la durata del viaggio. Che sia la tua prima visita o un ritorno per approfondire, siamo qui per creare un viaggio adatto al tuo ritmo, ai tuoi interessi e alle tue aspettative.',
      ],
      services: [
        { t: 'Tour su misura', d: 'Itinerari creati su misura per il tuo ritmo, i tuoi interessi e il tuo budget' },
        { t: 'Tour in città e giornalieri', d: 'Passeggiate ed escursioni guidate a Samarcanda, Bukhara, Khiva e Tashkent' },
        { t: 'Biglietti di treni e voli', d: 'Treni Afrosiyob e voli interni prenotati e sincronizzati con il tuo itinerario' },
        { t: 'Hotel e yurte', d: 'Hotel centrali 3-5*, boutique hotel e campi di yurte' },
        { t: 'Guide locali autorizzate', d: 'Narratori esperti di storia, cultura e luoghi nascosti' },
        { t: 'Assistenza 24/7', d: 'Aiuto con e-visa / lettera d’invito e assistenza WhatsApp / Telegram' },
      ],
      roles: ['CEO', 'Tour operator', 'Guida', 'Guida'],
      ceoQuote: '«Credo nell’offrire ai nostri clienti solo un servizio di viaggio della migliore qualità.»',
    },
    contact: {
      addressHtml: 'Samarcanda,<br>Uzbekistan,<br>140100',
      hoursHtml: 'Lun – Ven<br>dalle 8:00 alle 17:00',
    },
    uzbekistan: {
      cities: ['Samarcanda', 'Bukhara', 'Khiva', 'Samarcanda'],
      paragraphs: [
        'Samarcanda è una delle città abitate ininterrottamente più antiche del mondo, dove la storia si respira a ogni passo. Un tempo tappa chiave della Via della Seta, fonde influenze persiane, islamiche e centroasiatiche in un’esperienza culturale unica. L’iconica piazza del Registan, con le sue grandi madrase rivestite di intricate maioliche blu, trasmette un senso di grandezza e bellezza che pochi luoghi possono eguagliare. Camminando per la città sei circondato da capolavori architettonici come Shah-i-Zinda e Gur-e-Amir, ognuno dei quali racconta storie di imperi, studiosi e antiche rotte commerciali.',
        'Oltre ai monumenti, Samarcanda offre un’atmosfera calda e autentica che rende il viaggio profondamente personale. I bazar locali sono pieni di spezie, pane fresco e dolci tradizionali, e il ritmo della vita è rilassato rispetto alle grandi città. È un luogo in cui esplorare una storia ricchissima di giorno e godersi la sera momenti semplici e memorabili, che sia condividere il plov con la gente del posto o guardare il sole tramontare su cupole secolari.',
      ],
    },
  },
};

export default it;
