import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HashScroll } from "@/components/layout/HashScroll";
import { SkipLink } from "@/components/layout/SkipLink";
import { Hero } from "@/components/sections/Hero";
import { AboutGroups } from "@/components/sections/AboutGroups";
import { Nutrition } from "@/components/sections/Nutrition";
import { Activities } from "@/components/sections/Activities";
import { Gallery } from "@/components/sections/Gallery";
import { Documents } from "@/components/sections/Documents";
import { Contacts } from "@/components/sections/Contacts";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { getGalleryImages, getHeroImage, getHeroVideo } from "@/lib/media";
import { aboutPhotos, site } from "@/lib/site-data";

export default function HomePage() {
  // Фото и видео ищутся в public/ на этапе сборки — используются только реально существующие файлы.
  const heroImage = getHeroImage();
  const heroVideo = getHeroVideo();
  const gallery = getGalleryImages();
  const about = aboutPhotos
    .map((name) => gallery.find((img) => img.name === name))
    .filter((img): img is NonNullable<typeof img> => Boolean(img));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ChildCare",
    name: site.legalName,
    alternateName: site.name,
    telephone: site.phones.map((p) => p.display.replace(/\s/g, "")),
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Гете, 306",
      addressLocality: "Алматы",
      postalCode: site.postalCode,
      addressCountry: "KZ",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: site.hours.open,
      closes: site.hours.close,
    },
    sameAs: [site.instagram.url],
  };

  return (
    <>
      <SkipLink />
      <Header />
      <main id="main">
        <Hero image={heroImage} />
        <AboutGroups photos={about.length ? about : gallery.slice(0, 3)} />
        <Nutrition />
        <Activities />
        <Gallery images={gallery} video={heroVideo} />
        <Documents />
        <Contacts />
      </main>
      <Footer />
      <WhatsAppButton />
      <HashScroll />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
