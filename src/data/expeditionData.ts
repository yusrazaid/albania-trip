import {
  Waypoint,
  DayItinerary,
  BudgetItem,
  TravelerSeat,
  DiningItem,
  VerifiedHotelBooking,
} from '../types';

export const FX_RATES = {
  gbpToEur: 1.20,
  eurToGbp: 1 / 1.20,
  eurToAll: 90,
  gbpToAll: 108,
  rateNote: 'Dec 2026 indicative rates: £1 ≈ €1.20 ≈ 108 ALL (€1 ≈ 90 ALL)',
};

export const EXPEDITION_META = {
  title: 'Albania Winter Expedition',
  tagline:
    'A Masterclass in High-Value Group Travel — Berat Stone Quarters, Vjosa Thermal Springs, Adriatic Coastlines, 1,043m Alpine Passes & Krujë Citadel at £200 Per Person Cap.',
  dates: 'Dec 3 – 6, 2026',
  fullDateRange: 'Thursday, December 3 – Sunday, December 6, 2026',
  takeoffTimestamp: '2026-12-03T06:00:00Z', // 06:00 GMT London STN departure
  travelers: 8,
  masterCapGbp: 200,
  initialBudgetGbp: 1600,
  spentGbp: 600,
  remainingGbp: 1000,
  totalPoolGbp: 1600,
  leadOrganizer: 'Zaid Abbasi',
  organizerRole: 'Operations & Finance Command',
  flightInbound: 'Ryanair RK8288 (STN 06:00 GMT ➔ TIA 09:55 CET)',
  flightOutbound: 'Ryanair RK8289 (TIA 22:50 CET ➔ STN ~00:55 GMT Dec 7)',
  flightBookingsCount: 3,
  vehicle: 'Hyundai H1 or similar (Code FVAR • 8-Seater)',
  vehicleShort: 'Hyundai H1 8-Seater',
  vehicleFuel: 'Petrol (Same-to-Same Policy)',
  vehicleCargo: '3 Full Adult Rows (8 Seats) • 5 Big + 1 Small Suitcases (Pack Soft Bags)',
  vehicleRentalCompany: 'Radius Car Rental (via VIP Cars)',
  vehicleBookingRef: 'G96389719',
  vehicleSupplierPhone: '+355 69 207 7335',
  vehicleSupplierAltPhone: '+355 69 202 1983',
  vehiclePickup: 'Dec 3, 2026 @ 10:00 AM (TIA Meet & Greet)',
  vehicleDropoffCutoff: 'Dec 6, 2026 @ 22:00 (Out-of-hours fee €40 from 22:01)',
  vehicleRecommendedDropoff: '20:30 – 21:15 (includes wash & petrol top-up)',
  totalKm: 650,
  circuitSummary: '~650 km Circuit • Dec 3–6, 2026',
  circuitOverview:
    'TIA Airport ➔ Berat (N1) ➔ Bënja Thermal Baths & Tepelenë ➔ Vlorë (N2) ➔ Llogara Pass ➔ Tirana (N3) ➔ Krujë ➔ TIA',
  googleMapsUrl:
    'https://www.google.com/maps/dir/Tirana+International+Airport/Berat,+Albania/Kelcyre,+Albania/Benja+Thermal+Baths,+Permet,+Albania/Uji+i+Ftohte,+Tepelene,+Albania/Sea+%26+Sand+Hotel,+Vlore,+Albania/Llogara+Pass,+Albania/Tirana,+Albania/Kruje,+Albania/Tirana+International+Airport',
};

export const VERIFIED_TRAVEL_LOGISTICS = {
  flights: {
    airline: 'Ryanair',
    route: 'London Stansted (STN) ⇄ Tirana (TIA) — Direct',
    outbound: 'Thu, Dec 3 • Departs STN 06:00 GMT ➔ Lands TIA 09:55 CET',
    inbound: 'Sun, Dec 6 • Departs TIA 22:50 CET ➔ Lands STN ~00:55 GMT (Mon Dec 7)',
    bookingsSummary: '3 Confirmed Group Bookings • Online Check-in Open Now',
  },
  ukParking: {
    facility: 'London Stansted Short Stay Green Multi-Storey',
    postcode: 'CM24 1PP',
    access: 'ANPR Automatic Number Plate Recognition',
    entry: 'Thu, Dec 3, 2026 • 03:00 AM',
    exit: 'Mon, Dec 7, 2026 • 03:00 AM',
    paidGbp: 88.99,
    note: '1 vehicle booked (03:00 AM entry covers 06:00 AM flight & late Sun return). Confirm transport to STN for any travelers not riding in this car.',
  },
  carRental: {
    broker: 'VIP Cars',
    supplier: 'Radius Car Rental',
    ref: 'G96389719',
    vehicle: 'Hyundai H1 or similar (Code FVAR • 8-Seater Automatic • A/C)',
    fuelType: 'PETROL (Do NOT put diesel!)',
    luggage: '5 Big + 1 Small Suitcases max — recommend soft backpacks/duffels for 8 adults',
    pickupLocation:
      'TIA Meet & Greet — Car Rental Center, 3 min walk from arrival exit (right-hand side of Tirana Airport Hotel)',
    deskHours: '08:00 – 22:00 daily (€40 Out-of-Hours fee from 22:01 – 07:45)',
    deskBalanceEur: 140,
    deskBalanceGbp: 117,
    depositNote:
      '€1,000 refundable hold on voucher (post-June 2026 terms range €700–€3,500; optional Super CDW ~€20–€25/day drops excess to €0 and hold to €200–€300)',
    mandatoryDocs: [
      'Printed copy or e-Voucher (Ref G96389719)',
      'Physical MasterCard or Visa CREDIT card in Lead Driver name (valid >6 months past Dec 6; no Amex, debit, virtual, or prepaid cards)',
      'Valid Passport (exact name spelling across all docs & payment card)',
      'Original physical Domestic Driving Licence (held 1–2+ years)',
      'Mandatory International Driving Permit (1968 IDP)',
    ],
    criticalRules: [
      'Fuel is PETROL (same-to-same return; missing fuel billed €2.50/L + fee)',
      'Confirm M+S winter tires & snow chains in boot at TIA inspection; film full walkaround video',
      'Wash vehicle before drop-off (€5–€10 dirty return fee) & arrive strictly before 22:00',
      'Call Police (112) for any incident/scratch/theft — insurance is invalid without a police report',
      'Strict 0.0% BAC alcohol limit for drivers in Albania; €150 smoking / pets penalties',
    ],
  },
  hotels: [
    {
      night: 1,
      dates: 'Thu Dec 3 – Fri Dec 4',
      city: 'Berat',
      name: 'Georgemishel Guest House',
      rooms: 'Private Stone Guest House',
      priceGbp: 74.0,
      status: 'Confirmed • Free Cancellation',
      cancellation: 'Free cancellation',
      breakfastIncluded: true,
      parkingNote: 'Free private on-site parking (narrow final ~150m residential lane — message host ETA)',
      checkInNote: 'Check-in from 12:00 AM • Check-out until 11:00 AM',
    },
    {
      night: 2,
      dates: 'Fri Dec 4 – Sat Dec 5',
      city: 'Vlorë',
      name: 'Sea & Sand Hotel',
      rooms: '2 Rooms (Confirmed)',
      priceGbp: 81.0,
      status: 'Confirmed',
      cancellation: 'Check property cancellation policy',
      breakfastIncluded: true,
      parkingNote: 'On-site hotel parking available (check Booking.com parking info before arrival)',
      checkInNote: 'Confirm late ~20:00 arrival after Tepelenë Spit-Roast feast',
    },
    {
      night: 3,
      dates: 'Sat Dec 5 – Sun Dec 6',
      city: 'Tirana',
      name: 'AM Apartment Tirana',
      rooms: '2 Rooms (Vila Park Area)',
      priceGbp: 73.0,
      status: 'Confirmed • Free Cancellation',
      cancellation: 'Free cancellation',
      breakfastIncluded: false,
      parkingNote: 'Secure private/garage parking included — leave van parked and walk 15–20 min to center',
      checkInNote: 'Check Booking.com if €86–€88 EUR cash is payable at check-in; coordinate key handover',
    },
  ] as VerifiedHotelBooking[],
};

