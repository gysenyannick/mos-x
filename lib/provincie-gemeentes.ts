/** Alle gemeentes per provincie in het werkgebied (uit de kaartdata). */
export const PROVINCIE_GEMEENTES: Record<"antwerpen" | "limburg" | "vlaams-brabant", string[]> = {
  "antwerpen": ["Aartselaar", "Antwerpen", "Arendonk", "Baarle-Hertog", "Balen", "Beerse", "Berlaar", "Boechout", "Bonheiden", "Boom", "Bornem", "Borsbeek", "Brasschaat", "Brecht", "Dessel", "Duffel", "Edegem", "Essen", "Geel", "Grobbendonk", "Heist-op-den-Berg", "Hemiksem", "Herentals", "Herenthout", "Herselt", "Hoogstraten", "Hove", "Hulshout", "Kalmthout", "Kapellen", "Kasterlee", "Kontich", "Laakdal", "Lier", "Lille", "Lint", "Malle", "Mechelen", "Meerhout", "Merksplas", "Mol", "Mortsel", "Niel", "Nijlen", "Olen", "Oud-Turnhout", "Putte", "Puurs-Sint-Amands", "Ranst", "Ravels", "Retie", "Rijkevorsel", "Rumst", "Schelle", "Schilde", "Schoten", "Sint-Katelijne-Waver", "Stabroek", "Turnhout", "Vorselaar", "Vosselaar", "Westerlo", "Wijnegem", "Willebroek", "Wommelgem", "Wuustwezel", "Zandhoven", "Zoersel", "Zwijndrecht"],
  "limburg": ["Alken", "As", "Beringen", "Bilzen", "Bocholt", "Borgloon", "Bree", "Diepenbeek", "Dilsen-Stokkem", "Genk", "Gingelom", "Halen", "Ham", "Hamont-Achel", "Hasselt", "Hechtel-Eksel", "Heers", "Herk-de-Stad", "Herstappe", "Heusden-Zolder", "Hoeselt", "Houthalen-Helchteren", "Kinrooi", "Kortessem", "Lanaken", "Leopoldsburg", "Lommel", "Lummen", "Maaseik", "Maasmechelen", "Nieuwerkerken", "Oudsbergen", "Peer", "Pelt", "Riemst", "Sint-Truiden", "Tessenderlo", "Tongeren", "Voeren", "Wellen", "Zonhoven", "Zutendaal"],
  "vlaams-brabant": ["Aarschot", "Affligem", "Asse", "Beersel", "Begijnendijk", "Bekkevoort", "Bertem", "Bever", "Bierbeek", "Boortmeerbeek", "Boutersem", "Diest", "Dilbeek", "Drogenbos", "Galmaarden", "Geetbets", "Glabbeek", "Gooik", "Grimbergen", "Haacht", "Halle", "Herent", "Herne", "Hoegaarden", "Hoeilaart", "Holsbeek", "Huldenberg", "Kampenhout", "Kapelle-op-den-Bos", "Keerbergen", "Kortenaken", "Kortenberg", "Kraainem", "Landen", "Lennik", "Leuven", "Liedekerke", "Linkebeek", "Linter", "Londerzeel", "Lubbeek", "Machelen", "Meise", "Merchtem", "Opwijk", "Oud-Heverlee", "Overijse", "Pepingen", "Roosdaal", "Rotselaar", "Scherpenheuvel-Zichem", "Sint-Genesius-Rode", "Sint-Pieters-Leeuw", "Steenokkerzeel", "Ternat", "Tervuren", "Tielt-Winge", "Tienen", "Tremelo", "Vilvoorde", "Wemmel", "Wezembeek-Oppem", "Zaventem", "Zemst", "Zoutleeuw"],
};

/** Telling voor het paneel naast de kaart. */
export const PROVINCIE_TELLING = [
  { naam: "Antwerpen", aantal: PROVINCIE_GEMEENTES.antwerpen.length },
  { naam: "Vlaams-Brabant", aantal: PROVINCIE_GEMEENTES["vlaams-brabant"].length },
  { naam: "Limburg", aantal: PROVINCIE_GEMEENTES.limburg.length },
];
export const TOTAAL_GEMEENTES = PROVINCIE_TELLING.reduce((a, t) => a + t.aantal, 0);
