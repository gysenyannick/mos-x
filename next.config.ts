import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Gevelreiniging bieden we niet aan; oude links uit Google komen bij de diensten uit.
      { source: "/diensten/gevelreiniging", destination: "/diensten", permanent: true },
      // MOS-X Dakzorg heet nu Onderhoudsplan.
      { source: "/diensten/mos-x-dakzorg", destination: "/diensten/onderhoudsplan", permanent: true },
      // Diensten kregen eigen namen en kortere adressen.
      { source: "/diensten/dakontmossing", destination: "/dakreiniging", permanent: true },
      { source: "/diensten/dakcoating", destination: "/mos-max-dakcoating", permanent: true },
      { source: "/diensten/hydrofuge", destination: "/mos-select-hydrofuge", permanent: true },
      { source: "/diamant-behandeling", destination: "/mos-max-dakcoating", permanent: true },
      { source: "/kristal-behandeling", destination: "/mos-select-hydrofuge", permanent: true },
      { source: "/mos-pro-hydrofuge", destination: "/mos-select-hydrofuge", permanent: true },
      // Oost-Vlaanderen hoort niet meer bij het werkgebied.
      { source: "/regio/oost-vlaanderen/:pad*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
