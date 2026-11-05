import React from "react";
import { Check, X, ShieldCheck } from "lucide-react";
import { showPlaceholders } from "@/env";

interface InclusionsExclusionsProps {
  signatureInclusions: string[];
  standardExclusions: string[];
}

export function InclusionsExclusions({
  signatureInclusions,
  standardExclusions,
}: InclusionsExclusionsProps) {
  // Guaranteed operational standards
  const coreGuarantees = [
    {
      title: "VIP T3 Aerobridge Meet & Greet",
      desc: "Dedicated handler meets your party at the aircraft door at Delhi IGI Airport, expedites customs, and escorts to waiting cruiser.",
      placeholder: true,
    },
    {
      title: "Dedicated Luxury Cruiser & Vetted Chauffeur",
      desc: "Same Mercedes / Toyota Vellfire cruiser and executive English-speaking chauffeur throughout your entire itinerary.",
      placeholder: false,
    },
    {
      title: "Sealed Glass Mineral Water Guarantee",
      desc: "Unlimited commercially sealed bottled mineral water, chilled hand towels, and sanitization protocols inside vehicle at all times.",
      placeholder: true,
    },
    {
      title: "Private Senior Historians & Fast-Track Entry",
      desc: "All monument entries pre-cleared with private government-certified senior historians. Zero public queues.",
      placeholder: false,
    },
    {
      title: "24/7 Concierge & Doctor-on-Call Network",
      desc: "Direct WhatsApp concierge hotline to your designated travel designer and written MoUs with private healthcare networks.",
      placeholder: true,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* INCLUSIONS COLUMN */}
        <div className="p-6 rounded-palace-lg bg-marble border-2 border-gold/40 shadow-palace-sm space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold font-sans">
              The Chouhan Standard
            </span>
            <h3 className="text-xl sm:text-2xl font-serif text-indigo">
              What Is Included
            </h3>
            <p className="text-xs text-charcoal font-sans leading-relaxed">
              Every detail is pre-arranged to ensure unhurried peace of mind and zero on-ground friction.
            </p>
          </div>

          {/* Operational Guarantees */}
          <div className="space-y-3 pt-2 border-t border-jali/60">
            <span className="text-[11px] font-semibold text-indigo uppercase tracking-wider font-sans block">
              Core Sanctuary Guarantees:
            </span>
            <ul className="space-y-2.5">
              {coreGuarantees.map((g, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs font-sans">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="font-semibold text-indigo">
                      {showPlaceholders && g.placeholder ? "[PLACEHOLDER] " : ""}
                      {g.title}:
                    </span>{" "}
                    <span className="text-charcoal leading-relaxed">{g.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Itinerary Specific Inclusions */}
          {signatureInclusions.length > 0 && (
            <div className="space-y-2.5 pt-3 border-t border-jali/40">
              <span className="text-[11px] font-semibold text-indigo uppercase tracking-wider font-sans block">
                Itinerary-Specific Inclusions:
              </span>
              <ul className="space-y-2">
                {signatureInclusions.map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs font-sans text-charcoal">
                    <Check className="w-3.5 h-3.5 text-gold-dark shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* EXCLUSIONS COLUMN */}
        <div className="p-6 rounded-palace-lg bg-white border border-jali/80 shadow-palace-sm space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-charcoal font-semibold font-sans">
              Clarity &amp; Transparency
            </span>
            <h3 className="text-xl sm:text-2xl font-serif text-indigo">
              What Is Not Included
            </h3>
            <p className="text-xs text-charcoal font-sans leading-relaxed">
              We operate with total pricing transparency. There are never unexpected fees or mandatory tourist bazaar stops.
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-jali/60">
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-xs font-sans">
                <div className="w-4 h-4 rounded-full bg-zinc-100 text-charcoal flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3" />
                </div>
                <div>
                  <span className="font-semibold text-indigo">International Flights:</span>{" "}
                  <span className="text-charcoal">
                    Transatlantic / Transpacific flights to and from New Delhi. Our team coordinates arrival seamlessly once your flight numbers are provided.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-2.5 text-xs font-sans">
                <div className="w-4 h-4 rounded-full bg-zinc-100 text-charcoal flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3" />
                </div>
                <div>
                  <span className="font-semibold text-indigo">Comprehensive Travel Insurance:</span>{" "}
                  <span className="text-charcoal">
                    Mandatory for all travelers. Must cover trip cancellation, medical evacuation, and baggage protection.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-2.5 text-xs font-sans">
                <div className="w-4 h-4 rounded-full bg-zinc-100 text-charcoal flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3" />
                </div>
                <div>
                  <span className="font-semibold text-indigo">India e-Visa Fees:</span>{" "}
                  <span className="text-charcoal">
                    Guests apply directly through the official Government of India portal; we provide an application walkthrough guide and invitation documentation.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-2.5 text-xs font-sans">
                <div className="w-4 h-4 rounded-full bg-zinc-100 text-charcoal flex items-center justify-center shrink-0 mt-0.5">
                  <X className="w-3 h-3" />
                </div>
                <div>
                  <span className="font-semibold text-indigo">Discretionary Chauffeur &amp; Guide Gratuities:</span>{" "}
                  <span className="text-charcoal">
                    Tips are at your full discretion. A comprehensive tipping envelope guide is included in your private welcome pack.
                  </span>
                </div>
              </li>

              {standardExclusions.map((exc, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs font-sans">
                  <div className="w-4 h-4 rounded-full bg-zinc-100 text-charcoal flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3" />
                  </div>
                  <span className="text-charcoal">{exc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