export interface RemainingBudgetItem {
  category: string;
  amountGbp: number;
  perPersonGbp: number;
  status: string;
  statusType: 'paid' | 'booked' | 'desk' | 'pool' | 'settled';
  details: string;
}

export const REMAINING_BUDGET = {
  initial: 1600,
  spent: 600,
  remaining: 1000,
  items: [
    {
      category: 'Car Desk Balance (€140)',
      amountGbp: 117,
      perPersonGbp: 14.63,
      status: 'Due at TIA Pickup',
      statusType: 'desk' as const,
      details:
        'EUR 140 payable at Radius Car Rental desk on Dec 3 (~£117 at £1=€1.20), excluding optional Super CDW.',
    },
    {
      category: 'Hyundai H1 Fuel (Petrol)',
      amountGbp: 100,
      perPersonGbp: 12.50,
      status: 'Budget Allocated',
      statusType: 'pool' as const,
      details:
        'Petrol tank coverage for ~650 km circuit across SH4/SH75/SH8. Same-to-same policy (€2.50/L penalty if short).',
    },
    {
      category: 'Day 2 Spit-Roast Feast',
      amountGbp: 150,
      perPersonGbp: 18.75,
      status: 'Pre-Order Pool',
      statusType: 'pool' as const,
      details:
        'Restorant Uji i Ftohtë Tepelenë: Slow-roasted whole lamb on the spit & pilaf feast for 8 (call ahead for Friday).',
    },
    {
      category: 'Group Dinners (Berat & Tirana)',
      amountGbp: 270,
      perPersonGbp: 33.75,
      status: 'Budget Allocated',
      statusType: 'pool' as const,
      details:
        'Day 1 halal feast at Wildor by Chef Toska (Berat), Day 3 Tirana Blloku dinner, plus evening snacks/meze.',
    },
    {
      category: 'Roadside Lunches & Byrek',
      amountGbp: 140,
      perPersonGbp: 17.50,
      status: 'Budget Allocated',
      statusType: 'pool' as const,
      details:
        'Day 4 Tirana breakfast, wood-fired byrek me spinaq, Vlorë/Riviera lunches, and grilled qofte stops.',
    },
    {
      category: 'Coffees & Mountain Tea',
      amountGbp: 80,
      perPersonGbp: 10.00,
      status: 'Budget Allocated',
      statusType: 'pool' as const,
      details:
        'Turkish coffees in Berat & Krujë, plus hot Çaj Mali with honey & sheep yogurt at Llogara Pass summit.',
    },
    {
      category: 'Activities & Castles',
      amountGbp: 100,
      perPersonGbp: 12.50,
      status: 'Budget Allocated',
      statusType: 'pool' as const,
      details:
        'Berat Castle (~300 Lek), King Mosque donation, Bënja thermal stop, Krujë Citadel & Skanderbeg Museum.',
    },
    {
      category: 'Car Wash / Tolls / Contingency',
      amountGbp: 43,
      perPersonGbp: 5.38,
      status: 'Buffer Pool',
      statusType: 'pool' as const,
      details:
        'Mandatory pre-return car wash (€5–€10), parking fees, and emergency cash reserve.',
    },
  ] as RemainingBudgetItem[],
};

