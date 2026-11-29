import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Gevelreiniging bieden we niet aan; oude links uit Google komen bij de diensten uit.
      { source: "/diensten/gevelreiniging", destination: "/diensten", permanent: true },
      // MOS-X Dakzorg heet nu Onderhoudsplan.
      { source: "/diensten/mos-x-dakzorg", destination: "/diensten/onderhoudsplan", permanent: true },
      // Oost-Vlaanderen hoort niet meer bij het werkgebied.
      { source: "/regio/oost-vlaanderen/:pad*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
