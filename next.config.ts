import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // MOS-X Dakzorg heet nu Onderhoudsplan.
      { source: "/diensten/mos-x-dakzorg", destination: "/diensten/onderhoudsplan", permanent: true },
      // Diensten kregen eigen namen en kortere adressen.
      { source: "/diensten/dakontmossing", destination: "/dakreiniging", permanent: true },
      { source: "/diensten/dakcoating", destination: "/mos-max-dakcoating", permanent: true },
      { source: "/diensten/hydrofuge", destination: "/mos-select-hydrofuge", permanent: true },
      { source: "/diamant-behandeling", destination: "/mos-max-dakcoating", permanent: true },
      { source: "/kristal-behandeling", destination: "/mos-select-hydrofuge", permanent: true },
      { source: "/mos-pro-hydrofuge", destination: "/mos-select-hydrofuge", permanent: true },
      // Oude pagina's van de vorige website die nog in Google staan.
      { source: "/about", destination: "/over-ons", permanent: true },
      { source: "/klantenzone", destination: "/", permanent: false },
      { source: "/klant", destination: "/", permanent: false },
      { source: "/about-us", destination: "/over-ons", permanent: true },
      { source: "/over", destination: "/over-ons", permanent: true },
      { source: "/diensten/dakreiniging", destination: "/dakreiniging", permanent: true },
      { source: "/dakontmossing", destination: "/dakreiniging", permanent: true },
      { source: "/dakcoating", destination: "/mos-max-dakcoating", permanent: true },
      { source: "/hydrofuge", destination: "/mos-select-hydrofuge", permanent: true },
      { source: "/gevelreiniging", destination: "/", permanent: true },
      { source: "/diensten/gevelreiniging", destination: "/", permanent: true },
      { source: "/projecten", destination: "/realisaties", permanent: true },
      { source: "/offerte", destination: "/contact", permanent: true },
      // Oost-Vlaanderen hoort niet meer bij het werkgebied.
      { source: "/regio/oost-vlaanderen/:pad*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
