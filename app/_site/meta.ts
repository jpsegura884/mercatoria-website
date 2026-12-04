import type { Metadata, Viewport } from "next";
import { copy, type Lang } from "./content";

export function buildMetadata(lang: Lang): Metadata {
  const t = copy[lang].meta;
  const path = lang === "es" ? "/es" : "/";
  return {
    metadataBase: new URL("https://mercatoria.mx"),
    title: t.title,
    description: t.description,
    applicationName: "Mercatoria",
    alternates: {
      canonical: path,
      languages: { en: "/", es: "/es", "x-default": "/" },
    },
    openGraph: {
      title: t.title,
      description: t.description,
      url: `https://mercatoria.mx${path === "/" ? "" : path}`,
      siteName: "Mercatoria",
      type: "website",
      locale: lang === "es" ? "es_MX" : "en_US",
      images: [{ url: "/og.jpg", width: 1200, height: 628, alt: "Mercatoria" }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description },
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1a3f",
};
