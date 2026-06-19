import {
  LISTINGS_URL,
  SITE_ADDRESS,
  SITE_AREAS_SERVED,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_GEO,
  SITE_NAME,
  SITE_PHONE,
  SITE_SOCIAL,
  SITE_URL,
} from "@/lib/site";

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "LocalBusiness", "GeneralContractor"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
    image: `${SITE_URL}/logo.png`,
    logo: `${SITE_URL}/logo.png`,
    priceRange: "₺₺",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_ADDRESS.building,
      addressLocality: SITE_ADDRESS.city,
      addressRegion: SITE_ADDRESS.region,
      postalCode: SITE_ADDRESS.postalCode,
      addressCountry: SITE_ADDRESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_GEO.latitude,
      longitude: SITE_GEO.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    areaServed: SITE_AREAS_SERVED.map((name) => ({
      "@type": "City",
      name,
    })),
    makesOffer: [
      "Köy Evi Alım Satım",
      "Hobi Bahçesi Alım Satım",
      "Satılık & Kiralık Konut",
      "Arsa & Arazi",
      "Anahtar Teslim Villa İnşaatı",
      "Emlak Danışmanlığı",
      "Gayrimenkul Değerleme",
    ],
    sameAs: [LISTINGS_URL, SITE_SOCIAL.instagram],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