export const BUDGET_ITEMS: BudgetItem[] = [
  {
    category: 'Hotels (3 Nights • Confirmed)',
    committedGbp: 228.00,
    perPersonGbp: 28.50,
    status: 'Booked (£9.50/night)',
    statusType: 'settled',
    details: 'Georgemishel Berat (£74) + Sea & Sand Vlorë 2 rooms (£81) + AM Apartment Tirana 2 rooms (£73).',
  },
  {
    category: 'Stansted Parking (Short Stay Green)',
    committedGbp: 88.99,
    perPersonGbp: 11.12,
    status: 'Paid Online',
    statusType: 'paid',
    details: 'London STN Short Stay Green Multi-Storey (CM24 1PP, ANPR) • Dec 3 03:00 – Dec 7 03:00.',
  },
  {
    category: 'Car Deposit & Flight Pool Share',
    committedGbp: 283.01,
    perPersonGbp: 35.38,
    status: 'Upfront Pool',
    statusType: 'settled',
    details: 'Balance of £600 upfront pool covering VIP Cars online deposit & Ryanair booking contributions.',
  },
  {
    category: 'Radius Car Desk Balance (€140)',
    committedGbp: 117.00,
    perPersonGbp: 14.63,
    status: 'Due at TIA Desk',
    statusType: 'desk',
    details: 'EUR 140 payable to Radius Car Rental at TIA pickup (plus €1,000 credit card security hold).',
  },
  {
    category: 'Hyundai H1 Fuel (Petrol)',
    committedGbp: 100.00,
    perPersonGbp: 12.50,
    status: 'Reserved',
    statusType: 'pool',
    details: 'Petrol coverage across ~650 km circuit (same-to-same policy; no diesel).',
  },
  {
    category: 'Day 2 Spit-Roast Feast',
    committedGbp: 150.00,
    perPersonGbp: 18.75,
    status: 'Pre-Order Pool',
    statusType: 'pool',
    details: 'Restorant Uji i Ftohtë Tepelenë: 8 persona, Mish qengji në hell dhe pilaf.',
  },
  {
    category: 'Group Dinners (Berat & Tirana)',
    committedGbp: 270.00,
    perPersonGbp: 33.75,
    status: 'Dining Pool',
    statusType: 'pool',
    details: 'Chef Toska Wildor (Berat), Tirana Blloku evening feast, and coastal dining.',
  },
  {
    category: 'Lunches, Bakery & Coffees',
    committedGbp: 220.00,
    perPersonGbp: 27.50,
    status: 'Day Food Pool',
    statusType: 'pool',
    details: '£140 roadside lunches (byrek, qofte, Day 4 breakfast) + £80 Turkish coffees & Llogara Çaj Mali.',
  },
  {
    category: 'Castles, Wash & Contingency',
    committedGbp: 143.00,
    perPersonGbp: 17.88,
    status: 'Activity & Buffer',
    statusType: 'pool',
    details: '£100 monument entries + £43 car wash (€5–€10), parking, and emergency reserve.',
  },
];

const totalHotelsGbp = 228.0;
const totalUpfrontGbp = 600.0;
const totalRemainingPoolGbp = 1000.0;
const totalFoodPoolGbp = 150.0 + 270.0 + 140.0 + 80.0; // £640
const foodPerPersonGbp = totalFoodPoolGbp / 8; // £80.00
const dailyFoodPerPersonGbp = foodPerPersonGbp / 4; // £20.00

export const FINANCIAL_BREAKDOWN = {
  totalCap: 1600.0,
  initialBudget: 1600.0,
  spent: totalUpfrontGbp,
  remaining: totalRemainingPoolGbp,
  totalCommittedOnline: totalUpfrontGbp,
  totalCommitted: totalUpfrontGbp,
  hotelsTotalGbp: totalHotelsGbp,
  hotelsPerPersonGbp: totalHotelsGbp / 8,
  hotelsPerNightPerPersonGbp: totalHotelsGbp / 3 / 8,
  parkingTotalGbp: 88.99,
  fixedUpfrontCosts: totalUpfrontGbp,
  fixedUpfrontPerPerson: totalUpfrontGbp / 8, // £75.00
  fixedPerPerson: totalUpfrontGbp / 8,
  sharedUpfrontCommitment: totalUpfrontGbp,
  sharedUpfrontPerPerson: totalUpfrontGbp / 8,
  // 7 other travelers owe their £75 upfront share (excluding Zaid's own £75 share)
  reimbursementDueFromOthers: (totalUpfrontGbp / 8) * 7, // £525.00
  reimbursementDueToZaid: totalUpfrontGbp,
  reimbursementToZaid: totalUpfrontGbp,
  carDeskBalanceGbp: 117.0,
  carDeskBalanceEur: 140.0,
  estimatedFuelPoolGbp: 100.0,
  tiranaNight3CashEur: 88.0,
  trueRemainingFoodAndFunGbp: totalRemainingPoolGbp,
  remainingPool: totalRemainingPoolGbp,
  remainingPerPersonGbp: totalRemainingPoolGbp / 8, // £125.00
  freeDiningPoolGbp: totalFoodPoolGbp, // £640.00
  foodPoolPerPersonGbp: foodPerPersonGbp, // £80.00
  foodPoolPerPersonEur: foodPerPersonGbp * FX_RATES.gbpToEur, // €96.00
  dailyDiningAllowanceGbp: dailyFoodPerPersonGbp, // £20.00
  dailyDiningAllowanceEur: dailyFoodPerPersonGbp * FX_RATES.gbpToEur, // €24.00
  dailyFoodPerPersonGbp: dailyFoodPerPersonGbp, // £20.00
};

export const SLIDE_METAS = [
  { id: 1, title: 'Balkan Grand Circuit', subtitle: 'Albania Winter Expedition Overview' },
  { id: 2, title: '01 Quality Without Compromise', subtitle: 'Confirmed Hotels, Flights, Parking & Van Protocols' },
  { id: 3, title: '02 Destination Showcase: Berat & Vjosa Springs', subtitle: 'Days 1 & 2 • UNESCO Stone City to Thermal Canyons' },
  { id: 4, title: '03 Destination Showcase: Coast, Pass & Citadel', subtitle: 'Days 3 & 4 • Vlorë, 1,043m Llogara Pass, Tirana & Krujë' },
  { id: 5, title: '04 Day-by-Day Master Itinerary', subtitle: 'Daylight-First Pacing • Exact Confirmed Stays' },
  { id: 6, title: '05 Financial Audit & Dining Superpower', subtitle: '100% Mathematically Reconciled Across 8 Travelers' },
];

