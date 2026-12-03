import "@fontsource-variable/bricolage-grotesque/index.css";
import "../globals.css";
import { buildMetadata } from "../_site/meta";

export const metadata = buildMetadata("en");
export { viewport } from "../_site/meta";

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
