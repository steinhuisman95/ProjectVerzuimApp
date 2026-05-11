export interface VerzuimInput {
  aantalMedewerkers: number;
  gemiddeldBrutoMaandsalaris: number;
  verzuimdagen: number;
  werkdagenPerJaar: number;
  sector: string;
}

export interface VerzuimResultaat {
  verzuimpercentage: number;
  sectorGemiddelde: number;
  directeKosten: number;
  indirecteKosten: number;
  totaleKosten: number;
  kostenPerMedewerker: number;
  besparingspotentieel: number;
  risicoNiveau: 'laag' | 'gemiddeld' | 'hoog' | 'kritiek';
  aanbevelingen: string[];
  werkdagenVerloren: number;
}

export interface SectorData {
  naam: string;
  gemiddeldVerzuim: number;
}