export const WAYPOINTS: Waypoint[] = [
  {
    id: 'tia-pickup',
    name: 'TIA Airport Pickup',
    albanianName: 'Aeroporti Nënë Tereza',
    leg: 1,
    day: 1,
    time: '10:00',
    elevation: '38 m',
    elevationMeters: 38,
    driveTimeFromPrev: 'Start',
    type: 'airport',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tirana+International+Airport',
    highlights: [
      'Ryanair RK8288 departs London STN 06:00 GMT, lands TIA 09:55 CET',
      'Radius Car Rental Meet & Greet (3 min walk past exit, right of Tirana Airport Hotel)',
      'Collect Hyundai H1 8-Seater Automatic (PETROL • Ref G96389719) & pay €140 desk balance',
    ],
    tips: 'Present printed/e-Voucher, passport, physical Visa/Mastercard credit card (€1,000 hold), domestic licence + mandatory IDP. Inspect & verify snow chains!',
  },
  {
    id: 'berat',
    name: 'Berat UNESCO Quarter',
    albanianName: 'Berati (City of 1,000 Windows)',
    leg: 1,
    day: 1,
    time: '13:00',
    elevation: '58 m',
    elevationMeters: 58,
    driveTimeFromPrev: '1h 45m (118 km via SH4)',
    type: 'city',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Georgemishel+Guest+House+Berat+Albania',
    highlights: [
      'Georgemishel Guest House confirmed (Dec 3–4, £74, breakfast & parking included)',
      'Daylight visit to Berat Castle (~300 Lek) & 15th-century King Mosque (Xhamia e Mbretit)',
      'Illuminated evening Gorica Bridge stroll (xhiro) + halal feast at Wildor by Chef Toska',
    ],
    tips: 'Sunset is ~16:11 — visit Castle/Mosque before 16:00. Message host ahead; the last ~150m residential lane is narrow for an 8-seater van.',
  },
  {
    id: 'benja',
    name: 'Bënja Thermal Baths',
    albanianName: 'Llixhat e Bënjës & Ura e Kadiut',
    leg: 2,
    day: 2,
    time: '12:15',
    elevation: '290 m',
    elevationMeters: 290,
    driveTimeFromPrev: '3h 00m (115 km via Këlcyrë)',
    type: 'thermal',
    googleMapsUrl: 'https://www.google.com/maps/dir/Berat,+Albania/Kelcyre,+Albania/Benja+Thermal+Baths,+Permet,+Albania',
    highlights: [
      'Scenic drive into the Vjosa River Valley — Europe’s last wild river',
      'Natural warm sulfur thermal pools beneath the historic Ottoman stone bridge (Ura e Kadiut)',
      'Quick Përmet bakery stop for hot wood-fired byrek me spinaq (~€1.50)',
    ],
    tips: 'CRITICAL: Do NOT follow GPS via SH74 (Osum Canyon unpaved track). Route strictly via Këlcyrë (or Fier/Tepelenë SH4) so the 8-seater stays on paved roads.',
  },
  {
    id: 'tepelene-feast',
    name: 'Uji i Ftohtë Tepelenë',
    albanianName: 'Restorant Uji i Ftohtë',
    leg: 2,
    day: 2,
    time: '16:30',
    elevation: '195 m',
    elevationMeters: 195,
    driveTimeFromPrev: '1h 15m (48 km via SH75)',
    type: 'feast',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Restorant+Uji+i+Ftohte+Tepelene+Albania',
    highlights: [
      'Natural cold mountain springs cascading beside the Drino river valley',
      'Highlight Group Banquet: Whole spit-roasted lamb & pilaf (Mish qengji në hell dhe pilaf)',
      'Budgeted £150 for the full 8-person feast',
    ],
    tips: 'Dec 4 is a Friday (winter weekday) — call +355 69 70 34 448 ahead to confirm your pre-order for 8 so the spit is prepared!',
  },
  {
    id: 'vlore',
    name: 'Vlorë Seafront',
    albanianName: 'Vlora — Lungomare Promenade',
    leg: 2,
    day: 2,
    time: '20:00',
    elevation: '5 m',
    elevationMeters: 5,
    driveTimeFromPrev: '1h 25m (85 km via SH4/A2)',
    type: 'city',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sea+%26+Sand+Hotel+Vlore+Albania',
    highlights: [
      'Sea & Sand Hotel confirmed (Dec 4–5, 2 rooms, £81, breakfast included)',
      'Confluence where the Adriatic and Ionian seas meet',
      'Relaxed evening walk along the palm-lined Lungomare seafront',
    ],
    tips: 'Message Sea & Sand Hotel in advance to confirm ~20:00 evening check-in and on-site parking for the Hyundai H1.',
  },
  {
    id: 'llogara',
    name: 'Llogara Pass',
    albanianName: 'Qafa e Llogarasë (1,043m)',
    leg: 3,
    day: 3,
    time: '10:30',
    elevation: '1,043 m',
    elevationMeters: 1043,
    driveTimeFromPrev: '45m (40 km via SH8)',
    type: 'pass',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Llogara+Pass+Albania',
    highlights: [
      'Cross one of Southern Europe’s most dramatic coastal passes in crisp morning daylight',
      'Summit panorama plunging from pine ridges down to the turquoise Ionian Sea',
      'Hot mountain sage tea (Çaj Mali) with honey & thick sheep yogurt with wild walnuts',
    ],
    tips: 'Much colder & windier at 1,043m (~3–8°C). Keep warm layers in cabin; if heavy fog or ice develops, the new Llogara Tunnel offers a fast 7-min bypass.',
  },
  {
    id: 'zvernec',
    name: 'Zvërnec Lagoon',
    albanianName: 'Manastiri i Zvërnecit',
    leg: 3,
    day: 3,
    time: '12:15',
    elevation: '2 m',
    elevationMeters: 2,
    driveTimeFromPrev: '50m (45 km via Vlorë)',
    type: 'lagoon',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Zvernec+Monastery+Vlore+Albania',
    highlights: [
      '280-meter wooden footbridge stretching across serene Narta Lagoon',
      '13th-century Byzantine St. Mary Monastery surrounded by coastal pines',
      'Optional Vlorë coastal seafood / grilled sea bass lunch before heading north',
    ],
    tips: 'Leave coastal area by ~14:00 to arrive in Tirana right around twilight (16:15–16:30).',
  },
  {
    id: 'tirana',
    name: 'Tirana Capital',
    albanianName: 'Tiranë (Vila Park & Blloku)',
    leg: 3,
    day: 3,
    time: '16:30',
    elevation: '110 m',
    elevationMeters: 110,
    driveTimeFromPrev: '2h 15m (150 km via A2/SH4)',
    type: 'city',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=AM+Apartment+Tirana+Vila+Park',
    highlights: [
      'AM Apartment Tirana confirmed (Dec 5–6, 2 rooms in Vila Park, £73, secure parking)',
      'Skanderbeg Square Christmas lights, winter funfair & holiday tree',
      'Pyramid of Tirana & vibrant Saturday night dinner in Blloku',
    ],
    tips: 'Park the van securely at AM Apartment and walk 15–20 min (or take cheap local taxis) into central Skanderbeg Square to avoid Saturday evening traffic.',
  },
  {
    id: 'kruje',
    name: 'Krujë & TIA Return',
    albanianName: 'Kalaja e Krujës & Pazari i Vjetër',
    leg: 4,
    day: 4,
    time: '11:00',
    elevation: '600 m',
    elevationMeters: 600,
    driveTimeFromPrev: '45m (35 km) + 30m to TIA',
    type: 'castle',
    googleMapsUrl: 'https://www.google.com/maps/dir/Tirana,+Albania/Kruje,+Albania/Tirana+International+Airport',
    highlights: [
      'Morning visit to Skanderbeg Citadel & panoramic walls before Sunday afternoon showers',
      '400-year-old Old Ottoman Bazaar: copper coffee pots, wool kilims & woodcrafts',
      'Petrol top-up + car wash before 22:00 cutoff • Ryanair RK8289 departs 22:50',
    ],
    tips: 'Return Hyundai H1 strictly BEFORE 22:00 to avoid €40 out-of-hours fee, washed (€5–€10 dirty penalty) and refueled with PETROL.',
  },
];

