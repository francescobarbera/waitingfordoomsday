// Dati dei titoli. Unico file da modificare per aggiungere/cambiare titoli.
//
// Campi fattuali: id, title (titolo inglese, usato quando non c'e un titolo locale), year, type ("film" | "serie"),
// runtime (minuti; per le serie la somma delle durate degli episodi della stagione).
// names: titoli ufficiali localizzati solo dove differiscono dall'inglese (it, es, fr, de, pt). Fonte: collegamenti
// interlingua di Wikipedia (it/es/fr/de/pt) verificati il 14 dicembre 2026; per il portoghese del Brasile i titoli
// ufficiali di distribuzione dove Wikipedia usa quello inglese (vedi README, "Traduzioni da ricontrollare").
// order: ordine di visione consigliato (= ordine di uscita; VisionQuest in fondo, come nella lista ufficiale Disney+
// "Countdown to Avengers: Doomsday").
// text.<lingua>.recap: riassunto brevissimo, 2-3 frasi, scritto con parole nostre, senza spoiler su Doomsday.
// poster: nome del file in assets/posters/ (vedi assets/posters/manifest.json per la fonte di ogni locandina).
//
// Durate verificate il 14 dicembre 2026 su Wikipedia (EN): "Running time" nella pagina di ogni film;
// per Loki la durata di ogni episodio nella pagina dell'episodio (stagione 1: 52+54+42+48+49+46 = 291 min;
// stagione 2: 47+51+55+50+46+58 = 307 min).

export const META = {
  "releaseDate": "2026-12-18",
  "doomsdayRuntime": 150,
  "lastVerified": "2026-12-14",
  "sources": [
    "https://marvelmoviesorder.com/what-to-watch-before-avengers-doomsday/",
    "https://en.wikipedia.org/wiki/List_of_Marvel_Cinematic_Universe_films"
  ]
};

