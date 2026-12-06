import { permanentRedirect } from "next/navigation";

/** De dakkleur-tool staat nu rechtstreeks op de homepage. */
export default function DakkleurPagina() {
  permanentRedirect("/#dakkleur");
}