export const ITINERARY: DayItinerary[] = [
  {
    day: 1,
    date: 'Dec 3, 2026',
    weekday: 'Thursday',
    title: 'London STN to Berat',
    subtitle: '06:00 Takeoff, TIA Pickup, Berat Citadel & Chef Toska Halal Feast',
    hotel: 'Georgemishel Guest House, Berat (£74 • Confirmed)',
    breakfastIncluded: true,
    driveSummary: '~118 km • ~1h 45m via SH4',
    googleMapsLegUrl:
      'https://www.google.com/maps/dir/Tirana+International+Airport/Georgemishel+Guest+House,+Berat,+Albania',
    schedule: [
      {
        time: '03:00',
        activity: 'Arrive London Stansted (Short Stay Green Multi-Storey)',
        location: 'STN CM24 1PP',
        details:
          'ANPR entry opens at 03:00 AM (£88.99 paid). Drop bags and clear security ahead of 06:00 AM Ryanair departure.',
        iconType: 'car',
      },
      {
        time: '06:00',
        activity: 'Depart STN ➔ Land TIA (09:55 CET) on Ryanair RK8288',
        location: 'London Stansted ➔ Tirana TIA',
        details: '3 confirmed group bookings. Ensure everyone completes online check-in before leaving London.',
        iconType: 'plane',
      },
      {
        time: '10:00',
        activity: 'Collect Hyundai H1 8-Seater (Petrol) at Radius Desk',
        location: 'TIA Car Rental Center',
        details:
          '3 min walk from arrival exit (right of Tirana Airport Hotel). Pay €140 desk balance, present Visa/Mastercard credit card (€1,000 hold), passport, domestic licence & mandatory IDP. Video inspect & check snow chains.',
        iconType: 'van',
        note: 'Fuel is PETROL • Call +355 69 207 7335 if agent not visible',
      },
      {
        time: '11:00',
        activity: 'Scenic Highway Drive South to Berat',
        location: 'SH4 Highway (~118 km)',
        details: 'Smooth paved national road heading south past Lushnjë into central Albania.',
        iconType: 'car',
      },
      {
        time: '13:00',
        activity: 'Check into Georgemishel Guest House & Drop Bags',
        location: 'Mangalem Quarter, Berat',
        details:
          'Confirmed private stone guest house (£74, free breakfast & on-site parking). Narrow final ~150m lane — alert host Mishel of ETA.',
        iconType: 'bed',
      },
      {
        time: '14:00',
        activity: 'Berat Castle, 15th-Century King Mosque & Turkish Coffees',
        location: 'Kalaja e Beratit & Old Square',
        details:
          'Explore Berat’s hilltop fortress (~300 Lek) and historic Xhamia e Mbretit in crisp afternoon sun before 16:11 sunset, followed by Turkish coffees in the square.',
        iconType: 'castle',
      },
      {
        time: '16:30',
        activity: 'Dusk & Illuminated Gorica Bridge Stroll (Xhiro)',
        location: 'Gorica Bridge, Osum River',
        details:
          'Watch the lights glow across Berat’s thousand Ottoman windows along the riverside promenade.',
        iconType: 'camera',
      },
      {
        time: '19:00',
        activity: 'Authentic Feast at Wildor Restaurant by Chef Toska',
        location: 'Wildor Restaurant, Berat',
        details:
          'Halal-certified traditional Albanian dining prepared by Chef Toska — order signature Tavë Kosi (slow-baked lamb in tangy garlic yogurt).',
        iconType: 'utensils',
      },
    ],
  },
  {
    day: 2,
    date: 'Dec 4, 2026',
    weekday: 'Friday',
    title: 'Vjosa Valley, Bënja & Vlorë',
    subtitle: 'Thermal Canyon Springs, Tepelenë Spit-Roast & Sea & Sand Hotel',
    hotel: 'Sea & Sand Hotel, Vlorë (2 Rooms • £81 • Confirmed)',
    breakfastIncluded: true,
    driveSummary: '~248 km • ~5h 40m across 3 scenic legs',
    googleMapsLegUrl:
      'https://www.google.com/maps/dir/Berat,+Albania/Kelcyre,+Albania/Benja+Thermal+Baths,+Permet,+Albania/Uji+i+Ftohte,+Tepelene,+Albania/Sea+%26+Sand+Hotel,+Vlore,+Albania',
    schedule: [
      {
        time: '08:30',
        activity: 'Complimentary Hot Albanian Breakfast & Checkout',
        location: 'Georgemishel Guest House',
        details: 'Fresh honey, farm eggs, mountain feta, warm bread & tea (checkout before 11:00 AM).',
        iconType: 'coffee',
      },
      {
        time: '09:15',
        activity: 'Drive Berat ➔ Këlcyrë ➔ Bënja Thermal Baths',
        location: 'Via Këlcyrë & SH75 (~115 km, ~3h)',
        details:
          'Cross into the Vjosa River gorge. Stick strictly to paved routing through Këlcyrë (or Fier/Tepelenë SH4) rather than shortcuts.',
        iconType: 'car',
        note: 'Do NOT take unpaved SH74 / Osum Canyon track in the 8-seater van',
      },
      {
        time: '12:15',
        activity: 'Bënja Thermal Baths & Ottoman Stone Bridge',
        location: 'Llixhat e Bënjës, Përmet',
        details:
          'Stretch legs at the steaming natural sulfur pools tucked beside the arched 18th-century Ura e Kadiut stone bridge.',
        iconType: 'mountain',
      },
      {
        time: '13:45',
        activity: 'Përmet Bakery Stop & Vjosa Gorge Drive',
        location: 'Përmet ➔ Tepelenë (~48 km, ~1h 15m)',
        details:
          'Grab hot wood-fired byrek me spinaq and espresso before winding west beside the wild Vjosa River.',
        iconType: 'lunch',
      },
      {
        time: '16:30',
        activity: 'The Spit-Roast Feast at Uji i Ftohtë Tepelenë',
        location: 'Restorant Uji i Ftohtë Tepelenë',
        details:
          'Signature banquet above cascading cold springs: succulent whole lamb slow-roasted over olive embers with golden pilaf.',
        iconType: 'utensils',
        isSpecial: true,
        specialBadge: 'Highlight Dinner Feast',
        note: 'Confirm Friday pre-order ahead (+355 69 70 34 448): "8 persona, Mish qengji në hell dhe pilaf"',
      },
      {
        time: '18:30',
        activity: 'Evening Highway Drive to the Adriatic Coast',
        location: 'SH4 & A2 Motorway (~85 km, ~1h 25m)',
        details: 'Wide, well-paved highway run north-west through Fier straight into Vlorë.',
        iconType: 'car',
      },
      {
        time: '20:00',
        activity: 'Check into Sea & Sand Hotel (2 Rooms)',
        location: 'Vlorë Seafront',
        details:
          'Confirmed £81 stay for Night 2 with on-site parking & morning breakfast. Optional night walk along the Lungomare.',
        iconType: 'bed',
      },
    ],
  },
  {
    day: 3,
    date: 'Dec 5, 2026',
    weekday: 'Saturday',
    title: 'Llogara Pass & Tirana',
    subtitle: '1,043m Alpine Mountain Tea, Zvërnec Lagoon & Capital Christmas Lights',
    hotel: 'AM Apartment Tirana (2 Rooms • £73 • Confirmed)',
    breakfastIncluded: false,
    driveSummary: '~235 km • ~3h 50m total driving',
    googleMapsLegUrl:
      'https://www.google.com/maps/dir/Sea+%26+Sand+Hotel,+Vlore,+Albania/Llogara+Pass,+Albania/Zvernec+Monastery,+Vlore,+Albania/AM+Apartment+Tirana,+Tirana,+Albania',
    schedule: [
      {
        time: '08:30',
        activity: 'Hotel Breakfast Buffet & Coastal Departure',
        location: 'Sea & Sand Hotel, Vlorë',
        details: 'Fuel up by the sea before climbing the Ceraunian mountains in peak morning daylight.',
        iconType: 'coffee',
      },
      {
        time: '09:30',
        activity: 'Ascend Llogara Pass (1,043m Elevation)',
        location: 'SH8 Mountain Ridge (~40 km, ~45m)',
        details:
          'Sweep up the dramatic coastal pine switchbacks overlooking the Ionian Riviera. Use Llogara Tunnel (~7 min) on return or if mountain fog/ice hits.',
        iconType: 'mountain',
      },
      {
        time: '10:30',
        activity: 'Summit Lodge Stop: Hot Çaj Mali & Sheep Yogurt',
        location: 'Llogara National Park Summit',
        details:
          'Sip wild ironwort mountain tea (Çaj Mali) with raw honey and thick sheep yogurt drizzled with pine walnuts (~3–8°C crisp alpine air).',
        iconType: 'coffee',
      },
      {
        time: '12:15',
        activity: 'Zvërnec Monastery Island & Coastal Lunch',
        location: 'Narta Lagoon / Vlorë (~45 km)',
        details:
          'Walk the 280m wooden footbridge to the 13th-century pine-clad island monastery, then grab grilled Adriatic sea bass or calamari before heading north.',
        iconType: 'landmark',
      },
      {
        time: '14:15',
        activity: 'Motorway Cruise North to Tirana',
        location: 'A2 / SH4 / SH2 (~150 km, ~2h 15m)',
        details: 'Fast motorway journey arriving in Tirana around dusk.',
        iconType: 'car',
      },
      {
        time: '16:30',
        activity: 'Check into AM Apartment Tirana (2 Rooms, Vila Park)',
        location: 'Vila Park, Tirana',
        details:
          'Confirmed £73 stay with secure private parking. Leave the van parked and explore central Tirana on foot (~15–20 min walk).',
        iconType: 'bed',
        note: 'Check Booking.com if ~€86–€88 EUR cash is payable at check-in',
      },
      {
        time: '18:30',
        activity: 'Skanderbeg Square Holiday Lights & Blloku Dinner',
        location: 'Central Tirana & Blloku',
        details:
          'Take in the festive holiday tree, winter stalls, Pyramid of Tirana, and vibrant Saturday night dining in Blloku.',
        iconType: 'utensils',
      },
    ],
  },
  {
    day: 4,
    date: 'Dec 6, 2026',
    weekday: 'Sunday',
    title: 'Krujë Citadel & Return',
    subtitle: '400-Year-Old Bazaar Treasures, Final Feast & Flight Home to STN',
    hotel: 'Flight Home: Ryanair RK8289 (22:50 CET) ➔ STN (~00:55 GMT)',
    breakfastIncluded: false,
    driveSummary: '~55 km • ~1h 15m total driving',
    googleMapsLegUrl:
      'https://www.google.com/maps/dir/Tirana,+Albania/Kruje,+Albania/Tirana+International+Airport',
    schedule: [
      {
        time: '09:00',
        activity: 'Tirana Café Breakfast & Checkout',
        location: 'Tirana / Pazari i Ri',
        details: 'Fresh pastries, espresso, and final stroll (breakfast not included in Night 3 apartment stay).',
        iconType: 'coffee',
      },
      {
        time: '10:00',
        activity: 'Drive Up to Krujë Mountain Stronghold',
        location: 'Tirana ➔ Krujë (~35 km, ~45m)',
        details: 'Heading out mid-morning beats the forecast Sunday afternoon cooling & scattered showers.',
        iconType: 'car',
      },
      {
        time: '11:00',
        activity: 'Tour Skanderbeg Citadel & Fortress Walls',
        location: 'Kalaja e Krujës (600m)',
        details:
          'Explore the medieval fortress where Skanderbeg held off Ottoman sieges for 25 years, with sweeping coastal plain views.',
        iconType: 'castle',
      },
      {
        time: '12:30',
        activity: 'Antiquing in the 400-Year-Old Ottoman Bazaar',
        location: 'Pazari i Vjetër i Krujës',
        details:
          'Hunt for hand-hammered copper coffee pots, carved woodwork, mountain sage, and traditional woven kilim rugs (wooden shop stalls open until afternoon).',
        iconType: 'sparkles',
      },
      {
        time: '14:30',
        activity: 'Farewell Roadside Lunch: Sizzling Qofte & Baklava',
        location: 'Krujë Foothills / Tirana Road',
        details: 'Relaxed final group feast of grilled qofte meatballs, wood-fired byrek, and walnut baklava.',
        iconType: 'utensils',
      },
      {
        time: '19:30',
        activity: 'Wash Van, Refuel PETROL & Drop Off Before 22:00',
        location: 'TIA Airport Rental Center',
        details:
          'Quick exterior wash (€5–€10 dirty return fee) + top up PETROL to pickup level. Return keys to Radius BEFORE 22:00 to avoid the €40 out-of-hours fee.',
        iconType: 'van',
        note: 'Verify PETROL (not diesel!) & keep final fuel receipt',
      },
      {
        time: '22:50',
        activity: 'Ryanair RK8289 Home to London Stansted (STN)',
        location: 'TIA Departure Gate ➔ STN',
        details:
          'Lands Stansted ~00:55 GMT (Mon Dec 7). Exit Short Stay Green Multi-Storey (CM24 1PP) via ANPR well before 03:00 AM expiry!',
        iconType: 'plane',
      },
    ],
  },
];

