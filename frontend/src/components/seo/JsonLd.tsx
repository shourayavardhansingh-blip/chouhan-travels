import React from "react";
import { Tour, Destination } from "@/types/content";

export function TravelAgencyJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Chouhan Travels",
    description:
      "Ultra-luxury private tour operator specializing in bespoke journeys across Delhi, Agra, and Rajasthan for American and European travelers.",
    url: "https://chouhantravels.com",
    telephone: "+1-800-555-0199",
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Diplomatic Enclave, Chanakyapuri",
      addressLocality: "New Delhi",
      postalCode: "110021",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Delhi" },
      { "@type": "City", name: "Agra" },
      { "@type": "State", name: "Rajasthan" },
    ],
    sameAs: [
      "https://facebook.com/chouhantravels",
      "https://instagram.com/chouhantravels",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function TouristTripJsonLd({ tour }: { tour: Tour }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.overviewNarrative,
    touristType: ["High-Net-Worth Individuals", "Private Couples", "Families"],
    offers: {
      "@type": "Offer",
      price: tour.fromPrice.USD,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      validFrom: "2026-01-01",
    },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: tour.days.length,
      itemListElement: tour.days.map((day, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "TouristAttraction",
          name: `${day.title} (${day.location})`,
          description: day.morningNarrative || day.afternoonNarrative,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
