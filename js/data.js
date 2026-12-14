// Dati dei titoli. Unico file da modificare per aggiungere/cambiare titoli.
//
// Campi fattuali: id, title, year, type ("film" | "serie"), runtime (minuti), tier ("essential" | "useful").
// Campi editoriali: order (ordine di visione consigliato = ordine di uscita), weight (peso nel punteggio
// di prontezza, 1-5, giudizio nostro), text.<lingua>.why (perche conta) e text.<lingua>.recap
// (riassunto di circa 2 minuti di lettura, scritto con parole nostre, senza spoiler su Doomsday).
//
// Fonti per titoli/anni/durate (verificate il 14 dicembre 2026):
//  - Marvel.com, "Countdown to Avengers: Doomsday" (tramite marvelmoviesorder.com/what-to-watch-before-avengers-doomsday/)
//  - Wikipedia (EN), pagina di ogni film/serie ("Running time", "No. of episodes").
// Le due stagioni di Loki: 6 episodi ciascuna, circa 4h48 (288 min) come da marvelmoviesorder.com.

export const META = {
  releaseDate: "2026-12-18", // uscita USA (Marvel.com). In Italia la data puo variare di un giorno o due.
  doomsdayRuntime: 150,
  lastVerified: "2026-12-14",
  sources: [
    "https://marvelmoviesorder.com/what-to-watch-before-avengers-doomsday/",
    "https://en.wikipedia.org/wiki/List_of_Marvel_Cinematic_Universe_films",
  ],
};

