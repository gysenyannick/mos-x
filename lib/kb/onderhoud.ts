import { BRON, type Artikel } from "@/lib/kennisbank-types";

export const ONDERHOUD: Artikel[] = [
  {
    slug: "versleten-dakpannen-herkennen",
    categorie: "onderhoud",
    titel: "Hoe herken je versleten dakpannen?",
    seoTitel: "Hoe herken je versleten dakpannen?",
    omschrijving: "Aan deze signalen zie je dat je pannen hun bescherming verloren hebben.",
    intro: [
      "Een dak gaat niet van de ene dag op de andere kapot. Pannen verslijten langzaam, en de eerste signalen zie je vaak al jaren voor er iets lekt. Wie ze op tijd herkent, kan nog kiezen voor een eenvoudige en betaalbare oplossing.",
    ],
    kortAntwoord: "Versleten dakpannen zijn dof en vlekkerig, blijven na regen lang donker en nat, en voelen ruw of zanderig aan. Er groeit snel mos op, ook kort na een reiniging. Brokkelt het oppervlak af of zie je barsten, dan is de pan ver aangetast.",
    beeld: "/images/waarom-1-mos.webp",
    beeldAlt: "Verweerde dakpannen met mos",
    secties: [
      {
        kop: "De signalen",
        tekst: [],
        lijst: [
          "De kleur is dof, verbleekt of vlekkerig geworden.",
          "Na een regenbui blijven de pannen lang donker: ze nemen water op.",
          "Er groeit veel mos en algen, ook kort na een reiniging.",
          "Het oppervlak voelt ruw of zanderig aan.",
          "Bij betonpannen: zand of korreltjes in je dakgoot.",
          "Pannen schilferen af of vertonen barsten.",
          "Vochtplekken op zolder of tegen het onderdak.",
        ],
      },
      {
        kop: "Waarom pannen verslijten",
        tekst: [
          "Betonpannen hebben een beschermlaag uit de fabriek die na zo'n 15 à 20 jaar begint te slijten door zon, regen en vorst. Daarna wordt het beton poreus en neemt het water op. Keramische pannen verslijten trager, maar ook daar kan vorst schade geven als de pan lang nat blijft.",
          "Vorst is de grote boosdoener. Water in de poriën zet uit als het bevriest, en in ons klimaat gebeurt dat elke winter opnieuw. Bouwexperts zien vries-dooicycli op natte materialen als een belangrijke oorzaak van afschilferen.",
        ],
      },
      {
        kop: "Hoe ver is het?",
        tekst: [],
        lijst: [
          "Dof, maar water parelt nog af: je pannen zijn gezond. Een reiniging met antimosbehandeling of een hydrofuge ([MOS-PLUS](/diensten/hydrofuge)) houdt ze zo.",
          "Dof en ze nemen water op, maar zijn nog stevig: de beschermlaag is weg. Een dakcoating ([MOS-MAX](/diensten/dakcoating)) sluit ze opnieuw af.",
          "Ze brokkelen af of veel pannen zijn gebarsten: daar valt weinig meer te redden. Dan is vervanging de eerlijke oplossing.",
        ],
      },
      {
        kop: "Kijk veilig",
        tekst: [
          "Kruip niet zelf op het dak. Met een verrekijker vanaf de straat of vanuit een dakraam zie je al veel. Kijk ook in je dakgoot en op je zolder na een flinke regenbui.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Twijfel je? Vraag een gratis dakinspectie aan. We bekijken je pannen, nokken en goten, en zeggen je eerlijk wat je dak nodig heeft. Hoe vroeger je het weet, hoe meer keuze je nog hebt.",
        ],
      },
    ],
    faq: [
      { q: "Hoe oud is een versleten dak meestal?", a: "Dat verschilt sterk. Bij betonpannen begint de beschermlaag vaak na 15 à 20 jaar te slijten. De pannen zelf kunnen dan nog lang mee als ze opnieuw beschermd worden." },
      { q: "Kan ik versleten pannen nog redden?", a: "Zolang ze stevig zijn, ja. Een coating sluit ze opnieuw af. Brokkelen ze af of zijn veel pannen gebarsten, dan is vervanging beter." },
    ],
    verwant: ["dakcoating-of-nieuwe-dakpannen", "wanneer-heeft-impregneren-geen-zin", "betonpannen-of-keramische-dakpannen"],
    bronnen: [BRON.bobexBeton, BRON.buildwiseVorst],
  },
  {
    slug: "betonpannen-of-keramische-dakpannen",
    categorie: "onderhoud",
    titel: "Betonpannen of keramische dakpannen?",
    seoTitel: "Betonpannen of keramische dakpannen: het verschil",
    omschrijving: "Hoe je ze herkent, hoe ze verouderen en welk onderhoud elk type nodig heeft.",
    intro: [
      "Op de meeste Vlaamse daken liggen betonpannen of keramische pannen. Van op de straat zie je het verschil niet altijd. Toch is het belangrijk om te weten wat er op je dak ligt, want ze verouderen anders en vragen een ander onderhoud.",
    ],
    kortAntwoord: "Betonpannen zijn gemaakt van cement en zand, met een beschermend oppervlak dat na de jaren wegslijt. Keramische pannen zijn van gebakken klei, een duurzaam materiaal dat veel langer gaaf blijft. Betonpannen worden daardoor sneller poreus en hebben na een reiniging altijd een behandeling nodig. Keramische pannen kunnen goed tegen een reiniging.",
    beeld: "/images/Keramische pannen.jpg",
    beeldAlt: "Dak met keramische dakpannen",
    secties: [
      {
        kop: "Hoe herken je ze?",
        tekst: [],
        lijst: [
          "Betonpannen: meestal dikker en zwaarder, met een ruwe, zanderige onderkant.",
          "Keramische pannen: meestal dunner, met een gladdere onderkant in gebakken klei. Ze kunnen geglazuurd zijn (glanzend) of ongeglazuurd (mat).",
        ],
        naLijst: ["Twijfel je, kijk dan naar een losse pan in je garage of tuinhuis, of naar de onderkant vanaf je zolder. Of stuur ons een foto."],
      },
      {
        kop: "Hoe ze verouderen",
        tekst: [
          "Bij betonpannen begint de beschermlaag uit de fabriek na zo'n 15 à 20 jaar te slijten door zon, regen en vorst. Het beton eronder is ruw en neemt water op, en dat is precies wat mos nodig heeft. Daarom zie je op oudere betonpannen vaak dikke moskussens en een doffe, vlekkerige kleur.",
          "Keramische pannen zijn een duurzaam, natuurlijk materiaal en zijn kleurvaster. Ook daar groeit mos, vooral in de naden en op de noordkant, maar het oppervlak blijft veel langer gaaf.",
        ],
      },
      {
        kop: "Levensduur en prijs",
        tekst: [
          "Bronnen uit de bouwsector rekenen voor betonpannen op ongeveer 30 tot 50 jaar, en voor keramische pannen op 50 jaar of meer. Betonpannen zijn wel goedkoper, en daarom erg verspreid in Vlaanderen.",
        ],
      },
      {
        kop: "Welk onderhoud past bij betonpannen?",
        tekst: [
          "Betonpannen reinigen we nooit zonder het dak achteraf te behandelen, want een reiniging opent de poriën verder. Is de beschermlaag nog intact, dan houdt een hydrofuge ([MOS-PLUS](/diensten/hydrofuge)) ze droog. Is ze versleten, dan geeft een dakcoating ([MOS-MAX](/diensten/dakcoating)) ze hun beschermlaag en kleur terug.",
        ],
      },
      {
        kop: "Welk onderhoud past bij keramische pannen?",
        tekst: [
          "Op keramische pannen volstaat een reiniging met antimosbehandeling vaak. Ongeglazuurde keramische pannen nemen een hydrofuge goed op. Geglazuurde pannen nemen niets op, daar blijft het bij een antimosbehandeling.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Weet je niet zeker welke pannen er op je dak liggen? Stuur gerust een foto via [WhatsApp](https://wa.me/32468352869), of laat het bekijken tijdens een gratis plaatsbezoek. Dan weet je meteen welke behandeling bij jouw dak past.",
        ],
      },
    ],
    faq: [
      { q: "Kan je keramische pannen coaten?", a: "Op keramische pannen is een coating meestal niet nodig. Een reiniging met antimosbehandeling volstaat vaak, eventueel met een hydrofuge op ongeglazuurde pannen." },
      { q: "Zijn betonpannen slechter dan keramische?", a: "Niet slechter, wel anders. Ze zijn goedkoper, maar hun beschermlaag slijt sneller. Met het juiste onderhoud gaan ook betonpannen lang mee." },
    ],
    verwant: ["welke-dakpannen-kun-je-coaten", "versleten-dakpannen-herkennen", "beschadigt-hogedrukreiniger-dakpannen"],
    bronnen: [BRON.bobexBeton, BRON.homedealLevensduur],
  },
  {
    slug: "asbestleien-herkennen",
    categorie: "onderhoud",
    titel: "Hoe herken je mogelijke asbestleien?",
    seoTitel: "Asbestleien herkennen: waar moet je op letten?",
    omschrijving: "Waar je op let bij kunstleien en golfplaten, en waarom een asbestdak niet gereinigd mag worden.",
    intro: [
      "Voor we een dak ontmossen of coaten, willen we zeker weten dat er geen asbest in zit. Dat is niet uit voorzichtigheid alleen: een asbestdak reinigen is verboden. Hier lees je waar je zelf op kunt letten, en wat er de komende jaren verandert voor eigenaars.",
    ],
    kortAntwoord: "Het bouwjaar is de belangrijkste aanwijzing. Asbestcement werd in België in 1998 verboden, dus kunstleien en golfplaten van vóór 1998 kunnen asbest bevatten. Zekerheid krijg je pas met een staalname door een erkend labo. In Vlaanderen is elke vorm van reinigen en ontmossen van een asbestcementdak verboden.",
    beeld: "/images/Kunstleien.jfif",
    beeldAlt: "Oudere kunstleien op een dak",
    secties: [
      {
        kop: "Waar zit asbest vaak in?",
        tekst: ["Asbestcement werd in België in 1998 verboden. Sinds 2002 is asbest volledig verboden. Op daken vind je het vooral in:"],
        lijst: [
          "kunstleien van vezelcement die vóór 1998 werden gelegd. Hoe ouder, hoe groter de kans;",
          "golfplaten op garages, schuren en bijgebouwen;",
          "sommige onderdelen uit die periode, zoals dakgoten, afvoeren en nokstukken.",
        ],
      },
      {
        kop: "Hoe herken je het?",
        tekst: [
          "Weet je wanneer je dak gelegd is? Dat is de beste aanwijzing. Soms staat er een code of merkteken op de achterkant van de lei. Op asbestvrij vezelcement staat vaak de vermelding NT.",
          "Een vermoeden is geen zekerheid: die krijg je enkel met een staalname door een erkend labo. Raak verdachte materialen niet aan en breek er zeker geen stukken af.",
        ],
      },
      {
        kop: "Waarom een asbestdak niet gereinigd mag worden",
        tekst: [
          "Ontmossen of reinigen beschadigt het oppervlak van asbestcement, en dan verspreiden er asbestvezels rond je woning. Volgens OVAM is elke vorm van reinigen en ontmossen van asbestcementen leien en golfplaten daarom verboden. Een hogedrukreiniger op asbesthoudend materiaal is ook federaal verboden. Zelf afspuiten is dus geen optie.",
        ],
      },
      {
        kop: "Verkoop je je woning?",
        tekst: [
          "Dan heb je er sowieso een antwoord op nodig. Sinds 23 november 2022 is in Vlaanderen een asbestattest verplicht bij de verkoop van een woning die vóór 2001 gebouwd is. Tegen 2032 moet elke woning van vóór 2001 zo'n attest hebben, ook zonder verkoop.",
        ],
      },
      {
        kop: "Wat staat er nog te gebeuren?",
        tekst: [
          "Vlaanderen wil tegen 2040 asbestveilig zijn. Asbestcementen daken en gevels krijgen voorrang: die wil de Vlaamse overheid tegen 2034 weg. Voor openbare gebouwen is dat al verplicht. Bekijk bij je gemeente of er een ophaal- of begeleidingsproject loopt.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Twijfel je? Download onze gratis [asbestchecklist](/downloads/MOS-X-asbestchecklist.pdf), of laat het ons nakijken voor we aan de slag gaan. Bij oudere kunstleien controleren we het altijd eerst. Blijkt je dak asbest te bevatten, dan zeggen we het je eerlijk, en behandelen we het niet.",
        ],
      },
    ],
    faq: [
      { q: "Is een asbestdak gevaarlijk als ik er niets aan doe?", a: "Hechtgebonden asbestcement in goede staat geeft weinig vezels af. Het risico stijgt als het materiaal verweert of beschadigd raakt, bijvoorbeeld door reinigen, breken of boren." },
      { q: "Mag ik zonnepanelen op een asbestdak leggen?", a: "Dat is in principe verboden, behalve onder strikte voorwaarden. Vraag advies voor je iets plant." },
      { q: "Ontmost MOS-X asbestdaken?", a: "Nee. Asbesthoudende daken reinigen, ontmossen of coaten we nooit." },
    ],
    verwant: ["welke-dakpannen-kun-je-coaten", "versleten-dakpannen-herkennen", "betonpannen-of-keramische-dakpannen"],
    bronnen: [BRON.ovamAsbest, BRON.vlAsbest, BRON.vlAttest, BRON.fodAsbest, BRON.taAsbest],
  },
  {
    slug: "waarom-groeit-er-mos-op-mijn-dak",
    categorie: "onderhoud",
    titel: "Waarom groeit er mos op mijn dak?",
    seoTitel: "Waarom groeit er mos op je dak?",
    omschrijving: "Wat mos precies is, waarom het op daken groeit en waar je het eerst ziet.",
    intro: [
      "Je buren hebben een proper dak, en het jouwe is groen. Of je dak is twee jaar geleden gereinigd, en het mos is er alweer. Waarom groeit mos op het ene dak zoveel sneller dan op het andere? Het antwoord zit in vocht, schaduw en de staat van je pannen.",
    ],
    kortAntwoord: "Mos groeit waar het vochtig en schaduwrijk is. Een dak biedt precies dat: regen en dauw blijven liggen in de naden, de noordkant en daken onder bomen drogen traag op, en oudere pannen worden poreus. Mossporen waaien elk jaar aan en hechten zich vast op die vochtige plekjes.",
    beeld: "/images/Voor dakreiniging slider.png",
    beeldAlt: "Dakpannen met groene aanslag en mos",
    secties: [
      {
        kop: "Wat is mos eigenlijk?",
        tekst: [
          "Mos is een eenvoudige plant zonder echte wortels. Het hecht zich vast met fijne draadjes en haalt water en voeding rechtstreeks uit de lucht en de regen. Daardoor kan het groeien op plaatsen waar andere planten geen kans hebben, zoals op dakpannen en leien. Het verspreidt zich via sporen die met de wind meekomen.",
        ],
      },
      {
        kop: "Wat een dak aantrekkelijk maakt voor mos",
        tekst: [],
        lijst: [
          "Vocht: regen en dauw blijven liggen in de groeven en naden van de pannen.",
          "Schaduw: op de noordkant en onder bomen droogt het dak trager op.",
          "Een ruw oppervlak: oudere pannen worden poreus, waardoor sporen zich makkelijk vasthechten.",
          "Voeding: stof, bladeren en vuil in de naden vormen een dun laagje grond.",
        ],
      },
      {
        kop: "Mos, algen of korstmos?",
        tekst: [
          "Niet alles wat groen of zwart is op je dak, is mos. Algen zie je als een dunne groene laag, of als zwarte strepen die naar beneden lopen. Die zwarte strepen worden vaak veroorzaakt door de blauwgroene alg Gloeocapsa magma, die zich met het regenwater over het dak verspreidt.",
          "Korstmos herken je aan ronde, platte vlekjes in grijs, geel of oranje die stevig vastzitten. Alle drie houden ze vocht vast tegen je pannen, en vaak komen algen eerst: ze maken het oppervlak ruwer, waarna mos zich makkelijker vastzet.",
        ],
      },
      {
        kop: "Waarom het na een reiniging terugkomt",
        tekst: [
          "Een reiniging haalt het mos weg, maar niet de sporen in de poriën. Zonder antimosbehandeling begint alles opnieuw. En is de pan zelf poreus, dan blijft ze water opnemen, en blijft ze dus een ideale plek voor nieuw mos. Daarom is een behandeling na de reiniging zo belangrijk.",
        ],
      },
      {
        kop: "Is het een teken van slecht onderhoud?",
        tekst: [
          "Nee. In ons klimaat, met veel regen en winters rond het vriespunt, krijgt bijna elk dak vroeg of laat mos. Het is wel een teken dat je dak aan een reiniging toe is.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Laat het mos niet jarenlang doorgroeien. Een reiniging met antimosbehandeling haalt het weg en remt nieuwe groei af. Een hydrofuge of coating zorgt daarna dat je pannen droog blijven, waardoor mos veel minder kans krijgt. Snoei ook overhangende takken: meer zon en wind is de goedkoopste bescherming.",
        ],
      },
    ],
    faq: [
      { q: "Waarom heeft mijn buur geen mos en ik wel?", a: "Vaak door ligging en schaduw: een dak op het noorden of onder bomen droogt trager op. Ook het type en de leeftijd van de pannen speelt mee, en of het dak na een reiniging behandeld werd." },
      { q: "Zijn zwarte strepen op mijn dak schadelijk?", a: "Zwarte strepen zijn meestal algen. Ze zijn vooral een kwestie van uitzicht, maar ze houden wel vocht vast. Een reiniging met antimosbehandeling pakt ze mee aan." },
    ],
    verwant: ["is-mos-schadelijk-voor-je-dak", "dak-langer-proper-houden", "wat-is-een-antimosbehandeling"],
    bronnen: [BRON.gloeocapsa],
  },
  {
    slug: "dak-langer-proper-houden",
    categorie: "onderhoud",
    titel: "Hoe hou je jouw dak langer proper?",
    seoTitel: "Hoe hou je je dak langer proper en mosvrij?",
    omschrijving: "Met deze aanpak blijft je dak na een reiniging veel langer verzorgd.",
    intro: [
      "Een dak laten reinigen is één ding. Het daarna proper houden is minstens zo belangrijk, en meestal veel goedkoper. Met een paar slimme keuzes blijft je dak jaren langer verzorgd, en hoeft een volledige reiniging veel minder vaak.",
    ],
    kortAntwoord: "Laat je dak na de reiniging altijd behandelen tegen mos, en zorg dat je pannen droog blijven met een hydrofuge of coating als je dak dat nodig heeft. Snoei overhangende takken, hou je dakgoten vrij en laat je dak om de 2 à 3 jaar nakijken.",
    beeld: "/images/Weer een dak ontmost.jpg",
    beeldAlt: "Een proper dak na een reiniging door MOS-X",
    secties: [
      {
        kop: "1. Een antimosbehandeling na de reiniging",
        tekst: [
          "Na een reiniging is je dak proper, maar ook kwetsbaar: de sporen blijven zitten. Een antimosbehandeling remt nieuwe groei af. Bij onze dakreiniging zit ze altijd inbegrepen.",
        ],
      },
      {
        kop: "2. Je pannen droog houden",
        tekst: [
          "Mos groeit op vochtige pannen. Een hydrofuge ([MOS-PLUS](/diensten/hydrofuge)) maakt nieuwere pannen waterafstotend. Op oudere pannen waarvan de beschermlaag weg is, sluit een coating ([MOS-MAX](/diensten/dakcoating)) het oppervlak opnieuw af. Een droge pan is de beste bescherming tegen mos.",
        ],
      },
      {
        kop: "3. Preventief onderhoud",
        tekst: [
          "Door je dak tijdig opnieuw te behandelen, voorkom je dat er weer een dikke laag mos groeit. Met het [MOS-CARE-onderhoudsplan](/diensten/onderhoudsplan) doen we dat voor je, samen met een controle van je dak, je dakgoten en je afvoer, en een rapport.",
        ],
      },
      {
        kop: "4. Wat je zelf kunt doen",
        tekst: [],
        lijst: [
          "Snoei takken die over het dak hangen, zodat er meer zon en wind bij komt.",
          "Hou je dakgoten vrij van bladeren, zeker na de herfst.",
          "Kijk elk voorjaar even naar je dak: kleine plekjes zijn makkelijk te behandelen.",
          "Gebruik geen bleekwater of hogedrukreiniger: die maken je pannen net kwetsbaarder.",
        ],
      },
      {
        kop: "Wanneer volstaat dit niet meer?",
        tekst: [
          "Als je pannen zo poreus zijn dat ze na elke regenbui dagenlang nat blijven, of als het mos binnen een jaar na een reiniging terug is. Dan is de beschermlaag van de pan op, en helpt enkel een coating nog echt.",
        ],
      },
      {
        kop: "Wat adviseren wij?",
        tekst: [
          "Een proper dak proper houden is veel goedkoper dan het telkens opnieuw volledig te laten reinigen. Kies de behandeling die bij de leeftijd van je dak past, en laat het daarna opvolgen.",
        ],
      },
    ],
    faq: [
      { q: "Wat kost een onderhoudsplan voor je dak?", a: "Bij het [MOS-CARE-onderhoudsplan](/diensten/onderhoudsplan) kost een onderhoudsbeurt vanaf €250. De exacte prijs hangt af van de grootte van je dak. Je kent die prijs vooraf." },
      { q: "Helpt een koperdraad of zinkstrip tegen mos?", a: "Zulke strips kunnen lokaal wat helpen onder de strip, maar beschermen niet je hele dak. Een behandeling na de reiniging en droge pannen doen meer." },
    ],
    verwant: ["hoe-vaak-dak-ontmossen", "wat-is-een-antimosbehandeling", "wat-is-hydrofuge"],
  },
];
