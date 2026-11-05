import { NextRequest, NextResponse } from "next/server";
import { TOURS } from "@/data/seedData";
import { convertPrice, formatPrice, TravelCurrency } from "@/lib/currency";

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const tour = TOURS.find((t) => t.slug === params.slug);

  if (!tour) {
    return new NextResponse("Tour not found", { status: 404 });
  }

  const currencyParam = request.nextUrl.searchParams.get("currency") as TravelCurrency | null;
  const currency: TravelCurrency =
    currencyParam && ["USD", "EUR", "GBP", "INR"].includes(currencyParam)
      ? currencyParam
      : "USD";

  const convertedAmount = convertPrice(tour.fromPrice.USD, currency);
  const formattedPrice = formatPrice(convertedAmount, currency);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${tour.title} — Chouhan Travels Lookbook</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
    
    @page {
      size: A4;
      margin: 20mm;
    }
    
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
      color: #141E28;
      background-color: #FFFFFF;
      margin: 0;
      padding: 0;
      line-height: 1.6;
    }

    .cover-page {
      page-break-after: always;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 90vh;
      border: 2px solid #C59B27;
      padding: 40px;
      text-align: center;
      background: #0D141C;
      color: #FAF7F2;
    }

    .brand-logo {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 32px;
      letter-spacing: 2px;
      color: #FAF7F2;
      margin-bottom: 5px;
    }

    .brand-sub {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 4px;
      color: #C59B27;
      font-weight: 600;
    }

    .cover-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 42px;
      line-height: 1.15;
      color: #FAF7F2;
      margin: 20px 0 10px;
    }

    .cover-tagline {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 20px;
      color: #C59B27;
      margin-bottom: 25px;
    }

    .cover-meta {
      display: inline-block;
      border-top: 1px solid rgba(197, 155, 39, 0.4);
      border-bottom: 1px solid rgba(197, 155, 39, 0.4);
      padding: 15px 30px;
      margin-top: 20px;
      font-size: 13px;
      letter-spacing: 1px;
    }

    .content-page {
      page-break-after: always;
      padding: 10px 0;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #E5E0D5;
      padding-bottom: 10px;
      margin-bottom: 25px;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: #6B7280;
    }

    h2 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 26px;
      color: #141E28;
      border-bottom: 2px solid #C59B27;
      padding-bottom: 6px;
      margin-top: 0;
      margin-bottom: 16px;
    }

    .day-item {
      margin-bottom: 24px;
      padding-bottom: 18px;
      border-bottom: 1px solid #F0ECE1;
      page-break-inside: avoid;
    }

    .day-badge {
      display: inline-block;
      background: #141E28;
      color: #C59B27;
      font-weight: bold;
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 4px;
      margin-right: 8px;
    }

    .day-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 18px;
      font-weight: 600;
      color: #141E28;
      display: inline;
    }

    .day-location {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #C26749;
      font-weight: 600;
      margin-top: 4px;
    }

    .narrative {
      font-size: 12px;
      color: #374151;
      margin: 8px 0;
      line-height: 1.5;
    }

    .day-meta {
      font-size: 11px;
      color: #4B5563;
      background: #FAF7F2;
      padding: 6px 12px;
      border-radius: 4px;
      margin-top: 8px;
    }

    .guarantee-box {
      background: #FAF7F2;
      border: 1px solid #C59B27;
      border-radius: 8px;
      padding: 16px;
      margin-top: 20px;
      page-break-inside: avoid;
    }

    .guarantee-box h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 18px;
      margin: 0 0 10px;
      color: #141E28;
    }

    .print-actions {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #141E28;
      color: #FFFFFF;
      padding: 12px 20px;
      border-radius: 30px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.25);
      cursor: pointer;
      font-size: 12px;
      font-weight: 600;
      z-index: 1000;
    }

    @media print {
      .print-actions {
        display: none;
      }
    }
  </style>