export const DINING_POWER_ITEMS: DiningItem[] = [
  {
    id: 'tave-kosi',
    name: 'Tavë Kosi (Baked Lamb in Spiced Yogurt)',
    albanianName: 'Tavë Kosi Elbasani',
    costEur: 7.5,
    costGbp: 6.25,
    category: 'Main Dish',
    description: 'Slow-baked tender mountain lamb in garlic-herbed yogurt and rice with golden crust.',
  },
  {
    id: 'sea-bass',
    name: 'Whole Grilled Wild Adriatic Sea Bass',
    albanianName: 'Levrek në Zgarë',
    costEur: 11.0,
    costGbp: 9.17,
    category: 'Seafood',
    description: 'Caught fresh off Vlorë coast, grilled over olive charcoal with lemon, oregano, and olive oil.',
  },
  {
    id: 'calamari',
    name: 'Crispy Adriatic Calamari Platter',
    albanianName: 'Kallamar i Skuqur',
    costEur: 8.5,
    costGbp: 7.08,
    category: 'Seafood',
    description: 'Tender squid rings served with homemade garlic dipping sauce and sea-salted potato wedges.',
  },
  {
    id: 'byrek',
    name: 'Wood-Fired Spinach & Feta Byrek',
    albanianName: 'Byrek me Spinaq e Gjizë',
    costEur: 1.5,
    costGbp: 1.25,
    category: 'Bakery & Snack',
    description: 'Flaky layered pastry stuffed with local sheep feta and fresh wild spinach, baked golden hot.',
  },
  {
    id: 'qofte-platter',
    name: 'Sizzling Korça Meatballs (Qofte Platter)',
    albanianName: 'Qofte Tradicionale të Korçës',
    costEur: 5.0,
    costGbp: 4.17,
    category: 'Main Dish',
    description: 'Spiced minced beef & lamb patties grilled fresh with sweet onions, mustard, and flatbread.',
  },
  {
    id: 'mountain-tea',
    name: 'Wild Mountain Sage Tea (Çaj Mali)',
    albanianName: 'Çaj Mali me Mjaltë',
    costEur: 1.0,
    costGbp: 0.83,
    category: 'Drinks',
    description: 'Herbal ironwort hand-picked from high alpine crags, brewed hot with clover honey and lemon.',
  },
  {
    id: 'sheep-yogurt',
    name: 'Sheep Yogurt with Wild Pine Walnuts',
    albanianName: 'Kos Dele me Arra e Mjaltë',
    costEur: 2.0,
    costGbp: 1.67,
    category: 'Sweet',
    description: 'Creamy thick strained Llogara sheep yogurt topped with crushed walnuts and raw mountain honey.',
  },
  {
    id: 'korca-beer',
    name: 'Soft Drinks / Craft Birra Korça (Non-Driver)',
    albanianName: 'Birra Korça / Pije Freskuese',
    costEur: 1.8,
    costGbp: 1.5,
    category: 'Drinks',
    description: 'Fresh pressed juices, espresso, or crisp local Korça lager (drivers strictly 0.0% BAC).',
  },
  {
    id: 'trilece',
    name: 'Caramelized Three-Milk Cake (Trileçe)',
    albanianName: 'Trileçe Tradicionale',
    costEur: 2.0,
    costGbp: 1.67,
    category: 'Sweet',
    description: 'Albania’s beloved light sponge soaked in three milks and topped with warm golden caramel.',
  },
  {
    id: 'baklava',
    name: 'Crispy Layered Walnut Baklava',
    albanianName: 'Bakllava me Arra',
    costEur: 1.2,
    costGbp: 1.0,
    category: 'Sweet',
    description: 'Paper-thin filo pastry layered with toasted walnuts and fragrant orange blossom sugar syrup.',
  },
];

