import type { VerzuimInput, VerzuimResultaat, SectorData } from './types';

export const SECTOREN: SectorData[] = [
  { naam: 'Bouw & Installatie', gemiddeldVerzuim: 6.2 },
  { naam: 'Detailhandel', gemiddeldVerzuim: 4.8 },
  { naam: 'Gezondheidszorg', gemiddeldVerzuim: 6.5 },
  { naam: 'Horeca', gemiddeldVerzuim: 5.1 },
  { naam: 'ICT & Technologie', gemiddeldVerzuim: 3.2 },
  { naam: 'Industrie & Productie', gemiddeldVerzuim: 5.8 },
  { naam: 'Logistiek & Transport', gemiddeldVerzuim: 6.0 },
  { naam: 'Onderwijs', gemiddeldVerzuim: 5.6 },
  { naam: 'Overige dienstverlening', gemiddeldVerzuim: 4.5 },
  { naam: 'Zakelijke dienstverlening', gemiddeldVerzuim: 3.8 },
];

const MKB_GEMIDDELD_VERZUIM = 4.9;

// Werkgeverslasten bovenop bruto salaris (ca. 25%)
const WERKGEVERSLASTEN_FACTOR = 1.25;

// Bij loondoorbetaling wordt ~70% van het loon doorbetaald bij ziekte (wettelijk minimum)
// Maar in praktijk betalen de meeste werkgevers 100% in eerste jaar
const LOONKOSTEN_TIJDENS_ZIEKTE = 1.0;

// Indirecte kosten zijn gemiddeld 1.5x de directe kosten (vervangingskosten, productiviteitsverlies, etc.)
const INDIRECTE_KOSTEN_FACTOR = 1.5;

function bepaalRisicoNiveau(
  verzuimpercentage: number,
  sectorGemiddelde: number
): 'laag' | 'gemiddeld' | 'hoog' | 'kritiek' {
  if (verzuimpercentage < sectorGemiddelde * 0.8) return 'laag';
  if (verzuimpercentage < sectorGemiddelde * 1.1) return 'gemiddeld';
  if (verzuimpercentage < sectorGemiddelde * 1.5) return 'hoog';
  return 'kritiek';
}

function bepaalAanbevelingen(
  verzuimpercentage: number,
  sectorGemiddelde: number,
  aantalMedewerkers: number
): string[] {
  const aanbevelingen: string[] = [];
  const verschil = verzuimpercentage - sectorGemiddelde;

  if (verzuimpercentage > 7) {
    aanbevelingen.push('Schakel een bedrijfsarts in voor een verzuimanalyse en actieplan.');
  }
  if (verzuimpercentage > sectorGemiddelde) {
    aanbevelingen.push('Voer verzuimgesprekken in: snel contact na ziekmelding verkort de duur aantoonbaar.');
  }
  if (verschil > 1.5) {
    aanbevelingen.push('Onderzoek werkdruk en werkplezier via een MTO (medewerkerstevredenheidsonderzoek).');
  }
  if (aantalMedewerkers >= 10) {
    aanbevelingen.push("Investeer in preventief gezondheidsbeleid, zoals vitaliteitsprogramma's of ergonomische werkplekken.");
  }
  if (verzuimpercentage > 4) {
    aanbevelingen.push("Overweeg een verzuimverzekering (WGA-verzekering) om financiele risico's te beperken.");
  }
  if (verzuimpercentage <= sectorGemiddelde) {
    aanbevelingen.push('Uw verzuim is onder het sectorgemiddelde. Behoud dit niveau met een actief preventiebeleid.');
  }
  aanbevelingen.push('Registreer meldingsfrequentie naast verzuimpercentage voor een completer beeld.');

  return aanbevelingen.slice(0, 4);
}

export function berekenVerzuim(input: VerzuimInput): VerzuimResultaat {
  const {
    aantalMedewerkers,
    gemiddeldBrutoMaandsalaris,
    verzuimdagen,
    werkdagenPerJaar,
    sector,
  } = input;

  const sectorData = SECTOREN.find((s) => s.naam === sector);
  const sectorGemiddelde = sectorData?.gemiddeldVerzuim ?? MKB_GEMIDDELD_VERZUIM;

  const totaalBeschikbareDagen = aantalMedewerkers * werkdagenPerJaar;
  const verzuimpercentage =
    totaalBeschikbareDagen > 0 ? (verzuimdagen / totaalBeschikbareDagen) * 100 : 0;

  const brutoJaarsalaris = gemiddeldBrutoMaandsalaris * 12;

  const directeKosten =
    (verzuimdagen / werkdagenPerJaar) *
    brutoJaarsalaris *
    WERKGEVERSLASTEN_FACTOR *
    LOONKOSTEN_TIJDENS_ZIEKTE;

  const indirecteKosten = directeKosten * INDIRECTE_KOSTEN_FACTOR;
  const totaleKosten = directeKosten + indirecteKosten;
  const kostenPerMedewerker = aantalMedewerkers > 0 ? totaleKosten / aantalMedewerkers : 0;

  // Besparingspotentieel: als verzuim terug zou gaan naar sectorgemiddelde
  const doelVerzuimpercentage = Math.min(verzuimpercentage, sectorGemiddelde);
  const doelVerzuimdagen = (doelVerzuimpercentage / 100) * totaalBeschikbareDagen;
  const besparingDagen = Math.max(0, verzuimdagen - doelVerzuimdagen);
  const besparingspotentieel =
    (besparingDagen / werkdagenPerJaar) *
    brutoJaarsalaris *
    WERKGEVERSLASTEN_FACTOR *
    (1 + INDIRECTE_KOSTEN_FACTOR);

  const risicoNiveau = bepaalRisicoNiveau(verzuimpercentage, sectorGemiddelde);
  const aanbevelingen = bepaalAanbevelingen(
    verzuimpercentage,
    sectorGemiddelde,
    aantalMedewerkers
  );

  return {
    verzuimpercentage,
    sectorGemiddelde,
    directeKosten,
    indirecteKosten,
    totaleKosten,
    kostenPerMedewerker,
    besparingspotentieel,
    risicoNiveau,
    aanbevelingen,
    werkdagenVerloren: verzuimdagen,
  };
}

export function formatEuro(bedrag: number): string {
  return new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(bedrag);
}

export function formatGetal(getal: number, decimalen = 1): string {
  return new Intl.NumberFormat('nl-NL', {
    minimumFractionDigits: decimalen,
    maximumFractionDigits: decimalen,
  }).format(getal);
}
