import React from "react";
import Link from "next/link";
import { Shield, Phone, MessageCircle, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-indigo text-marble/80 border-t border-indigo-light font-sans text-xs">
      {/* Upper Footer: Value Proposition & Reassurance */}
      <div className="border-b border-indigo-light/60 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-2">
            <span className="text-gold font-serif text-lg font-medium block">
              Sanctuary Arrival Protocol
            </span>
            <p className="text-marble/70 leading-relaxed text-[11px]">
              [PLACEHOLDER] Tarmac and aerobridge VIP meet-and-assist at Delhi IGI Airport Terminal 3, fast-track customs navigation, and direct palace suite check-ins.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-gold font-serif text-lg font-medium block">
              The Purity Standard
            </span>
            <p className="text-marble/70 leading-relaxed text-[11px]">
              [PLACEHOLDER] Guaranteed certified sealed glass mineral water, vetted hygienic fine-dining culinary partners, and 24/7 on-call English-fluent private medical concierge.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-gold font-serif text-lg font-medium block">
              Royal Access Keys
            </span>
            <p className="text-marble/70 leading-relaxed text-[11px]">
              Privileged entry into private royal family courtyards, after-hours museum curations, and remote luxury tented sanctuaries in leopard and tiger country.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-gold font-serif text-lg font-medium block">
              Unhurried Pacing
            </span>
            <p className="text-marble/70 leading-relaxed text-[11px]">
              Thoughtfully spaced multi-night palace stays, private luxury chauffeur cruisers with chilled amenities, and leisurely afternoon high tea.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Sitemap Columns */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold block">
                The Royal Host of Rajasthan
              </span>
              <span className="text-2xl font-serif text-marble font-medium">
                Chouhan Travels
              </span>
            </div>
            <p className="text-marble/70 leading-relaxed text-xs max-w-sm">
              Hand-crafting bespoke private journeys across Delhi, Agra, and the princely state of Rajasthan for discerning American and European travellers.
            </p>

            <div className="space-y-2 pt-2 text-marble/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>Jaipur Head Office: C-Scheme, Jaipur 302001, Rajasthan [PLACEHOLDER]</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>US/UK Specialist: +1 (800) 555-0199 [PLACEHOLDER]</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>concierge@chouhantravels.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>WhatsApp: +91 98290 00000 [PLACEHOLDER]</span>
              </div>
            </div>
          </div>

          {/* Column 2: Serviceable Regions */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-gold font-serif text-sm tracking-wider uppercase">
              Rajasthan Regions
            </h4>
            <ul className="space-y-2 text-marble/70 text-[11px]">
              <li>
                <Link href="/destinations#golden-triangle" className="hover:text-gold transition-colors">
                  Golden Triangle
                </Link>
              </li>
              <li>
                <Link href="/destinations#pink-city-and-shekhawati" className="hover:text-gold transition-colors">
                  Pink City & Shekhawati
                </Link>
              </li>
              <li>
                <Link href="/destinations#lakes-and-mewar" className="hover:text-gold transition-colors">
                  Lakes & Mewar
                </Link>
              </li>
              <li>
                <Link href="/destinations#marwar-and-thar-desert" className="hover:text-gold transition-colors">
                  Marwar & Thar Desert
                </Link>
              </li>
              <li>
                <Link href="/destinations#wildlife-and-hill" className="hover:text-gold transition-colors">
                  Wildlife & Hill
                </Link>
              </li>
              <li>
                <Link href="/destinations#sacred-and-central" className="hover:text-gold transition-colors">
                  Sacred & Central
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Featured Circuits */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-gold font-serif text-sm tracking-wider uppercase">
              Tours & Tools
            </h4>
            <ul className="space-y-2 text-marble/70 text-[11px]">
              <li>
                <Link href="/tours/golden-triangle-express-6d" className="hover:text-gold transition-colors">
                  Express Golden Triangle (6D)
                </Link>
              </li>
              <li>
                <Link href="/tours/royal-rajasthan-grand-10d" className="hover:text-gold transition-colors">
                  Royal Rajasthan & Lakes (10D)
                </Link>
              </li>
              <li>
                <Link href="/tours/wildlife-and-heritage-8d" className="hover:text-gold transition-colors">
                  Ranthambore Tigers (8D)
                </Link>
              </li>
              <li>
                <Link href="/tours/jaipur-udaipur-honeymoon-7d" className="hover:text-gold transition-colors">
                  Jaipur-Udaipur Honeymoon (7D)
                </Link>
              </li>
              <li>
                <Link href="/tours/rajasthan-grand-circuit-15d" className="hover:text-gold transition-colors">
                  Rajasthan Grand Circuit (15D)
                </Link>
              </li>
              <li>
                <Link href="/tours/route-builder" className="text-gold font-medium hover:underline">
                  Interactive Route Builder
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Guides & Etiquette */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-gold font-serif text-sm tracking-wider uppercase">
              Planning Guides
            </h4>
            <ul className="space-y-2 text-marble/70 text-[11px]">
              <li>
                <Link href="/planning-guide/health-hygiene-and-water-safety-guide" className="hover:text-gold transition-colors">
                  Health & Water Safety
                </Link>
              </li>
              <li>
                <Link href="/planning-guide/rajasthan-tipping-and-etiquette-guide" className="hover:text-gold transition-colors">
                  Tipping & Gratuity Guide
                </Link>
              </li>
              <li>
                <Link href="/planning-guide" className="hover:text-gold transition-colors">
                  India e-Tourist Visa Guide
                </Link>
              </li>
              <li>
                <Link href="/planning-guide" className="hover:text-gold transition-colors">
                  Best Time & Monsoon Timing
                </Link>
              </li>
              <li>
                <Link href="/planning-guide" className="hover:text-gold transition-colors">
                  Packing for Royal Rajasthan
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Company & Legal */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h4 className="text-gold font-serif text-sm tracking-wider uppercase">
              The Company
            </h4>
            <ul className="space-y-2 text-marble/70 text-[11px]">
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  Our Story & Heritage
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  Senior Travel Designers
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-gold transition-colors">
                  Guest Reviews & Press
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-gold transition-colors">
                  Booking Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/legal/cancellation-policy" className="hover:text-gold transition-colors">
                  Cancellation & Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="hover:text-gold transition-colors">
                  Privacy Policy (GDPR / DPDP)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Accreditation Seals & Compliance Bar */}
        <div className="mt-12 pt-8 border-t border-indigo-light/60 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-marble/60">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-gold shrink-0" />
              <span>[PLACEHOLDER] Approved by Ministry of Tourism, Govt of India</span>
            </div>
            <span>•</span>
            <span>[PLACEHOLDER] IATO Allied Member</span>
            <span>•</span>
            <span>[PLACEHOLDER] ASTA Allied Travel Advisor</span>
            <span>•</span>
            <span>[PLACEHOLDER] Trustpilot 4.9/5 Rating</span>
          </div>

          <div className="text-center md:text-right text-[10px] text-marble/50 space-y-0.5">
            <p>
              Footprint strictly restricted to Delhi, Agra, Jaipur, and Rajasthan state.
            </p>
            <p>
              &copy; {new Date().getFullYear()} Chouhan Travels Private Limited. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