</head>
<body>

  <div class="print-actions" onclick="window.print()">
    🖨️ Print / Save as PDF
  </div>

  <!-- COVER PAGE -->
  <div class="cover-page">
    <div>
      <div class="brand-sub">Private Luxury Tour Operator</div>
      <div class="brand-logo">CHOUHAN TRAVELS</div>
      <div style="font-size: 10px; letter-spacing: 3px; color: #E5E0D5;">DELHI &bull; AGRA &bull; RAJASTHAN</div>
    </div>

    <div>
      <div style="font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #C59B27;">Private Curated Itinerary</div>
      <h1 class="cover-title">${tour.title}</h1>
      <div class="cover-tagline">&ldquo;${tour.tagline}&rdquo;</div>
      <div class="cover-meta">
        ${tour.durationDays} DAYS &bull; ${tour.durationNights} NIGHTS &bull; ${tour.startCity} TO ${tour.endCity}
      </div>
      <div style="margin-top: 14px; font-size: 15px; color: #C59B27; font-weight: 600;">
        From ${formattedPrice} per person (${currency})
      </div>
      <div style="font-size: 10px; color: #A0AEC0; font-style: italic; margin-top: 4px;">
        Approximate, based on indicative rates. Final price confirmed in your proposal.
      </div>
    </div>

    <div>
      <div style="font-size: 11px; color: #A0AEC0;">
        Prepared exclusively for discerning international guests &bull; 24/7 Specialist Concierge &bull; T3 VIP Aerobridge Protocol
      </div>
    </div>
  </div>

  <!-- OVERVIEW & ITINERARY PAGE -->
  <div class="content-page">
    <div class="page-header">
      <span>Chouhan Travels &bull; ${tour.title}</span>
      <span>Itinerary Lookbook</span>
    </div>

    <h2>Executive Circuit Overview</h2>
    <p style="font-size: 13px; color: #374151; line-height: 1.6; margin-bottom: 20px;">
      ${tour.overviewNarrative}
    </p>

    <div class="guarantee-box">
      <h3>The Chouhan Sanctuary Guarantee</h3>
      <ul style="font-size: 11px; padding-left: 18px; margin: 0; color: #374151;">
        <li><strong>VIP Airport Arrival:</strong> Tarmac aerobridge meet and greet with fast-track customs.</li>
        <li><strong>Executive Vehicle Fleet:</strong> Dedicated luxury cruiser with vetted English-speaking chauffeur throughout.</li>
        <li><strong>The Purity Standard:</strong> Unlimited sealed commercial mineral water and sanitation protocols onboard.</li>
        <li><strong>Privileged Heritage Access:</strong> Private historian guides and crowd-free monument time slots.</li>
        <li><strong>24/7 Concierge:</strong> Direct WhatsApp communication and private medical doctor on call.</li>
      </ul>
    </div>

    <h2 style="margin-top: 30px;">Day-by-Day Journey Schedule</h2>

    ${tour.days
      .map(
        (day) => `
      <div class="day-item">
        <div>
          <span class="day-badge">DAY ${day.dayNumber}</span>
          <span class="day-title">${day.title}</span>
        </div>
        <div class="day-location">${day.location}</div>
        
        ${day.morningNarrative ? `<div class="narrative"><strong>Morning:</strong> ${day.morningNarrative}</div>` : ""}
        ${day.afternoonNarrative ? `<div class="narrative"><strong>Afternoon:</strong> ${day.afternoonNarrative}</div>` : ""}
        ${day.eveningNarrative ? `<div class="narrative"><strong>Evening:</strong> ${day.eveningNarrative}</div>` : ""}

        <div class="day-meta">
          <strong>Hotel:</strong> ${day.hotelName} (${day.hotelRoomTier}) &bull; 
          <strong>Meals:</strong> ${day.includedMeals.join(", ") || "At leisure"}
          ${day.transferDetails ? ` &bull; <strong>Transfer:</strong> ${day.transferDetails.from} &rarr; ${day.transferDetails.to} (~${day.transferDetails.durationHours} hrs)` : ""}
        </div>
      </div>
    `
      )
      .join("")}
  </div>

  <!-- CONTACT & RESERVATION PAGE -->
  <div class="content-page">
    <div class="page-header">
      <span>Chouhan Travels &bull; ${tour.title}</span>
      <span>Reservations &amp; Enquiries</span>
    </div>

    <h2>Reservations &amp; Customization</h2>
    <p style="font-size: 13px; color: #374151; line-height: 1.6;">
      Every itinerary at Chouhan Travels is fully customizable. You may adjust the duration, upgrade to Royal Suites, or add bespoke excursions across Rajasthan.
    </p>

    <div style="background: #0D141C; color: #FAF7F2; padding: 25px; border-radius: 8px; margin-top: 30px;">
      <h3 style="font-family: 'Cormorant Garamond', serif; font-size: 22px; color: #C59B27; margin: 0 0 10px;">
        To Reserve or Customize This Journey
      </h3>
      <p style="font-size: 12px; color: #E5E0D5; margin-bottom: 15px;">
        Quote Itinerary Reference: <strong>CT-${tour.id.toUpperCase()}</strong> &bull; Indicative from <strong>${formattedPrice} pp (${currency})</strong>
      </p>
      <div style="font-size: 12px; line-height: 1.8;">
        <div><strong>Specialist Concierge Desk:</strong> +1 (800) 555-0199 (US &amp; Europe Toll-Free)</div>
        <div><strong>WhatsApp Travel Designer:</strong> +91 98290 00000</div>
        <div><strong>Email:</strong> reservations@chouhantravels.com</div>
        <div><strong>Direct Planner:</strong> https://chouhantravels.com/bespoke-planner</div>
      </div>
    </div>
  </div>

</body>
</html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
