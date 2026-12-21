import type { Metadata } from "next";

// Geen gestructureerde data hier: deze layout omvat ook de dienstpagina's, die hun eigen kruimelpad hebben.
export const metadata: Metadata = {
  title: {
    default: "Diensten: dakontmossing, dakcoating en onderhoudsplan",
    template: "%s | MOS-X",
  },
  description:
    "Alles wat MOS-X voor je dak doet: dakontmossing, dakcoating met 10 jaar garantie op de hechting, MOS-SELECT™ hydrofuge en het MOS-CARE™ onderhoudsplan voor preventief onderhoud.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