export const TITLES = [
  {
    id: "xmen", title: "X-Men", year: 2000, type: "film", runtime: 104, order: 1,
    poster: "xmen.webp",
    names: {"pt":"X-Men: O Filme"},
    text: {
      "it": {
            "recap": "I mutanti nascono con poteri speciali e il mondo li teme. Xavier li protegge nella sua scuola, Magneto vuole la guerra: due ex amici su fronti opposti. Con loro Wolverine, Rogue, Ciclope e Mystique."
      },
      "en": {
            "recap": "Mutants are born with special powers, and the world fears them. Xavier protects them at his school, Magneto wants war: two former friends on opposite sides. Wolverine, Rogue, Cyclops and Mystique are in it too."
      },
      "es": {
            "recap": "Los mutantes nacen con poderes especiales y el mundo les teme. Xavier los protege en su escuela, Magneto quiere la guerra: dos antiguos amigos en bandos opuestos. Con ellos, Wolverine, Rogue, Cíclope y Mystique."
      },
      "fr": {
            "recap": "Les mutants naissent avec des pouvoirs spéciaux et le monde les craint. Xavier les protège dans son école, Magneto veut la guerre : deux anciens amis dans des camps opposés. Avec eux, Wolverine, Rogue, Cyclope et Mystique."
      },
      "de": {
            "recap": "Mutanten werden mit besonderen Kräften geboren, und die Welt fürchtet sie. Xavier schützt sie in seiner Schule, Magneto will Krieg: zwei frühere Freunde auf entgegengesetzten Seiten. Dabei sind Wolverine, Rogue, Cyclops und Mystique."
      },
      "pt": {
            "recap": "Mutantes nascem com poderes especiais e o mundo os teme. Xavier os protege em sua escola, Magneto quer guerra: dois ex-amigos em lados opostos. Com eles, Wolverine, Vampira, Ciclope e Mística."
      }
    },
  },
  {
    id: "x2", title: "X2: X-Men United", year: 2003, type: "film", runtime: 133, order: 2,
    poster: "x2.webp",
    names: {"it":"X-Men 2","es":"X-Men 2","fr":"X-Men 2","de":"X-Men 2","pt":"X-Men 2"},
    text: {
      "it": {
            "recap": "Dopo un attacco al Presidente parte la caccia ai mutanti e la scuola di Xavier cade. Gli X-Men si alleano con Magneto e Mystique, e Jean Grey si sacrifica per salvare tutti."
      },
      "en": {
            "recap": "After an attack on the President, a hunt for mutants begins and Xavier's school falls. The X-Men team up with Magneto and Mystique, and Jean Grey sacrifices herself to save everyone."
      },
      "es": {
            "recap": "Tras un ataque al Presidente empieza la caza de mutantes y cae la escuela de Xavier. Los X-Men se alían con Magneto y Mystique, y Jean Grey se sacrifica para salvar a todos."
      },
      "fr": {
            "recap": "Après une attaque contre le Président, la chasse aux mutants commence et l'école de Xavier tombe. Les X-Men s'allient à Magneto et Mystique, et Jean Grey se sacrifie pour sauver tout le monde."
      },
      "de": {
            "recap": "Nach einem Angriff auf den Präsidenten beginnt die Jagd auf Mutanten, und Xaviers Schule fällt. Die X-Men verbünden sich mit Magneto und Mystique, und Jean Grey opfert sich, um alle zu retten."
      },
      "pt": {
            "recap": "Depois de um ataque ao Presidente, começa a caça aos mutantes e a escola de Xavier cai. Os X-Men se aliam a Magneto e Mística, e Jean Grey se sacrifica para salvar todos."
      }
    },
  },
  {
    id: "firstavenger", title: "Captain America: The First Avenger", year: 2011, type: "film", runtime: 124, order: 3,
    poster: "firstavenger.webp",
    names: {"it":"Captain America - Il primo Vendicatore","es":"Capitán América: el primer vengador","fr":"Captain America: First Avenger","pt":"Capitão América: O Primeiro Vingador"},
    text: {
      "it": {
            "recap": "Nel 1943 il gracile Steve Rogers diventa un super soldato e combatte Teschio Rosso, che usa il Tesseract per armare l'Hydra. Finisce nel ghiaccio e si risveglia decenni dopo."
      },
      "en": {
            "recap": "In 1943 the frail Steve Rogers becomes a super soldier and fights the Red Skull, who uses the Tesseract to arm Hydra. He ends up frozen in ice and wakes up decades later."
      },
      "es": {
            "recap": "En 1943 el frágil Steve Rogers se convierte en supersoldado y lucha contra Cráneo Rojo, que usa el Teseracto para armar a Hydra. Acaba congelado y despierta décadas después."
      },
      "fr": {
            "recap": "En 1943, le frêle Steve Rogers devient un super-soldat et affronte Red Skull, qui utilise le Tesseract pour armer l'Hydra. Il finit dans la glace et se réveille des décennies plus tard."
      },
      "de": {
            "recap": "1943 wird der schmächtige Steve Rogers zum Supersoldaten und kämpft gegen Red Skull, der mit dem Tesserakt Hydra bewaffnet. Er landet im Eis und erwacht Jahrzehnte später."
      },
      "pt": {
            "recap": "Em 1943, o franzino Steve Rogers vira um supersoldado e enfrenta o Caveira Vermelha, que usa o Tesseract para armar a Hidra. Ele fica preso no gelo e acorda décadas depois."
      }
    },
  },
  {
    id: "avengers", title: "The Avengers", year: 2012, type: "film", runtime: 143, order: 4,
    poster: "avengers.webp",
    names: {"fr":"Avengers","de":"Marvel's The Avengers","pt":"Os Vingadores"},
    text: {
      "it": {
            "recap": "Loki ruba il Tesseract e porta un esercito alieno su New York. Iron Man, Captain America, Thor, Hulk, Vedova Nera e Occhio di Falco fanno squadra e lo fermano. Nella scena finale compare Thanos."
      },
      "en": {
            "recap": "Loki steals the Tesseract and brings an alien army to New York. Iron Man, Captain America, Thor, Hulk, Black Widow and Hawkeye form a team and stop him. Thanos appears in the final scene."
      },
      "es": {
            "recap": "Loki roba el Teseracto y trae un ejército alienígena a Nueva York. Iron Man, Capitán América, Thor, Hulk, Viuda Negra y Ojo de Halcón hacen equipo y lo detienen. En la escena final aparece Thanos."
      },
      "fr": {
            "recap": "Loki vole le Tesseract et fait venir une armée extraterrestre à New York. Iron Man, Captain America, Thor, Hulk, Black Widow et Hawkeye font équipe et l'arrêtent. Thanos apparaît dans la scène finale."
      },
      "de": {
            "recap": "Loki stiehlt den Tesserakt und holt eine Alien-Armee nach New York. Iron Man, Captain America, Thor, Hulk, Black Widow und Hawkeye werden ein Team und stoppen ihn. In der letzten Szene taucht Thanos auf."
      },
      "pt": {
            "recap": "Loki rouba o Tesseract e traz um exército alienígena a Nova York. Homem de Ferro, Capitão América, Thor, Hulk, Viúva Negra e Gavião Arqueiro formam uma equipe e o detêm. Na cena final aparece Thanos."
      }
    },
  },
  {
    id: "civilwar", title: "Captain America: Civil War", year: 2016, type: "film", runtime: 147, order: 5,
    poster: "civilwar.webp",
    names: {"de":"The First Avenger: Civil War","es":"Capitán América: Civil War","pt":"Capitão América: Guerra Civil"},
    text: {
      "it": {
            "recap": "I governi vogliono controllare i Vendicatori: Tony è d'accordo, Steve no, e la squadra si spacca. Debuttano Black Panther e il nuovo Spider-Man."
      },
      "en": {
            "recap": "Governments want to control the Avengers: Tony agrees, Steve doesn't, and the team splits. Black Panther and the new Spider-Man make their debut."
      },
      "es": {
            "recap": "Los gobiernos quieren controlar a los Vengadores: Tony está de acuerdo, Steve no, y el equipo se parte. Debutan Pantera Negra y el nuevo Spider-Man."
      },
      "fr": {
            "recap": "Les gouvernements veulent contrôler les Avengers : Tony est d'accord, Steve non, et l'équipe se divise. Black Panther et le nouveau Spider-Man font leurs débuts."
      },
      "de": {
            "recap": "Die Regierungen wollen die Avengers kontrollieren: Tony ist dafür, Steve dagegen, und das Team zerbricht. Black Panther und der neue Spider-Man debütieren."
      },
      "pt": {
            "recap": "Os governos querem controlar os Vingadores: Tony concorda, Steve não, e a equipe se divide. Estreiam o Pantera Negra e o novo Homem-Aranha."
      }
    },
  },
  {
    id: "infinitywar", title: "Avengers: Infinity War", year: 2018, type: "film", runtime: 149, order: 6,
    poster: "infinitywar.webp",
    names: {"pt":"Vingadores: Guerra Infinita"},
    text: {
      "it": {
            "recap": "Thanos raccoglie le sei Gemme dell'Infinito per dimezzare la vita nell'universo. Gli eroi non riescono a fermarlo: con uno schiocco metà degli esseri viventi si dissolve."
      },
      "en": {
            "recap": "Thanos gathers the six Infinity Stones to halve all life in the universe. The heroes fail to stop him: with a snap, half of all living beings turn to dust."
      },
      "es": {
            "recap": "Thanos reúne las seis Gemas del Infinito para reducir a la mitad la vida del universo. Los héroes no logran detenerlo: con un chasquido, la mitad de los seres vivos se convierte en polvo."
      },
      "fr": {
            "recap": "Thanos réunit les six Pierres d'Infinité pour réduire de moitié la vie dans l'univers. Les héros n'arrivent pas à l'arrêter : d'un claquement de doigts, la moitié des êtres vivants part en poussière."
      },
      "de": {
            "recap": "Thanos sammelt die sechs Infinity-Steine, um das Leben im Universum zu halbieren. Die Helden können ihn nicht stoppen: Mit einem Fingerschnipsen zerfällt die Hälfte aller Lebewesen zu Staub."
      },
      "pt": {
            "recap": "Thanos reúne as seis Joias do Infinito para reduzir pela metade a vida no universo. Os heróis não conseguem detê-lo: com um estalo, metade dos seres vivos vira pó."
      }
    },
  },
  {
    id: "endgame", title: "Avengers: Endgame", year: 2019, type: "film", runtime: 181, order: 7,
    poster: "endgame.webp",
    names: {"pt":"Vingadores: Ultimato"},
    text: {
      "it": {
            "recap": "Cinque anni dopo lo Schiocco, gli eroi superstiti usano il viaggio nel tempo per riprendere le Gemme. Tony si sacrifica, Steve passa lo scudo a Sam. Nel 2012 Loki scappa col Tesseract: da lì nasce la serie."
      },
      "en": {
            "recap": "Five years after the Snap, the surviving heroes use time travel to retrieve the Stones. Tony sacrifices himself, Steve hands his shield to Sam. In 2012 Loki escapes with the Tesseract: that's where the series begins."
      },
      "es": {
            "recap": "Cinco años después del Chasquido, los héroes supervivientes usan el viaje en el tiempo para recuperar las Gemas. Tony se sacrifica y Steve pasa su escudo a Sam. En 2012 Loki escapa con el Teseracto: de ahí nace la serie."
      },
      "fr": {
            "recap": "Cinq ans après le Snap, les héros survivants utilisent le voyage dans le temps pour récupérer les Pierres. Tony se sacrifie, Steve confie son bouclier à Sam. En 2012, Loki s'enfuit avec le Tesseract : la série naît de là."
      },
      "de": {
            "recap": "Fünf Jahre nach dem Fingerschnipsen holen die übrigen Helden per Zeitreise die Steine zurück. Tony opfert sich, Steve gibt seinen Schild an Sam. 2012 entkommt Loki mit dem Tesserakt: Dort beginnt die Serie."
      },
      "pt": {
            "recap": "Cinco anos após o Estalo, os heróis sobreviventes usam viagem no tempo para recuperar as Joias. Tony se sacrifica, Steve passa o escudo a Sam. Em 2012 Loki foge com o Tesseract: daí nasce a série."
      }
    },
  },
  {
    id: "loki1", title: "Loki (season 1)", year: 2021, type: "serie", runtime: 291, order: 8,
    poster: "loki1.webp",
    names: {"it":"Loki (stagione 1)","es":"Loki (temporada 1)","fr":"Loki (saison 1)","de":"Loki (Staffel 1)","pt":"Loki (1ª temporada)"},
    text: {
      "it": {
            "recap": "Dopo la fuga del 2012 la TVA arresta Loki. Con Mobius e la variante Sylvie scopre chi governa la Sacra Linea Temporale. Sylvie lo uccide e il multiverso si apre."
      },
      "en": {
            "recap": "After the 2012 escape, the TVA arrests Loki. With Mobius and the variant Sylvie he discovers who rules the Sacred Timeline. Sylvie kills him and the multiverse opens."
      },
      "es": {
            "recap": "Tras la fuga de 2012, la AVT arresta a Loki. Con Mobius y la variante Sylvie descubre quién gobierna la Sagrada Línea Temporal. Sylvie lo mata y se abre el multiverso."
      },
      "fr": {
            "recap": "Après l'évasion de 2012, la TVA arrête Loki. Avec Mobius et la variante Sylvie, il découvre qui gouverne la Chronologie Sacrée. Sylvie le tue et le multivers s'ouvre."
      },
      "de": {
            "recap": "Nach der Flucht von 2012 verhaftet die TVA Loki. Mit Mobius und der Variante Sylvie findet er heraus, wer die Heilige Zeitlinie lenkt. Sylvie tötet ihn, und das Multiversum öffnet sich."
      },
      "pt": {
            "recap": "Após a fuga de 2012, a AVT prende Loki. Com Mobius e a variante Sylvie, ele descobre quem comanda a Linha do Tempo Sagrada. Sylvie o mata e o multiverso se abre."
      }
    },
  },
  {
    id: "shangchi", title: "Shang-Chi and the Legend of the Ten Rings", year: 2021, type: "film", runtime: 132, order: 9,
    poster: "shangchi.webp",
    names: {"it":"Shang-Chi e la leggenda dei Dieci Anelli","es":"Shang-Chi y la leyenda de los Diez Anillos","fr":"Shang-Chi et la Légende des Dix Anneaux","pt":"Shang-Chi e a Lenda dos Dez Anéis"},
    text: {
      "it": {
            "recap": "Shang-Chi nasconde di essere il figlio di Wenwu, capo dei Dieci Anelli. Il padre lo ritrova e lo trascina in uno scontro con una minaccia antica. Dopo i titoli, Wong e Captain Marvel studiano gli anelli."
      },
      "en": {
            "recap": "Shang-Chi hides that he's the son of Wenwu, head of the Ten Rings. His father finds him and drags him into a fight against an ancient threat. After the credits, Wong and Captain Marvel study the rings."
      },
      "es": {
            "recap": "Shang-Chi oculta que es hijo de Wenwu, jefe de los Diez Anillos. Su padre lo encuentra y lo arrastra a una lucha contra una amenaza ancestral. Tras los créditos, Wong y Capitana Marvel estudian los anillos."
      },
      "fr": {
            "recap": "Shang-Chi cache qu'il est le fils de Wenwu, chef des Dix Anneaux. Son père le retrouve et l'entraîne dans un combat contre une menace ancienne. Après le générique, Wong et Captain Marvel étudient les anneaux."
      },
      "de": {
            "recap": "Shang-Chi verheimlicht, dass er der Sohn von Wenwu ist, dem Anführer der Zehn Ringe. Sein Vater findet ihn und zieht ihn in den Kampf gegen eine uralte Bedrohung. Im Abspann untersuchen Wong und Captain Marvel die Ringe."
      },
      "pt": {
            "recap": "Shang-Chi esconde que é filho de Wenwu, chefe dos Dez Anéis. O pai o encontra e o arrasta para uma luta contra uma ameaça ancestral. Depois dos créditos, Wong e a Capitã Marvel estudam os anéis."
      }
    },
  },
  {
    id: "nwh", title: "Spider-Man: No Way Home", year: 2021, type: "film", runtime: 148, order: 10,
    poster: "nwh.webp",
    names: {"pt":"Homem-Aranha: Sem Volta para Casa"},
    text: {
      "it": {
            "recap": "Il mondo conosce l'identità di Peter Parker e lui chiede aiuto a Doctor Strange. L'incantesimo apre il multiverso: arrivano vecchi nemici e altri due Spider-Man. Alla fine nessuno si ricorda più di Peter."
      },
      "en": {
            "recap": "The world learns Peter Parker's identity and he asks Doctor Strange for help. The spell opens the multiverse: old enemies arrive, and two other Spider-Men. In the end nobody remembers Peter."
      },
      "es": {
            "recap": "El mundo conoce la identidad de Peter Parker y él pide ayuda al Doctor Strange. El hechizo abre el multiverso: llegan viejos enemigos y otros dos Spider-Man. Al final nadie recuerda a Peter."
      },
      "fr": {
            "recap": "Le monde apprend l'identité de Peter Parker et il demande de l'aide à Doctor Strange. Le sort ouvre le multivers : d'anciens ennemis arrivent, ainsi que deux autres Spider-Man. À la fin, plus personne ne se souvient de Peter."
      },
      "de": {
            "recap": "Die Welt kennt Peter Parkers Identität, und er bittet Doctor Strange um Hilfe. Der Zauber öffnet das Multiversum: Alte Feinde und zwei weitere Spider-Men tauchen auf. Am Ende erinnert sich niemand mehr an Peter."
      },
      "pt": {
            "recap": "O mundo descobre a identidade de Peter Parker e ele pede ajuda ao Doutor Estranho. O feitiço abre o multiverso: chegam velhos inimigos e outros dois Homens-Aranha. No fim, ninguém mais se lembra de Peter."
      }
    },
  },
  {
    id: "dsmm", title: "Doctor Strange in the Multiverse of Madness", year: 2022, type: "film", runtime: 126, order: 11,
    poster: "dsmm.webp",
    names: {"it":"Doctor Strange nel Multiverso della Follia","es":"Doctor Strange en el multiverso de la locura","pt":"Doutor Estranho no Multiverso da Loucura"},
    text: {
      "it": {
            "recap": "Strange protegge America Chavez, che viaggia tra gli universi, da Wanda Maximoff, decisa a riavere i suoi figli. Incontra versioni alternative degli eroi, come gli Illuminati con Xavier e Reed Richards."
      },
      "en": {
            "recap": "Strange protects America Chavez, who travels between universes, from Wanda Maximoff, set on getting her children back. He meets alternate versions of heroes, like the Illuminati with Xavier and Reed Richards."
      },
      "es": {
            "recap": "Strange protege a America Chavez, que viaja entre universos, de Wanda Maximoff, decidida a recuperar a sus hijos. Conoce versiones alternativas de los héroes, como los Illuminati con Xavier y Reed Richards."
      },
      "fr": {
            "recap": "Strange protège America Chavez, qui voyage entre les univers, de Wanda Maximoff, décidée à retrouver ses enfants. Il rencontre des versions alternatives des héros, comme les Illuminati avec Xavier et Reed Richards."
      },
      "de": {
            "recap": "Strange beschützt America Chavez, die zwischen Universen reist, vor Wanda Maximoff, die ihre Kinder zurückholen will. Er trifft alternative Versionen der Helden, etwa die Illuminati mit Xavier und Reed Richards."
      },
      "pt": {
            "recap": "Estranho protege America Chavez, que viaja entre universos, de Wanda Maximoff, decidida a reaver seus filhos. Ele conhece versões alternativas dos heróis, como os Illuminati com Xavier e Reed Richards."
      }
    },
  },
  {
    id: "wakandaforever", title: "Black Panther: Wakanda Forever", year: 2022, type: "film", runtime: 161, order: 12,
    poster: "wakandaforever.webp",
    text: {
      "it": {
            "recap": "T'Challa è morto e il Wakanda difende il suo vibranio da Talokan, il popolo sottomarino di Namor. Shuri, nel lutto, diventa la nuova Black Panther."
      },
      "en": {
            "recap": "T'Challa is dead and Wakanda defends its vibranium from Talokan, Namor's underwater people. Shuri, in mourning, becomes the new Black Panther."
      },
      "es": {
            "recap": "T'Challa ha muerto y Wakanda defiende su vibranium de Talokan, el pueblo submarino de Namor. Shuri, de luto, se convierte en la nueva Pantera Negra."
      },
      "fr": {
            "recap": "T'Challa est mort et le Wakanda défend son vibranium contre Talokan, le peuple sous-marin de Namor. Shuri, en deuil, devient la nouvelle Black Panther."
      },
      "de": {
            "recap": "T'Challa ist tot, und Wakanda verteidigt sein Vibranium gegen Talokan, Namors Volk unter Wasser. Shuri wird in ihrer Trauer die neue Black Panther."
      },
      "pt": {
            "recap": "T'Challa morreu e Wakanda defende seu vibranium de Talokan, o povo submarino de Namor. Shuri, de luto, se torna a nova Pantera Negra."
      }
    },
  },
  {
    id: "loki2", title: "Loki (season 2)", year: 2023, type: "serie", runtime: 307, order: 13,
    poster: "loki2.webp",
    names: {"it":"Loki (stagione 2)","es":"Loki (temporada 2)","fr":"Loki (saison 2)","de":"Loki (Staffel 2)","pt":"Loki (2ª temporada)"},
    text: {
      "it": {
            "recap": "Il tempo si spezza e la TVA rischia di crollare, mentre Loki salta tra momenti diversi della sua vita. Con Mobius e Sylvie cerca di salvare tutte le linee temporali e fa una scelta decisiva."
      },
      "en": {
            "recap": "Time breaks apart and the TVA is close to collapse, while Loki jumps between moments of his life. With Mobius and Sylvie he tries to save every timeline and makes a decisive choice."
      },
      "es": {
            "recap": "El tiempo se rompe y la AVT está a punto de caer, mientras Loki salta entre momentos de su vida. Con Mobius y Sylvie intenta salvar todas las líneas temporales y toma una decisión clave."
      },
      "fr": {
            "recap": "Le temps se brise et la TVA menace de s'effondrer, tandis que Loki saute entre différents moments de sa vie. Avec Mobius et Sylvie, il tente de sauver toutes les lignes temporelles et fait un choix décisif."
      },
      "de": {
            "recap": "Die Zeit zerbricht und der TVA droht der Zusammenbruch, während Loki zwischen Momenten seines Lebens springt. Mit Mobius und Sylvie versucht er, alle Zeitlinien zu retten, und trifft eine entscheidende Wahl."
      },
      "pt": {
            "recap": "O tempo se parte e a AVT está perto de desabar, enquanto Loki salta entre momentos da própria vida. Com Mobius e Sylvie, ele tenta salvar todas as linhas do tempo e faz uma escolha decisiva."
      }
    },
  },
  {
    id: "dw", title: "Deadpool & Wolverine", year: 2024, type: "film", runtime: 128, order: 14,
    poster: "dw.webp",
    names: {"fr":"Deadpool et Wolverine"},
    text: {
      "it": {
            "recap": "La TVA recluta Deadpool per salvare il suo universo e lui cerca un Wolverine che lo aiuti. Finiscono nel Vuoto, dove incontrano Cassandra Nova e gli eroi dei vecchi film Fox."
      },
      "en": {
            "recap": "The TVA recruits Deadpool to save his universe, and he looks for a Wolverine to help him. They end up in the Void, where they meet Cassandra Nova and heroes from the old Fox films."
      },
      "es": {
            "recap": "La AVT recluta a Deadpool para salvar su universo y él busca un Wolverine que le ayude. Acaban en el Vacío, donde conocen a Cassandra Nova y a los héroes de las viejas películas de Fox."
      },
      "fr": {
            "recap": "La TVA recrute Deadpool pour sauver son univers, et il cherche un Wolverine pour l'aider. Ils atterrissent dans le Vide, où ils rencontrent Cassandra Nova et les héros des anciens films Fox."
      },
      "de": {
            "recap": "Die TVA wirbt Deadpool an, um sein Universum zu retten, und er sucht einen Wolverine, der ihm hilft. Sie landen in der Leere, wo sie Cassandra Nova und Helden der alten Fox-Filme treffen."
      },
      "pt": {
            "recap": "A AVT recruta o Deadpool para salvar seu universo, e ele procura um Wolverine que o ajude. Eles vão parar no Vazio, onde encontram Cassandra Nova e heróis dos antigos filmes da Fox."
      }
    },
  },
  {
    id: "bnw", title: "Captain America: Brave New World", year: 2025, type: "film", runtime: 118, order: 15,
    poster: "bnw.webp",
    names: {"pt":"Capitão América: Admirável Mundo Novo"},
    text: {
      "it": {
            "recap": "Sam Wilson è il nuovo Captain America. Il presidente Thaddeus Ross scatena una crisi internazionale e, trasformato in Hulk Rosso, affronta Sam."
      },
      "en": {
            "recap": "Sam Wilson is the new Captain America. President Thaddeus Ross triggers an international crisis and, turned into Red Hulk, fights Sam."
      },
      "es": {
            "recap": "Sam Wilson es el nuevo Capitán América. El presidente Thaddeus Ross provoca una crisis internacional y, convertido en Hulk Rojo, se enfrenta a Sam."
      },
      "fr": {
            "recap": "Sam Wilson est le nouveau Captain America. Le président Thaddeus Ross déclenche une crise internationale et, transformé en Red Hulk, affronte Sam."
      },
      "de": {
            "recap": "Sam Wilson ist der neue Captain America. Präsident Thaddeus Ross löst eine internationale Krise aus und kämpft, in Red Hulk verwandelt, gegen Sam."
      },
      "pt": {
            "recap": "Sam Wilson é o novo Capitão América. O presidente Thaddeus Ross provoca uma crise internacional e, transformado no Hulk Vermelho, enfrenta Sam."
      }
    },
  },
  {
    id: "thunderbolts", title: "Thunderbolts*", year: 2025, type: "film", runtime: 127, order: 16,
    poster: "thunderbolts.webp",
    text: {
      "it": {
            "recap": "Yelena, Bucky, Red Guardian e altri antieroi, usati dalla funzionaria Valentina, devono collaborare contro Bob, un uomo dai poteri enormi. Alla fine restano uniti e diventano i Nuovi Vendicatori."
      },
      "en": {
            "recap": "Yelena, Bucky, Red Guardian and other antiheroes, used by the official Valentina, must work together against Bob, a man with enormous powers. In the end they stay together and become the New Avengers."
      },
      "es": {
            "recap": "Yelena, Bucky, Red Guardian y otros antihéroes, manipulados por la funcionaria Valentina, deben colaborar contra Bob, un hombre de poderes enormes. Al final siguen juntos y se convierten en los Nuevos Vengadores."
      },
      "fr": {
            "recap": "Yelena, Bucky, Red Guardian et d'autres antihéros, manipulés par la responsable Valentina, doivent collaborer contre Bob, un homme aux pouvoirs énormes. À la fin, ils restent unis et deviennent les Nouveaux Avengers."
      },
      "de": {
            "recap": "Yelena, Bucky, Red Guardian und andere Antihelden, von der Funktionärin Valentina benutzt, müssen gegen Bob zusammenarbeiten, einen Mann mit gewaltigen Kräften. Am Ende bleiben sie zusammen und werden die New Avengers."
      },
      "pt": {
            "recap": "Yelena, Bucky, Guardião Vermelho e outros anti-heróis, usados pela funcionária Valentina, precisam se unir contra Bob, um homem de poderes enormes. No fim, continuam juntos e viram os Novos Vingadores."
      }
    },
  },
  {
    id: "ff", title: "The Fantastic Four: First Steps", year: 2025, type: "film", runtime: 114, order: 17,
    poster: "ff.webp",
    names: {"it":"I Fantastici Quattro: Gli inizi","es":"Los Cuatro Fantásticos: Primeros pasos","fr":"Les Quatre Fantastiques : Premiers pas","pt":"Quarteto Fantástico: Primeiros Passos"},
    text: {
      "it": {
            "recap": "Reed, Sue, Johnny e Ben sono una famiglia di eroi in un mondo retro-futuristico anni Sessanta. Galactus, annunciato dal Silver Surfer, punta alla Terra. Dopo i titoli compare Victor von Doom, cioè Doctor Doom."
      },
      "en": {
            "recap": "Reed, Sue, Johnny and Ben are a family of heroes in a retro-futuristic 1960s world. Galactus, announced by the Silver Surfer, targets Earth. After the credits Victor von Doom appears: Doctor Doom."
      },
      "es": {
            "recap": "Reed, Sue, Johnny y Ben son una familia de héroes en un mundo retrofuturista de los años sesenta. Galactus, anunciado por Silver Surfer, va a por la Tierra. Tras los créditos aparece Victor von Doom: Doctor Doom."
      },
      "fr": {
            "recap": "Reed, Sue, Johnny et Ben forment une famille de héros dans un monde rétro-futuriste des années soixante. Galactus, annoncé par Silver Surfer, vise la Terre. Après le générique apparaît Victor von Doom : Docteur Fatalis."
      },
      "de": {
            "recap": "Reed, Sue, Johnny und Ben sind eine Heldenfamilie in einer retro-futuristischen Welt der Sechziger. Galactus, angekündigt vom Silver Surfer, nimmt die Erde ins Visier. Im Abspann erscheint Victor von Doom: Doctor Doom."
      },
      "pt": {
            "recap": "Reed, Sue, Johnny e Ben são uma família de heróis num mundo retrofuturista dos anos 1960. Galactus, anunciado pelo Surfista Prateado, mira a Terra. Depois dos créditos aparece Victor von Doom: Doutor Destino."
      }
    },
  },
  {
    id: "bnd", title: "Spider-Man: Brand New Day", year: 2026, type: "film", runtime: 145, order: 18,
    poster: "bnd.webp",
    names: {"pt":"Homem-Aranha: Um Novo Dia"},
    text: {
      "it": {
            "recap": " Quattro anni dopo No Way Home nessuno ricorda Peter Parker, e lui protegge New York in segreto. Deve ricominciare da zero, da solo."
      },
      "en": {
            "recap": "Four years after No Way Home nobody remembers Peter Parker, and he protects New York in secret. He has to start over, alone."
      },
      "es": {
            "recap": "Cuatro años después de No Way Home nadie recuerda a Peter Parker, y él protege Nueva York en secreto. Tiene que empezar de cero, solo."
      },
      "fr": {
            "recap": "Quatre ans après No Way Home, plus personne ne se souvient de Peter Parker, et il protège New York en secret. Il doit tout recommencer, seul."
      },
      "de": {
            "recap": "Vier Jahre nach No Way Home erinnert sich niemand mehr an Peter Parker, und er beschützt New York im Geheimen. Er muss ganz von vorn anfangen, allein."
      },
      "pt": {
            "recap": "Quatro anos depois de Sem Volta para Casa, ninguém se lembra de Peter Parker, e ele protege Nova York em segredo. Ele precisa recomeçar do zero, sozinho."
      }
    },
  },
  {
    // VisionQuest (miniserie Disney+, 2026, 8 episodi): durata = somma degli 8 episodi su TMDB (56+48+54+51+48+57+65+72 = 451 min).
    // Posizione: ultima, come nella lista ufficiale Disney+ "Countdown to Avengers: Doomsday" (VisionQuest dopo The Fantastic Four: First Steps).
    id: "visionquest", title: "VisionQuest", year: 2026, type: "serie", runtime: 451, order: 19,
    poster: "visionquest.webp",
    names: {},
    text: {
      "it": {
            "recap": "Vision, ricostruito e nascosto, cerca un nuovo senso e si confronta con le IA nella sua programmazione, tra cui Ultron. Una taglia sulla sua testa lo costringe a fuggire con Thomas, un ragazzo misterioso."
      },
      "en": {
            "recap": "Vision, rebuilt and in hiding, searches for new meaning and consults the AI personas in his programming, including Ultron. A bounty on his head forces him on the run with Thomas, a mysterious boy."
      },
      "es": {
            "recap": "Vision, reconstruido y escondido, busca un nuevo sentido y consulta a las IA de su programación, entre ellas Ultron. Una recompensa por su cabeza lo obliga a huir con Thomas, un chico misterioso."
      },
      "fr": {
            "recap": "Vision, reconstruit et caché, cherche un nouveau sens et consulte les IA de sa programmation, dont Ultron. Une prime sur sa tête le force à fuir avec Thomas, un garçon mystérieux."
      },
      "de": {
            "recap": "Vision, neu gebaut und untergetaucht, sucht nach einem neuen Sinn und befragt die KI-Personas in seiner Programmierung, darunter Ultron. Ein Kopfgeld auf ihn zwingt ihn, mit Thomas zu fliehen, einem geheimnisvollen Jungen."
      },
      "pt": {
            "recap": "Vision, reconstruído e escondido, busca um novo sentido e consulta as IAs de sua programação, incluindo Ultron. Uma recompensa por sua cabeça o obriga a fugir com Thomas, um garoto misterioso."
      }
    },
  },
];

/** Titolo da mostrare nella lingua indicata (ripiego: inglese). */
export function titleName(title, lang) {
  return (title.names && title.names[lang]) || title.title;
}
