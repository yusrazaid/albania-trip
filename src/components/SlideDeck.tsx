import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  EXPEDITION_META,
  FINANCIAL_BREAKDOWN,
  BUDGET_ITEMS,
  ITINERARY,
  VERIFIED_TRAVEL_LOGISTICS,
} from '../data/expeditionData';

interface SlideProps {
  onOpenRouteModal?: () => void;
  onOpenBudgetModal?: () => void;
  onOpenScheduleModal?: () => void;
}

/**
 * Slide 1 of 6: Title & Hero
 */
export const Slide1: React.FC<SlideProps> = ({ onOpenRouteModal }) => {
  return (
    <section className="page title-slide" id="slide-1">
      <div className="title-hero">
        <div className="title-badge-main">
          BALKAN GRAND CIRCUIT • DEC 3 – 6, 2026 • {EXPEDITION_META.travelers} TRAVELERS
        </div>
        <h1 className="title-main">{EXPEDITION_META.title}</h1>
        <p className="title-sub">{EXPEDITION_META.tagline}</p>

        {/* Scenic Route Schematic Strip */}
        <div
          className="route-schematic-strip group cursor-pointer"
          onClick={onOpenRouteModal}
          title="Click to explore interactive route map"
        >
          <div className="route-track-line"></div>

          <div className="route-stops-row">
            <div className="route-stop">
              <span className="stop-dot"></span>
              <strong className="stop-name">TIA Airport</strong>
              <span className="stop-sub">Dec 3 • 09:55</span>
            </div>

            <div className="route-stop">
              <span className="stop-dot stop-dot-primary"></span>
              <strong className="stop-name text-sky-400">Berat</strong>
              <span className="stop-sub">Georgemishel (N1)</span>
            </div>

            <div className="route-stop">
              <span className="stop-dot stop-dot-amber"></span>
              <strong className="stop-name text-amber-400">Bënja & Tepelenë</strong>
              <span className="stop-sub">Thermal & Spit-Roast</span>
            </div>

            <div className="route-stop">
              <span className="stop-dot stop-dot-primary"></span>
              <strong className="stop-name text-sky-400">Vlorë</strong>
              <span className="stop-sub">Sea & Sand (N2)</span>
            </div>

            <div className="route-stop">
              <span className="stop-dot stop-dot-amber"></span>
              <strong className="stop-name text-amber-400">Llogara & Tirana</strong>
              <span className="stop-sub">1,043m • AM Suites (N3)</span>
            </div>

            <div className="route-stop">
              <span className="stop-dot stop-dot-emerald"></span>
              <strong className="stop-name text-emerald-400">Krujë & TIA</strong>
              <span className="stop-sub">Dec 6 • 22:50 Home</span>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Expedition Command */}
        <div className="meta-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div className="meta-card">
            <h4>GROUP ROSTER</h4>
            <p>{EXPEDITION_META.travelers} Adult Adventurers</p>
          </div>
          <div className="meta-card">
            <h4>TOTAL CIRCUIT</h4>
            <p>~{EXPEDITION_META.totalKm} km Scenic Loop</p>
          </div>
          <div className="meta-card">
            <h4>FLEET CLASS</h4>
            <p>Hyundai H1 (Petrol)</p>
          </div>
          <div className="meta-card">
            <h4>BUDGET DISCIPLINE</h4>
            <p>£{EXPEDITION_META.masterCapGbp} Master Cap / Pax</p>
          </div>
        </div>
      </div>

      <footer className="page-footer" style={{ width: '100%', marginTop: '24px' }}>
        <span>
          Lead Organizer: {EXPEDITION_META.leadOrganizer} • {EXPEDITION_META.organizerRole}
        </span>
        <span>Slide 1 of 6</span>
      </footer>
    </section>
  );
};

/**
 * Slide 2 of 6: 01 Quality Without Compromise
 */