export const TITLES = [
  {
    id: "xmen", title: "X-Men", year: 2000, type: "film", runtime: 104, tier: "essential", order: 1, weight: 3,
    text: { it: {
      why: "Presenta Xavier e Magneto, due volti che Doomsday riporta in scena.",
      recap: "Nel mondo del film alcune persone nascono con poteri speciali: i mutanti. La politica discute se schedarli e controllarli, e molti li temono. Charles Xavier (Patrick Stewart) dirige una scuola per giovani mutanti e crede nella convivenza. Il suo ex amico Magneto (Ian McKellen) è convinto invece che i mutanti debbano difendersi con la forza e prepara un piano contro un vertice di leader mondiali. Wolverine e la giovane Rogue arrivano alla scuola e si ritrovano nel mezzo dello scontro. Da ricordare per Doomsday: il rapporto tra Xavier e Magneto, che si rispettano ma la pensano in modo opposto, e le altre facce di questa squadra, come Ciclope (James Marsden) e Mystique (Rebecca Romijn). Tutti e quattro sono nel cast ufficiale di Doomsday."
    } },
  },
  {
    id: "x2", title: "X2: X-Men United", year: 2003, type: "film", runtime: 133, tier: "essential", order: 2, weight: 2,
    text: { it: {
      why: "Secondo film degli X-Men originali: approfondisce la squadra e i suoi rapporti.",
      recap: "Un mutante teletrasportatore, Nightcrawler (Alan Cumming), attacca il Presidente degli Stati Uniti e il governo reagisce con una caccia ai mutanti guidata dal colonnello Stryker. L'esercito assalta la scuola di Xavier, che deve scappare. Per sopravvivere, gli X-Men si alleano con i loro nemici di sempre, Magneto e Mystique, in una tregua scomoda. Il film allarga il gruppo e mette al centro Jean Grey, che alla fine compie un sacrificio per salvare gli altri. Da ricordare per Doomsday: Xavier e Magneto costretti a collaborare, e il personaggio di Nightcrawler, interpretato da un attore presente nel cast ufficiale di Doomsday."
    } },
  },
  {
    id: "firstavenger", title: "Captain America: The First Avenger", year: 2011, type: "film", runtime: 124, tier: "essential", order: 3, weight: 2,
    text: { it: {
      why: "Nasce Steve Rogers: l'inizio della storia dei Vendicatori.",
      recap: "Siamo negli anni Quaranta, in piena guerra. Steve Rogers è un ragazzo gracile ma determinato, che vuole arruolarsi a ogni costo. Il dottor Erskine lo sceglie per un esperimento che lo trasforma in un super soldato. Steve diventa Captain America e combatte Teschio Rosso, capo dell'organizzazione Hydra, che usa il misterioso Tesseract come fonte di energia per armi devastanti. Nel film conosci anche Peggy Carter e Bucky, l'amico d'infanzia di Steve. Per fermare l'ultimo attacco, Steve fa precipitare l'aereo nel ghiaccio e si risveglia decenni dopo, nel mondo di oggi. Da ricordare: chi è Steve, che cosa ha perso e che cos'è il Tesseract."
    } },
  },
  {
    id: "avengers", title: "The Avengers", year: 2012, type: "film", runtime: 143, tier: "essential", order: 4, weight: 3,
    text: { it: {
      why: "La squadra si forma e conosci Loki, il villain del film.",
      recap: "Loki, fratello adottivo di Thor, ruba il Tesseract e apre un portale sopra New York per far arrivare un esercito alieno, i Chitauri. Nick Fury riunisce un gruppo improbabile: Iron Man, Captain America, Thor, Hulk, Vedova Nera e Occhio di Falco. All'inizio litigano, poi imparano a combattere insieme e fermano l'invasione. Thor riporta Loki e il Tesseract ad Asgard. Da ricordare: la squadra e i legami tra i suoi membri, il fatto che Loki sia un personaggio ambiguo che potrebbe non restare un semplice cattivo, e che il Tesseract sia un oggetto di enorme potere. Nella scena dopo i titoli di coda compare per la prima volta Thanos."
    } },
  },
  {
    id: "civilwar", title: "Captain America: Civil War", year: 2016, type: "film", runtime: 147, tier: "useful", order: 5, weight: 1,
    text: { it: {
      why: "I Vendicatori si dividono in due fazioni: utile per capire le fratture della squadra.",
      recap: "Dopo i danni causati dalle loro battaglie, i governi vogliono controllare i Vendicatori con un accordo, gli Accordi di Sokovia. Tony Stark è favorevole, Steve Rogers è contrario, e la squadra si spacca in due. Il conflitto si accende quando Bucky, l'amico di Steve, è accusato di un attentato. Nel film debuttano Black Panther (T'Challa) e il nuovo Spider-Man. Finisce con gli eroi divisi, alcuni ricercati e la fiducia tra Tony e Steve rotta. Da ricordare: perché i Vendicatori non sono più una squadra unita all'inizio di Infinity War."
    } },
  },
  {
    id: "infinitywar", title: "Avengers: Infinity War", year: 2018, type: "film", runtime: 149, tier: "essential", order: 6, weight: 4,
    text: { it: {
      why: "Thanos e le Gemme dell'Infinito: la minaccia più grande finora.",
      recap: "Thanos vuole raccogliere le sei Gemme dell'Infinito per dimezzare la vita nell'universo, convinto che sia l'unico modo per salvarlo. Gli eroi si sparpagliano: i Vendicatori e gli alleati sulla Terra, Iron Man, Doctor Strange e Spider-Man nello spazio, i Guardiani della Galassia a caccia delle gemme. Nonostante la resistenza, Thanos completa il suo piano con uno schiocco di dita: metà degli esseri viventi, compresi molti eroi, si dissolve in polvere. Da ricordare: cosa fanno le Gemme, quanto costa a Thanos la sua missione e come finisce il film, con i sopravvissuti sconfitti."
    } },
  },
  {
    id: "endgame", title: "Avengers: Endgame", year: 2019, type: "film", runtime: 181, tier: "essential", order: 7, weight: 5,
    text: { it: {
      why: "Chiude la Saga dell'Infinito e introduce i viaggi nel tempo.",
      recap: "Cinque anni dopo lo Schiocco, i Vendicatori rimasti cercano un modo per rimediare. Con l'aiuto di Ant-Man e della tecnologia del Regno Quantico, organizzano un viaggio nel tempo per recuperare le Gemme dell'Infinito in vari momenti del passato e annullare lo Schiocco. Una battaglia finale contro Thanos riunisce eroi di ogni parte dell'universo. Tony Stark si sacrifica per vincere. Steve Rogers riporta le Gemme nei loro tempi, resta nel passato e passa lo scudo a Sam Wilson. Da ricordare: le regole del viaggio nel tempo, cioè che cambiare il passato crea realtà alternative (nel 2012 Loki scappa con il Tesseract: da lì nasce la serie Loki), e che cosa è successo a Tony e Steve."
    } },
  },
  {
    id: "loki1", title: "Loki (stagione 1)", year: 2021, type: "serie", runtime: 288, tier: "essential", order: 8, weight: 5,
    text: { it: {
      why: "Spiega la TVA, le linee temporali e come nasce il multiverso.",
      recap: "La serie parte dal momento in cui Loki fugge con il Tesseract nel 2012, cambiando il corso degli eventi. L'ente che sorveglia il tempo, la TVA (Time Variance Authority), lo arresta: ogni deviazione dal percorso previsto è un crimine. L'agente Mobius gli propone di aiutarlo a fermare una «variante», un altro Loki che uccide gli agenti della TVA. La variante è Sylvie. Insieme scoprono che la TVA non è quello che sembra e arrivano alla fine del tempo, dove incontrano Colui che Rimane, l'uomo che controllava la linea temporale per impedire una guerra tra universi. Sylvie lo uccide: la linea temporale si dirama e il multiverso si apre. Da ricordare: cosa sono TVA, varianti e «Sacra Linea Temporale», e perché senza quell'uomo il multiverso è aperto."
    } },
  },
  {
    id: "shangchi", title: "Shang-Chi and the Legend of the Ten Rings", year: 2021, type: "film", runtime: 132, tier: "essential", order: 9, weight: 2,
    text: { it: {
      why: "Introduce Shang-Chi e i Dieci Anelli; Simu Liu è nel cast di Doomsday.",
      recap: "Shang-Chi vive a San Francisco con un lavoro normale, ma nasconde il suo passato: è figlio di Wenwu, capo dell'organizzazione dei Dieci Anelli, che possiede dieci anelli dai grandi poteri. Quando il padre lo ritrova, Shang-Chi torna a confrontarsi con la sua famiglia, compresa la sorella Xialing, e scopre il villaggio nascosto di Ta Lo. Alla fine affronta una minaccia antica e prende in mano gli anelli. Da ricordare: chi è Shang-Chi, cosa sono i Dieci Anelli e che nella scena dopo i titoli Wong, Captain Marvel e Bruce Banner studiano gli anelli, scoprendo che emettono un segnale misterioso."
    } },
  },
  {
    id: "nwh", title: "Spider-Man: No Way Home", year: 2021, type: "film", runtime: 148, tier: "essential", order: 10, weight: 4,
    text: { it: {
      why: "Il multiverso si spalanca: arrivano personaggi da altri universi.",
      recap: "Dopo che la sua identità è stata rivelata a tutto il mondo, Peter Parker chiede aiuto a Doctor Strange per far dimenticare a tutti che Spider-Man è lui. L'incantesimo però va storto e apre varchi tra universi: arrivano nemici che nei loro mondi avevano già affrontato altri Spider-Man. Peter vuole aiutarli invece di rimandarli indietro a morire, e nel finale incontra altri due Peter Parker, interpretati da Tobey Maguire e Andrew Garfield. Alla fine, per riparare il danno, Strange lancia un nuovo incantesimo: nessuno si ricorda più di Peter, che resta da solo. Da ricordare: l'idea che universi diversi possano incrociarsi e portare qui personaggi che non dovrebbero esserci."
    } },
  },
  {
    id: "dsmm", title: "Doctor Strange in the Multiverse of Madness", year: 2022, type: "film", runtime: 126, tier: "essential", order: 11, weight: 3,
    text: { it: {
      why: "Esplora universi alternativi e mostra cosa succede quando si scontrano.",
      recap: "Doctor Strange incontra America Chavez, una ragazza che può viaggiare tra gli universi ma non controlla il proprio potere. È inseguita da Wanda Maximoff, la Scarlet Witch, che vuole rubarle questa capacità per ritrovare i figli che ha creato in un altro universo, a costo di tutto. Nel viaggio tra mondi diversi, Strange incontra versioni alternative di eroi che conosci, tra cui un gruppo chiamato Illuminati (con Patrick Stewart nel ruolo di Xavier e John Krasinski in quello di Reed Richards), e vede che i suoi errori in un universo possono avere conseguenze in un altro. Da ricordare: l'esistenza di versioni alternative dei personaggi e il fatto che Wanda sia caduta nel lato oscuro."
    } },
  },
  {
    id: "wakandaforever", title: "Black Panther: Wakanda Forever", year: 2022, type: "film", runtime: 161, tier: "essential", order: 12, weight: 3,
    text: { it: {
      why: "Il Wakanda dopo la morte di T'Challa: Shuri, M'Baku e Namor.",
      recap: "Il re T'Challa è morto e il Wakanda cerca di andare avanti senza il suo Black Panther. Quando il mondo vuole mettere le mani sul vibranio, il metallo prezioso del paese, emerge una potenza nascosta: Talokan, una civiltà sottomarina guidata da Namor, che vuole difendere il proprio popolo e chiede al Wakanda di allearsi, o di subire. Shuri, sorella di T'Challa, deve affrontare il lutto e decidere che tipo di eroina vuole essere: nel finale diventa la nuova Black Panther. Da ricordare: i personaggi principali (Shuri, M'Baku, Namor) e un nuovo equilibrio tra Wakanda e Talokan."
    } },
  },
  {
    id: "loki2", title: "Loki (stagione 2)", year: 2023, type: "serie", runtime: 288, tier: "essential", order: 13, weight: 4,
    text: { it: {
      why: "Mostra dove va a finire la storia delle linee temporali ramificate.",
      recap: "Dopo il finale della prima stagione, il tempo è fuori controllo: la linea temporale si dirama senza sosta e la TVA rischia di crollare. Loki ha un problema in più: «salta» involontariamente tra momenti diversi della sua vita. Insieme a Mobius, Sylvie e agli altri, cerca di impedire che tutte le linee temporali si spengano, scoprendo che la macchina che le sostiene, il telaio temporale, sta cedendo. La stagione porta Loki a una scelta difficile, con cui sceglie un ruolo nuovo e decisivo per l'equilibrio di tutti i rami del tempo. Da ricordare: cosa succede quando il multiverso cresce senza controllo, e che fine fa Loki."
    } },
  },
  {
    id: "dw", title: "Deadpool & Wolverine", year: 2024, type: "film", runtime: 128, tier: "essential", order: 14, weight: 4,
    text: { it: {
      why: "Porta nell'MCU i personaggi dei film X-Men della Fox.",
      recap: "Wade Wilson, cioè Deadpool, viene reclutato dalla TVA, la stessa organizzazione di Loki, perché il suo universo è in pericolo. Per salvarlo cerca una versione di Wolverine che lo aiuti, e i due finiscono nel Vuoto, una terra di nessuno dove finiscono personaggi e storie cancellati dal tempo e dove incontrano eroi dei vecchi film Marvel prodotti dalla Fox. A guidare quel mondo c'è Cassandra Nova, una nemica molto potente. Da ricordare: il ruolo della TVA, l'idea che esistano universi con le loro storie, e che i personaggi dei film Fox siano ormai parte del gioco."
    } },
  },
  {
    id: "bnw", title: "Captain America: Brave New World", year: 2025, type: "film", runtime: 118, tier: "essential", order: 15, weight: 2,
    text: { it: {
      why: "Sam Wilson è il nuovo Captain America; Anthony Mackie è nel cast di Doomsday.",
      recap: "Sam Wilson ha raccolto lo scudo di Steve Rogers e ora è il nuovo Captain America. Quando Thaddeus Ross, diventato presidente degli Stati Uniti, si trova coinvolto in una crisi internazionale, Sam deve scoprire chi c'è dietro e difendere la sua credibilità come simbolo. Il film mostra le tensioni politiche attorno a un nuovo materiale ottenuto da un'isola emersa nell'oceano, e culmina nello scontro tra Sam e un Ross trasformato in Hulk Rosso. Da ricordare: Sam come nuovo Captain America e il ruolo di Ross."
    } },
  },
  {
    id: "thunderbolts", title: "Thunderbolts*", year: 2025, type: "film", runtime: 127, tier: "essential", order: 16, weight: 4,
    text: { it: {
      why: "Una nuova squadra di antieroi, con una scena finale che porta a Doomsday.",
      recap: "Un gruppo di antieroi e persone che hanno sbagliato molto, tra cui Yelena Belova, Bucky Barnes, John Walker, Ghost, Taskmaster e Red Guardian, si ritrova intrappolato in una trappola ordita da Valentina Allegra de Fontaine, una funzionaria che li usa a proprio vantaggio. Costretti a collaborare, scoprono Bob, un uomo con poteri enormi e una zona d'ombra che minaccia tutti. Alla fine, la squadra sceglie di restare unita e viene presentata al pubblico con un nome nuovo, i Nuovi Vendicatori. Da ricordare: i membri del gruppo e la scena dopo i titoli di coda, che porta direttamente a Doomsday."
    } },
  },
  {
    id: "ff", title: "The Fantastic Four: First Steps", year: 2025, type: "film", runtime: 114, tier: "essential", order: 17, weight: 5,
    text: { it: {
      why: "La Prima Famiglia Marvel arriva nell'MCU; la scena finale introduce Doctor Doom.",
      recap: "Il film è ambientato in un mondo dall'aspetto retro-futuristico anni Sessanta, diverso dalla Terra che conosci dagli altri film. Reed Richards (Pedro Pascal), Sue Storm (Vanessa Kirby), Johnny Storm (Joseph Quinn) e Ben Grimm (Ebon Moss-Bachrach) sono famosi come eroi e come famiglia. La loro vita cambia quando il gigantesco Galactus punta alla Terra, annunciato dal Silver Surfer, e l'intera umanità è in pericolo. La squadra deve trovare una soluzione senza perdere ciò che le sta più a cuore. Da ricordare: chi sono i quattro, Galactus e la scena dopo i titoli di coda, in cui compare per la prima volta Victor von Doom (Robert Downey Jr.), cioè Doctor Doom."
    } },
  },
  {
    id: "bnd", title: "Spider-Man: Brand New Day", year: 2026, type: "film", runtime: 145, tier: "useful", order: 18, weight: 1,
    text: { it: {
      why: "L'ultimo film Marvel prima di Doomsday.",
      recap: "Quattro anni dopo No Way Home, nessuno si ricorda di Peter Parker: lui protegge New York in segreto, senza che nessuno lo sappia, come Spider-Man. La storia lo mette di fronte a una nuova minaccia legata a una giovane telepatica, e Peter scopre di avere nuove capacità che stenta a controllare. Nel film compaiono anche altri personaggi Marvel, come Hulk e Yelena Belova. È l'ultimo film prima di Doomsday ma non è indispensabile: se hai poco tempo, puoi saltarlo. Da ricordare: Peter è rimasto solo e continua a fare l'eroe."
    } },
  },
];