export const INITIAL_TRAVELER_SEATS: TravelerSeat[] = [
  {
    seatId: 'seat-1',
    row: 1,
    position: 'driver',
    travelerName: 'Zaid Abbasi',
    role: 'Operations & Finance Command (Lead Driver)',
    isClaimed: true,
    isLocked: true,
    notes: 'Car reservation G96389719, physical credit card for €1,000 hold, domestic licence + IDP.',
    checklist: { passport: true, warmLayers: true, hikingFootwear: true, appetite: true },
  },
  {
    seatId: 'seat-2',
    row: 1,
    position: 'passenger',
    travelerName: '',
    role: 'Chief Co-Pilot & Offline GPS Navigator',
    isClaimed: false,
    notes: 'Manages offline Google Maps (Këlcyrë safe route!) & weather/daylight pacing.',
    checklist: { passport: false, warmLayers: false, hikingFootwear: false, appetite: true },
  },
  {
    seatId: 'seat-3',
    row: 2,
    position: 'left',
    travelerName: '',
    role: 'Master DJ & Balkan Soundtracks',
    isClaimed: false,
    notes: 'Manages Bluetooth audio: curated roadtrip playlists & pass energy.',
    checklist: { passport: false, warmLayers: false, hikingFootwear: false, appetite: true },
  },
  {
    seatId: 'seat-4',
    row: 2,
    position: 'center',
    travelerName: '',
    role: 'Byrek & Roadside Snack Logistics Specialist',
    isClaimed: false,
    notes: 'Secures hot wood-fired byrek, Turkish coffees, and hydration at pitstops.',
    checklist: { passport: false, warmLayers: false, hikingFootwear: false, appetite: true },
  },
  {
    seatId: 'seat-5',
    row: 2,
    position: 'right',
    travelerName: '',
    role: 'Head of Photography & Drone Operations',
    isClaimed: false,
    notes: 'Captures footage at Berat, Bënja thermal bridge, Llogara Pass & Krujë fortress.',
    checklist: { passport: false, warmLayers: false, hikingFootwear: false, appetite: true },
  },
  {
    seatId: 'seat-6',
    row: 3,
    position: 'left',
    travelerName: '',
    role: 'Albanian Language & Local Bargainer',
    isClaimed: false,
    notes: 'Handles Krujë bazaar haggling and secures the best family tavern tables.',
    checklist: { passport: false, warmLayers: false, hikingFootwear: false, appetite: true },
  },
  {
    seatId: 'seat-7',
    row: 3,
    position: 'center',
    travelerName: '',
    role: 'Treasurer & Receipt Scribe',
    isClaimed: false,
    notes: 'Tracks shared cash pool, Lek/Euro receipts, petrol top-ups & hotel balances.',
    checklist: { passport: false, warmLayers: false, hikingFootwear: false, appetite: true },
  },
  {
    seatId: 'seat-8',
    row: 3,
    position: 'right',
    travelerName: '',
    role: 'Feast Coordinator & Hype Commander',
    isClaimed: false,
    notes: 'Coordinates Uji i Ftohtë Friday pre-order, dinner energy & Blloku evening plans.',
    checklist: { passport: false, warmLayers: false, hikingFootwear: false, appetite: true },
  },
];

export const ALBANIAN_PHRASES = [
  { phrase: 'Përshëndetje', phonetic: 'pehr-shehn-DEHT-yeh', english: 'Hello' },
  { phrase: 'Faleminderit', phonetic: 'fah-lehm-meen-deh-REET', english: 'Thank you' },
  { phrase: 'Gëzuar!', phonetic: 'geh-ZOO-ar!', english: 'Cheers! (To your health)' },
  { phrase: 'Mirëdita', phonetic: 'meer-DEE-tah', english: 'Good afternoon' },
  { phrase: 'Sa kushton?', phonetic: 'sah koosh-TON?', english: 'How much does it cost?' },
  { phrase: 'Faturën, ju lutem', phonetic: 'fah-TOO-ruhn yoo LOO-tehm', english: 'The bill, please' },
  { phrase: 'Shumë e shijshme!', phonetic: 'SHOO-muh eh SHEEY-shmeh!', english: 'Delicious!' },
  { phrase: 'Benzinë, ju lutem', phonetic: 'behn-ZEEN yoo LOO-tehm', english: 'Petrol (not diesel!), please' },
];