export const Slide2: React.FC<SlideProps> = ({ onOpenBudgetModal }) => {
  return (
    <section className="page" id="slide-2">
      <header className="page-header">
        <div className="page-title">
          <span>01</span> Confirmed Bookings & Pickup Protocols
        </div>
        <div className="page-badge">Flights • UK Parking • 3 Hotels • Car Voucher Verified</div>
      </header>

      <div className="page-content">
        <div className="grid-2">
          {/* Left Column: Vehicle & 3 Hotels */}
          <div className="card" style={{ justifyContent: 'space-between' }}>
            <div>
              <h3>👑 Confirmed Logistics for All 8 Adults</h3>
              <p style={{ marginBottom: '8px' }}>
                All 3 nights of accommodation, return Ryanair flights, Stansted parking, and our 8-seater automatic van are confirmed:
              </p>

              {/* Rental Van Spotlight */}
              <div className="highlight-box" style={{ padding: '8px 12px', marginBottom: '8px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '4px',
                  }}
                >
                  <h4 style={{ margin: 0, fontSize: '9.5pt' }}>
                    🚐 Radius Car Rental — Hyundai H1 or similar (8-Seater)
                  </h4>
                  <span className="tag" style={{ fontSize: '7pt' }}>
                    Ref: {EXPEDITION_META.vehicleBookingRef}
                  </span>
                </div>
                <p style={{ fontSize: '8pt', lineHeight: 1.35, color: '#cbd5e1' }}>
                  <strong>Automatic • PETROL (Code FVAR)</strong> • 8 seats, 5 big + 1 small suitcases (pack soft bags). Meet & Greet at TIA Car Rental Center (3 min walk past exit, right of Tirana Airport Hotel).
                </p>
              </div>

              {/* Lodging List */}
              <div style={{ marginTop: '6px' }}>
                <h4
                  style={{
                    fontSize: '9.5pt',
                    color: '#f8fafc',
                    fontWeight: 700,
                    margin: '0 0 4px 0',
                  }}
                >
                  🏨 Confirmed Hotels (£228.00 Total • £9.50 / night / person):
                </h4>
                <ul style={{ margin: 0, paddingLeft: '14px', fontSize: '8pt' }}>
                  {VERIFIED_TRAVEL_LOGISTICS.hotels.map((h) => (
                    <li key={h.night} style={{ marginBottom: '4px' }}>
                      <strong>
                        Night {h.night} ({h.city}): {h.name}
                      </strong>{' '}
                      — {h.rooms}, £{h.priceGbp.toFixed(0)} ({h.status}). {h.parkingNote}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Flights & UK Parking Box */}
            <div
              className="highlight-box cursor-pointer hover:border-sky-400 transition-colors"
              style={{ marginTop: '8px', marginBottom: 0 }}
              onClick={onOpenBudgetModal}
              title="Click to open financial ledger"
            >
              <h4 style={{ color: '#38bdf8', fontSize: '9pt', margin: '0 0 2px 0' }}>
                ✈️ Flights & Stansted Parking Confirmed
              </h4>
              <p style={{ fontSize: '8pt', lineHeight: 1.35 }}>
                <strong>Ryanair RK8288/RK8289:</strong> Dec 3 06:00 STN➔TIA (09:55) & Dec 6 22:50 TIA➔STN (3 bookings, check-in open).{' '}
                <strong>STN Short Stay Green (CM24 1PP):</strong> Dec 3 03:00 – Dec 7 03:00 (£88.99 paid).
              </p>
            </div>
          </div>

          {/* Right Column: Pickup & Safety Protocols */}
          <div className="card" style={{ justifyContent: 'space-between' }}>
            <div>
              <h3>🛡️ TIA Desk Pickup & Safety Checklist</h3>

              <div className="highlight-box" style={{ marginBottom: '8px', padding: '9px 12px' }}>
                <h4 style={{ fontSize: '9.5pt', margin: '0 0 3px 0' }}>
                  Mandatory Desk Payments & Documents
                </h4>
                <p style={{ fontSize: '8pt', lineHeight: 1.35 }}>
                  <strong>€140.00 payable at desk</strong> + <strong>€1,000 refundable credit card hold</strong> (Visa/Mastercard credit card in Zaid Abbasi’s exact name, valid &gt;6 months; no debit/virtual/Amex). Present printed/e-Voucher, passport, domestic licence & <strong>mandatory IDP</strong>.
                </p>
              </div>

              <div className="highlight-box" style={{ marginBottom: '8px', padding: '9px 12px' }}>
                <h4 style={{ fontSize: '9.5pt', margin: '0 0 3px 0' }}>
                  Fuel, Wash & 22:00 Drop-off Rules
                </h4>
                <p style={{ fontSize: '8pt', lineHeight: 1.35 }}>
                  Vehicle takes <strong>PETROL (not diesel!)</strong> on same-to-same policy (€2.50/L penalty). Wash before drop-off (€5–€10 dirty fee) and return strictly <strong>before 22:00</strong> on Dec 6 to avoid the <strong>€40 out-of-hours fee</strong>.
                </p>
              </div>

              <div className="highlight-box" style={{ marginBottom: 0, padding: '9px 12px' }}>
                <h4 style={{ fontSize: '9.5pt', margin: '0 0 3px 0' }}>
                  Winter Route & Insurance Rules
                </h4>
                <p style={{ fontSize: '8pt', lineHeight: 1.35 }}>
                  Verify snow chains at pickup. Route Berat ➔ Bënja via <strong>Këlcyrë</strong> (never unpaved SH74). Call <strong>112</strong> police report for any damage/theft, and observe Albania’s <strong>0.0% BAC</strong> driver rule.
                </p>
              </div>
            </div>

            <div
              style={{
                background: 'rgba(34, 197, 94, 0.12)',
                border: '1px solid rgba(34, 197, 94, 0.35)',
                borderRadius: '8px',
                padding: '8px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginTop: '10px',
              }}
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span style={{ fontSize: '8.5pt', fontWeight: 700, color: '#4ade80' }}>
                All 3 Hotels (£228) • Flights • Parking (£88.99) • Van (G96389719) Verified
              </span>
            </div>
          </div>
        </div>
      </div>

      <footer className="page-footer">
        <span>Albania Expedition 2026 • Master Briefing</span>
        <span>Slide 2 of 6</span>
      </footer>
    </section>
  );
};

/**
 * Slide 3 of 6: 02 Destination Showcase: Berat & Vjosa Thermal Springs
 */
export const Slide3: React.FC<SlideProps> = ({ onOpenRouteModal }) => {
  return (
    <section className="page" id="slide-3">
      <header className="page-header">
        <div className="page-title">
          <span>02</span> Destination Showcase: Berat & Vjosa Springs
        </div>
        <div className="page-badge">Days 1 & 2 • UNESCO Stone City to Thermal Canyons</div>
      </header>

      <div className="page-content">
        <div className="grid-3">
          {/* Card 1: Berat */}
          <div
            className="card hover:border-sky-500/40 transition-colors cursor-pointer"
            onClick={onOpenRouteModal}
          >
            <div className="destination-vector-preview">
              <svg viewBox="0 0 200 65" className="w-full h-14 text-amber-400/40 fill-current">
                <rect
                  x="20"
                  y="25"
                  width="160"
                  height="40"
                  fill="rgba(251, 191, 36, 0.1)"
                  stroke="#fbbf24"
                  strokeWidth="1.2"
                  rx="3"
                />
                <rect x="35" y="32" width="16" height="12" fill="#fbbf24" opacity="0.8" />
                <rect x="65" y="32" width="16" height="12" fill="#fbbf24" opacity="0.8" />
                <rect x="95" y="32" width="16" height="12" fill="#fbbf24" opacity="0.8" />
                <rect x="125" y="32" width="16" height="12" fill="#fbbf24" opacity="0.8" />
                <rect x="155" y="32" width="16" height="12" fill="#fbbf24" opacity="0.8" />
                <polygon points="100,5 180,25 20,25" fill="rgba(251, 191, 36, 0.25)" />
              </svg>
            </div>

            <h3 style={{ marginTop: '4px' }}>🪟 Berat: 1,000 Windows</h3>
            <div style={{ fontSize: '8pt', color: '#94a3b8', marginBottom: '6px', fontWeight: 600 }}>
              Night 1 • Georgemishel Guest House (£74)
            </div>
            <p style={{ fontSize: '8.2pt' }}>
              White Ottoman homes stacked above the Osum River. Afternoon visit to Berat Castle and the 15th-century King Mosque before 16:11 sunset.
            </p>
            <ul style={{ paddingLeft: '14px', fontSize: '8pt' }}>
              <li style={{ marginBottom: '4px' }}>
                <strong>Gorica Bridge Xhiro:</strong> Evening riverside stroll facing the illuminated stone Mangalem facades.
              </li>
              <li>
                <strong>Chef Toska (Wildor):</strong> Halal-certified traditional Albanian feast featuring slow-baked <em>Tavë Kosi</em>.
              </li>
            </ul>
          </div>

          {/* Card 2: Bënja Thermal Baths */}
          <div
            className="card hover:border-sky-500/40 transition-colors cursor-pointer"
            onClick={onOpenRouteModal}
          >
            <div className="destination-vector-preview">
              <svg viewBox="0 0 200 65" className="w-full h-14 text-sky-400/40 fill-current">
                <path
                  d="M15 55 Q 60 20, 100 55 T 185 55"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                />
                <path
                  d="M10 60 L 190 60"
                  stroke="#94a3b8"
                  strokeWidth="2"
                />
                <circle cx="65" cy="24" r="6" fill="rgba(56, 189, 248, 0.45)" />
                <circle cx="135" cy="20" r="8" fill="rgba(56, 189, 248, 0.25)" />
              </svg>
            </div>

            <h3 style={{ marginTop: '4px' }}>♨️ Bënja Thermal Baths</h3>
            <div style={{ fontSize: '8pt', color: '#94a3b8', marginBottom: '6px', fontWeight: 600 }}>
              Day 2 Midday • Via Këlcyrë & Vjosa Valley
            </div>
            <p style={{ fontSize: '8.2pt' }}>
              Follow Europe’s last wild river through dramatic mountain gorges to natural sulfur pools tucked under an Ottoman arch bridge.
            </p>
            <ul style={{ paddingLeft: '14px', fontSize: '8pt' }}>
              <li style={{ marginBottom: '4px' }}>
                <strong>Ura e Kadiut Bridge:</strong> 18th-century stone arch overlooking canyon thermal springs.
              </li>
              <li>
                <strong>Paved Route Only:</strong> Drive Berat ➔ Këlcyrë ➔ Përmet (avoiding unpaved SH74 canyon tracks).
              </li>
            </ul>
          </div>

          {/* Card 3: Uji i Ftohtë Tepelenë */}
          <div
            className="card hover:border-sky-500/40 transition-colors cursor-pointer"
            onClick={onOpenRouteModal}
          >
            <div className="destination-vector-preview">
              <svg viewBox="0 0 200 65" className="w-full h-14 text-amber-400 fill-current">
                <path
                  d="M25 55 L175 55"
                  stroke="#fbbf24"
                  strokeWidth="3"
                />
                <ellipse cx="100" cy="36" rx="45" ry="14" fill="rgba(251, 191, 36, 0.35)" stroke="#fbbf24" strokeWidth="1.5" />
                <path d="M80 18 Q 85 8, 90 18" stroke="#f87171" strokeWidth="2" fill="none" />
                <path d="M110 18 Q 115 8, 120 18" stroke="#f87171" strokeWidth="2" fill="none" />
              </svg>
            </div>

            <h3 style={{ marginTop: '4px' }}>🔥 Uji i Ftohtë Spit-Roast</h3>
            <div style={{ fontSize: '8pt', color: '#94a3b8', marginBottom: '6px', fontWeight: 600 }}>
              Day 2 Evening • Tepelenë Cold Springs
            </div>
            <p style={{ fontSize: '8.2pt' }}>
              The centerpiece banquet of the trip above cascading Drino valley springs before an evening highway cruise into Vlorë.
            </p>
            <ul style={{ paddingLeft: '14px', fontSize: '8pt' }}>
              <li style={{ marginBottom: '4px' }}>
                <strong>Whole Lamb Banquet (£150):</strong> Slow-roasted over olive embers with golden pilaf for all 8 travelers.
              </li>
              <li>
                <strong>Friday Pre-Order:</strong> Confirm ahead (+355 69 70 34 448): <em>8 persona, Mish qengji në hell dhe pilaf</em>.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <footer className="page-footer">
        <span>Albania Expedition 2026 • Master Briefing</span>
        <span>Slide 3 of 6</span>
      </footer>
    </section>
  );
};

/**
 * Slide 4 of 6: 03 Destination Showcase: Riviera, Pass, Tirana & Krujë
 */
export const Slide4: React.FC<SlideProps> = ({ onOpenRouteModal }) => {
  return (
    <section className="page" id="slide-4">
      <header className="page-header">
        <div className="page-title">
          <span>03</span> Destination Showcase: Coast, Pass & Citadel
        </div>
        <div className="page-badge">Days 3 & 4 • Vlorë, 1,043m Summit, Tirana & Krujë</div>
      </header>

      <div className="page-content">
        <div className="grid-3">
          {/* Card 1: Vlorë & Llogara Pass */}
          <div
            className="card hover:border-sky-500/40 transition-colors cursor-pointer"
            onClick={onOpenRouteModal}
          >
            <div className="destination-vector-preview relative">
              <svg viewBox="0 0 200 65" className="w-full h-14 text-sky-400 fill-current">
                <path
                  d="M10 65 L 50 40 L 80 50 L 120 15 L 160 45 L 195 65 Z"
                  fill="rgba(56, 189, 248, 0.2)"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                />
                <circle cx="120" cy="15" r="4" fill="#ef4444" />
                <path
                  d="M 0 58 Q 40 50, 90 56 T 150 48 T 200 52"
                  stroke="#06b6d4"
                  strokeWidth="1.2"
                  fill="none"
                  strokeDasharray="3 3"
                />
              </svg>
              <span className="absolute top-1 right-2 bg-red-500/80 text-white text-[7.5pt] font-mono px-1.5 py-0.5 rounded">
                1,043m
              </span>
            </div>

            <h3 style={{ marginTop: '4px' }}>⛰️ Vlorë & Llogara Pass</h3>
            <div style={{ fontSize: '8pt', color: '#94a3b8', marginBottom: '6px', fontWeight: 600 }}>
              Night 2 Sea & Sand (£81) • Day 3 Morning
            </div>
            <p style={{ fontSize: '8.2pt' }}>
              Wake up at Vlorë’s seafront and climb the Ceraunian ridge in clear morning daylight — plus Zvërnec Lagoon’s 280m wooden island bridge.
            </p>
            <ul style={{ paddingLeft: '14px', fontSize: '8pt' }}>
              <li style={{ marginBottom: '4px' }}>
                <strong>Alpine Teahouse:</strong> Hot mountain sage tea (<em>Çaj Mali</em>) with honey and sheep yogurt with walnuts.
              </li>
              <li>
                <strong>Weather Option:</strong> Llogara Tunnel (~7 min) offers an instant bypass if ridge fog rolls in.
              </li>
            </ul>
          </div>

          {/* Card 2: Tirana Capital */}
          <div
            className="card hover:border-sky-500/40 transition-colors cursor-pointer"
            onClick={onOpenRouteModal}
          >
            <div className="destination-vector-preview">
              <svg viewBox="0 0 200 65" className="w-full h-14 text-indigo-400 fill-current">
                <polygon
                  points="100,5 125,60 75,60"
                  fill="rgba(99, 102, 241, 0.4)"
                  stroke="#818cf8"
                  strokeWidth="1.2"
                />
                <rect x="135" y="20" width="18" height="40" fill="rgba(255, 255, 255, 0.2)" />
                <rect x="45" y="30" width="22" height="30" fill="rgba(255, 255, 255, 0.2)" />
                <circle cx="160" cy="15" r="3" fill="#fbbf24" />
              </svg>
            </div>

            <h3 style={{ marginTop: '4px' }}>🏙️ Tirana Holiday Capital</h3>
            <div style={{ fontSize: '8pt', color: '#94a3b8', marginBottom: '6px', fontWeight: 600 }}>
              Night 3 • AM Apartment Tirana (£73)
            </div>
            <p style={{ fontSize: '8.2pt' }}>
              Two modern rooms in Vila Park with secure private parking, leaving the van parked for an effortless Saturday night on foot.
            </p>
            <ul style={{ paddingLeft: '14px', fontSize: '8pt' }}>
              <li style={{ marginBottom: '4px' }}>
                <strong>Skanderbeg Square:</strong> Giant holiday tree, winter funfair lights, and street kiosks.
              </li>
              <li>
                <strong>Pyramid & Blloku:</strong> Explore Tirana’s transformed Pyramid and vibrant Saturday dining quarter.
              </li>
            </ul>
          </div>

          {/* Card 3: Krujë */}
          <div
            className="card hover:border-sky-500/40 transition-colors cursor-pointer"
            onClick={onOpenRouteModal}
          >
            <div className="destination-vector-preview">
              <svg viewBox="0 0 200 65" className="w-full h-14 text-emerald-400/40 fill-current">
                <path
                  d="M10 65 L40 35 L70 50 L110 20 L150 45 L190 10 L195 65 Z"
                  fill="rgba(52, 211, 153, 0.15)"
                  stroke="#34d399"
                  strokeWidth="1.5"
                />
                <rect x="95" y="15" width="30" height="25" fill="rgba(52, 211, 153, 0.3)" />
                <rect x="100" y="8" width="6" height="7" fill="#34d399" />
              </svg>
            </div>

            <h3 style={{ marginTop: '4px' }}>🏰 Krujë Bazaar & Finale</h3>
            <div style={{ fontSize: '8pt', color: '#94a3b8', marginBottom: '6px', fontWeight: 600 }}>
              Day 4 (Dec 6) • 30 Min from TIA Airport
            </div>
            <p style={{ fontSize: '8.2pt' }}>
              Head up early to Skanderbeg’s medieval citadel before afternoon rain, shop the 400-year-old bazaar, and return cleanly before 22:00.
            </p>
            <ul style={{ paddingLeft: '14px', fontSize: '8pt' }}>
              <li style={{ marginBottom: '4px' }}>
                <strong>Pazari i Vjetër:</strong> Hunt for hand-hammered copper coffee pots, wool kilims & woodcraft.
              </li>
              <li>
                <strong>TIA Airport Return:</strong> Wash + top up PETROL before 22:00 cutoff • Ryanair RK8289 departs 22:50.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <footer className="page-footer">
        <span>Albania Expedition 2026 • Master Briefing</span>
        <span>Slide 4 of 6</span>
      </footer>
    </section>
  );
};

/**
 * Slide 5 of 6: 04 Day-by-Day Master Itinerary
 */
export const Slide5: React.FC<SlideProps> = ({ onOpenScheduleModal }) => {
  return (
    <section className="page" id="slide-5">
      <header className="page-header">
        <div className="page-title">
          <span>04</span> Day-by-Day Master Itinerary
        </div>
        <div className="page-badge">Synced to Confirmed Hotels & 06:48–16:11 Daylight</div>
      </header>

      <div className="page-content">
        <div className="grid-4" style={{ gap: '10px' }}>
          {ITINERARY.map((day) => (
            <div
              key={day.day}
              className="card hover:border-sky-500/40 transition-colors cursor-pointer"
              onClick={onOpenScheduleModal}
              style={{ padding: '10px' }}
            >
              <div
                style={{
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  paddingBottom: '5px',
                  marginBottom: '6px',
                }}
              >
                <h4 style={{ color: '#38bdf8', fontSize: '8.8pt', margin: 0, fontWeight: 800 }}>
                  {day.weekday}, {day.date.replace(', 2026', '')}
                </h4>
                <span style={{ fontSize: '7.2pt', color: '#94a3b8', fontWeight: 600 }}>
                  {day.title} ({day.driveSummary})
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4.5px', fontSize: '7.4pt' }}>
                {day.schedule.slice(0, 7).map((item, idx) => (
                  <div key={idx} style={{ lineHeight: 1.3 }}>
                    <strong style={{ color: item.isSpecial ? '#fbbf24' : '#38bdf8' }}>
                      {item.time}
                    </strong>{' '}
                    <span style={{ color: item.isSpecial ? '#fde68a' : '#e2e8f0' }}>
                      {item.activity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="page-footer">
        <span>Albania Expedition 2026 • Master Briefing</span>
        <span>Slide 5 of 6</span>
      </footer>
    </section>
  );
};

/**
 * Slide 6 of 6: 05 Financial Audit & Dining Superpower
 */
export const Slide6: React.FC<SlideProps> = ({ onOpenBudgetModal }) => {
  return (
    <section className="page" id="slide-6">
      <header className="page-header">
        <div className="page-title">
          <span>05</span> Financial Audit & Dining Superpower
        </div>
        <div className="page-badge">100% Mathematically Reconciled • 8 Travelers</div>
      </header>

      <div className="page-content">
        <div className="grid-2">
          {/* Left Column: Master Group Ledger */}
          <div className="card" style={{ justifyContent: 'space-between' }}>
            <div>
              <h3>📊 Master Group Ledger (£{FINANCIAL_BREAKDOWN.totalCap.toLocaleString()} Total Cap)</h3>
              <div style={{ overflowX: 'auto', width: '100%' }}>
              <table style={{ marginTop: '6px' }}>
                <thead>
                  <tr>
                    <th>CATEGORY / LINE ITEM</th>
                    <th>GROUP</th>
                    <th>PER PAX</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {BUDGET_ITEMS.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.category}</td>
                      <td style={{ fontWeight: 700 }}>£{item.committedGbp.toFixed(2)}</td>
                      <td>£{item.perPersonGbp.toFixed(2)}</td>
                      <td>
                        <span
                          className={`tag ${
                            item.statusType === 'desk'
                              ? 'tag-amber'
                              : item.statusType === 'settled'
                              ? 'tag-sky'
                              : 'tag-emerald'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  <tr style={{ background: 'rgba(16, 185, 129, 0.12)', fontWeight: 800 }}>
                    <td style={{ color: '#4ade80' }}>Grand Total Cap</td>
                    <td style={{ color: '#4ade80' }}>£1,600.00</td>
                    <td style={{ color: '#4ade80' }}>£200.00</td>
                    <td>
                      <span className="tag tag-emerald">Balanced</span>
                    </td>
                  </tr>
                </tbody>
              </table>
              </div>
            </div>

            <div style={{ fontSize: '7.6pt', color: '#94a3b8', marginTop: '6px' }}>
              * Upfront (£600): £228 hotels + £88.99 STN parking + £283.01 van/booking pool. Remaining (£1,000): includes €140 (~£117) TIA car desk balance + £100 petrol.
            </div>
          </div>

          {/* Right Column: Dining Superpower */}
          <div className="card" style={{ justifyContent: 'space-between' }}>
            <div>
              <h3>🍷 What Does £1,000 In-Country Cash Buy Us?</h3>
              <p style={{ fontSize: '8.2pt', lineHeight: 1.4, marginBottom: '8px' }}>
                Even after reserving <strong>£117 (€140)</strong> for the TIA Radius car desk and{' '}
                <strong>£100</strong> for petrol, our remaining pool gives us{' '}
                <strong>£640 (£80/pax = £20/day ≈ €24/day)</strong> exclusively for Albanian dining & drinks!
              </p>

              <div
                className="highlight-box cursor-pointer hover:border-sky-400 transition-colors"
                style={{ padding: '8px 12px', marginBottom: '8px' }}
                onClick={onOpenBudgetModal}
                title="Click to open dining simulator"
              >
                <h4 style={{ fontSize: '9pt', margin: '0 0 3px 0' }}>
                  Spit-Roast (£150) + Dinners (£270) + Lunches (£140) + Teas (£80)
                </h4>
                <p style={{ fontSize: '8pt', lineHeight: 1.35 }}>
                  Full lamb banquets over olive embers, Chef Toska Tavë Kosi, Adriatic grilled sea bass, and hot Çaj Mali at Llogara!
                </p>
              </div>

              <ul style={{ paddingLeft: '14px', fontSize: '8pt', margin: 0 }}>
                <li style={{ marginBottom: '4px' }}>
                  <strong>Verified Lodging Deal:</strong> All 3 confirmed stays cost just{' '}
                  <strong>£228.00 total (£9.50 / night / person)</strong>.
                </li>
                <li style={{ marginBottom: '4px' }}>
                  <strong>Upfront Reimbursement:</strong> Other 7 travelers reimburse Zaid{' '}
                  <strong>£75.00 each (£525.00 total)</strong> for upfront commitments.
                </li>
                <li>
                  <strong>Castles & Buffer:</strong> £100 for castle entries + £43 for car wash (€5–€10), tolls & contingency.
                </li>
              </ul>
            </div>

            <div
              style={{
                textAlign: 'center',
                background: 'rgba(34, 197, 94, 0.12)',
                border: '1px solid rgba(34, 197, 94, 0.35)',
                borderRadius: '8px',
                padding: '8px 12px',
                cursor: 'pointer',
                marginTop: '10px',
              }}
              onClick={onOpenBudgetModal}
              className="hover:bg-emerald-500/20 transition-all"
            >
              <span style={{ fontSize: '9.5pt', fontWeight: 700, color: '#4ade80' }}>
                Ready for Takeoff • Thu Dec 3 @ 06:00 AM STN (Park by 03:00 AM) 🚀
              </span>
            </div>
          </div>
        </div>
      </div>

      <footer className="page-footer">
        <span>Albania Expedition 2026 • Master Briefing</span>
        <span>Slide 6 of 6</span>
      </footer>
    </section>
  );
};
