import "@fontsource-variable/bricolage-grotesque/index.css";
import "../../globals.css";
import { buildMetadata } from "../../_site/meta";

export const metadata = buildMetadata("es");
export { viewport } from "../../_site/meta";

export default function SpanishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
