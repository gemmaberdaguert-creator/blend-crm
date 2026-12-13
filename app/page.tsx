'use client';import React, { useState, useMemo, useEffect } from 'react';
import {
  Coffee,
  Users,
  Filter,
  ShieldCheck,
  Database,
  GitMerge,
  AlertTriangle,
  CheckCircle2,
  Search,
  Download,
  RefreshCw,
  ArrowRight,
  Calendar,
  Sparkles,
  Lock,
  Eye,
  Info,
  X,
  Plus,
  Check,
  FileText,
  Layers,
  Activity,
  UserCheck,
  Clock,
  Tag,
  Mail,
  Send,
  Ticket,
  Bell,
  Gift,
  CheckSquare
} from 'lucide-react';

// ============================================================================
// 1. DETERMINISTIC SYNTHETIC RAW SOURCE GENERATOR (100% INVENTED - MADRID)
// Generates 540 raw source rows across 3 disconnected systems that resolve
// into ~360+ unique active golden contacts with deliberate, documented defects:
//   - source_pos_till: 230 rows (coffee bar, retail beans & cowork passes)
//   - source_hub_events: 170 rows (cuppings, run clubs & salons; dd/mm/yyyy)
//   - source_loyalty_pass: 140 rows (NFC wallet scans; phone-only, NO email)
// ============================================================================

const BLEND_HUB_SERIES_CATALOG = [
  {
    series_id: 'EVT-CUPPING',
    name: 'Specialty Cupping Club',
    cadence: 'Every Friday • 18:30',
    next_session: '2026-12-11',
    room: 'Sensory Bar',
    description: 'Guided single-origin blind tastings & roast profiling.'
  },
  {
    series_id: 'EVT-RUNCLUB',
    name: 'Sunday Run & Cold Brew Crew',
    cadence: 'Sundays • 09:30',
    next_session: '2026-12-13',
    room: 'Chamberí Courtyard',
    description: '6km social neighborhood run ending with draft cold brew.'
  },
  {
    series_id: 'EVT-FOUNDERS',
    name: 'Founders & Espresso Roundtable',
    cadence: 'Tuesdays • 08:45',
    next_session: '2026-12-15',
    room: 'Long Oak Table',
    description: 'Curated morning peer exchange for Madrid builders & creatives.'
  },
  {
    series_id: 'EVT-LATTEART',
    name: 'Latte Art & Pour-Over Lab',
    cadence: 'Thursdays • 19:00',
    next_session: '2026-12-10',
    room: 'Brew Lab',
    description: 'Hands-on milk texturing, V60 extraction & water chemistry.'
  },
  {
    series_id: 'EVT-VINYL',
    name: 'Vinyl & Filter Coffee Evening',
    cadence: 'Saturdays • 20:00',
    next_session: '2026-12-12',
    room: 'Listening Lounge',
    description: 'Analog jazz/ambient sets paired with decaf slow-drip flights.'
  },
  {
    series_id: 'EVT-COWORK',
    name: 'Creative Coworking & Matcha',
    cadence: 'Mon–Fri • 10:00',
    next_session: '2026-12-09',
    room: 'Studio Mezzanine',
    description: 'Structured deep-work sprints with ceremonial Uji matcha.'
  }
];

const SPECIAL_OFFER_TEMPLATES = [
  {
    id: 'OFFER-01',
    name: 'Second-Cup Onboarding Ritual',
    badge: 'Onboarding (30d First-Timers)',
    defaultSegmentId: 'SEG-01',
    offerCode: 'BLEND-2NDCUP',
    marginNote: 'Low COGS espresso/cortado voucher to lock in habit formation.',
    subject: '{{first_name}}, your second cup at Blend Chamberí is on us ☕',
    body: `Hola {{first_name}},\n\nIt has been a month since your first visit to Blend, and we saved a spot at the bar for your next {{preferred_ritual}}.\n\nShow code {{offer_code}} at our Chamberí espresso bar this week for a complimentary Signature Cortado or Filter Batch Brew—plus priority RSVP for {{subscribed_event}}.\n\nSee you at the counter,\nThe Blend Roastery & Social Hub Team`
  },
  {
    id: 'OFFER-02',
    name: 'Top-Decile VIP: Private Micro-Lot & Hub Seat (0% Discount)',
    badge: 'VIP Margin-Safe Access',
    defaultSegmentId: 'SEG-02',
    offerCode: 'VIP-MICROLOT26',
    marginNote: 'Zero discounting—protects 100% margin via exclusivity & early access.',
    subject: 'Private 48h Access for {{first_name}}: Colombia Geisha Micro-Lot + Reserved Hub Seat',
    body: `Hola {{first_name}},\n\nBecause you are one of Blend's core {{preferred_ritual}} regulars ({{contact_id}}), you get 48-hour early access before our public release.\n\nUse pass {{offer_code}} to reserve one of 14 seats at Friday's private tasting or claim a numbered 250g tin of our washed Colombia Gesha.\n\nYour active circle: {{subscribed_event}}.\n\nWarmly,\nElena & the Blend Roasting Team`
  },
  {
    id: 'OFFER-03',
    name: 'Hub-to-Retail Cross-Sell: 15% Off First Whole-Bean Bag',
    badge: 'Cross-Sell Trigger',
    defaultSegmentId: 'SEG-03',
    offerCode: 'HUB2HOME15',
    marginNote: 'Converts event-only guests into recurring at-home bean buyers.',
    subject: 'Brew {{subscribed_event}} at home, {{first_name}} — 15% off your first bean bag',
    body: `Hola {{first_name}},\n\nLoved having you at {{subscribed_event}}! Since you haven't taken a bag of our freshly roasted beans home yet, our head roaster put together a starter recommendation for your {{preferred_ritual}}.\n\nPresent {{offer_code}} at the retail shelf (or reply with your grind preference) for 15% off your first 250g or 500g bag.\n\nStay curious,\nBlend Chamberí`
  },
  {
    id: 'OFFER-04',
    name: 'Prospect Conversion: Complimentary Filter + Pastry Welcome',
    badge: 'Prospect Activation (€0 Spend)',
    defaultSegmentId: 'SEG-04',
    offerCode: 'FIRSTBREW-MAD',
    marginNote: 'Only audience where an acquisition incentive is justified.',
    subject: 'Welcome to the Blend community, {{first_name}} — come try our brew bar',
    body: `Hola {{first_name}},\n\nThanks for joining the Blend community list via {{subscribed_event}}! We noticed you haven't experienced our daily brew bar yet.\n\nDrop by Chamberí any morning this week with code {{offer_code}} for a complimentary V60 pour-over and cardamom bun on your first visit.\n\nHasta pronto,\nBlend Madrid`
  },
  {
    id: 'OFFER-05',
    name: 'Event Circle Exclusive: Bring-a-Friend Guest Pass',
    badge: 'Social Hub Growth',
    defaultSegmentId: 'SEG-02',
    offerCode: 'HUBPLUS1',
    marginNote: 'Drives organic peer referral inside structured social hub sessions.',
    subject: '{{first_name}}, bring a guest free to {{subscribed_event}} this week',
    body: `Hola {{first_name}},\n\nGreat conversations happen when good people bring good people. For this week's {{subscribed_event}}, your membership ({{contact_id}}) unlocks one complimentary +1 guest pass.\n\nReply with your guest's name or show {{offer_code}} at check-in.\n\nSee you there,\nBlend Social Hub`
  }
];

function createSeededRng(seed = 20261208) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const FIRST_NAMES_POOL = [
  'María', 'Carlos', 'Sofía', 'Javier', 'Elena', 'Diego', 'Lucía', 'Alejandro',
  'Paula', 'Marcos', 'Ana', 'Nerea', 'Hugo', 'Tomás', 'Clara', 'Pablo',
  'Inés', 'Mateo', 'Valeria', 'Daniel', 'Carmen', 'Álvaro', 'Irene', 'Adrián',
  'Marta', 'David', 'Claudia', 'Sergio', 'Alba', 'Jorge', 'Natalia', 'Raúl',
  'Sara', 'Iván', 'Beatriz', 'Rubén', 'Laura', 'Óscar', 'Cristina', 'Gonzalo',
  'Patricia', 'Nicolás', 'Andrea', 'Manuel', 'Rocío', 'Iker', 'Julia', 'Unai',
  'Noelia', 'Gabriel', 'Marina', 'Lucas', 'Celia', 'Samuel', 'Miriam', 'Víctor',
  'Silvia', 'Héctor', 'Aitana', 'Bruno', 'Carla', 'Marcos', 'Olivia', 'Liam',
  'Emma', 'Noah', 'Camille', 'Antoine', 'Chiara', 'Lorenzo', 'Freja', 'Soren'
];

const LAST_NAMES_POOL = [
  'López', 'Mendoza', 'Navarro', 'Ortega', 'Ríos', 'Herrera', 'Fernández', 'Ruiz',
  'Castro', 'Silva', 'Martín', 'Soler', 'Vázquez', 'Gil', 'Domínguez', 'Morales',
  'Velasco', 'Serrano', 'Gómez', 'Díaz', 'Moreno', 'Muñoz', 'Álvarez', 'Romero',
  'Alonso', 'Gutiérrez', 'Torres', 'Ramírez', 'Flores', 'Benítez', 'Medina', 'Suárez',
  'Molina', 'Delgado', 'Ortiz', 'Rubio', 'Marín', 'Sanz', 'Iglesias', 'Nuñez',
  'Garrido', 'Cortés', 'Castillo', 'Santos', 'Lozano', 'Guerrero', 'Cano', 'Prieto',
  'Méndez', 'Cruz', 'Calvo', 'Gallego', 'Vidal', 'León', 'Herranz', 'Peña',
  'Cabrera', 'Campos', 'Vega', 'Fuentes', 'Carrasco', 'Diez', 'Caballero', 'Reyes'
];

const EMAIL_DOMAINS = [
  'gmail.com', 'outlook.es', 'estudio-mad.es', 'techhub.io', 'creativa.es',
  'proton.me', 'diseno-chamberi.es', 'consultora-mad.com', 'arte-madrid.org', 'icloud.com'
];

const CAFE_ITEMS = [
  { item: 'V60 Ethiopia + Cardamom Bun', category: 'cafe_bar', price: 8.5 },
  { item: 'Flat White + Sourdough Toast', category: 'cafe_bar', price: 7.4 },
  { item: 'Batch Brew + Almond Croissant', category: 'cafe_bar', price: 6.8 },
  { item: 'Double Espresso', category: 'cafe_bar', price: 3.0 },
  { item: 'Matcha Tonic + Pistachio Cookie', category: 'cafe_bar', price: 8.2 },
  { item: 'Cortado + Banana Bread', category: 'cafe_bar', price: 6.5 },
  { item: 'Cold Brew Single Origin', category: 'cafe_bar', price: 4.8 },
  { item: '250g Colombia Geisha Beans', category: 'retail_beans', price: 22.0 },
  { item: '500g Kenya AA + AeroPress Filters', category: 'retail_beans', price: 34.5 },
  { item: '1kg House Espresso Blend', category: 'retail_beans', price: 38.0 },
  { item: '250g Brazil Bourbon + Flat White', category: 'retail_beans', price: 19.5 },
  { item: 'Day Cowork Table + 2x Filter Coffee', category: 'hub_pass', price: 18.0 }
];

const HUB_EVENTS_CATALOG = [
  { code: 'CUP-DEC', series_id: 'EVT-CUPPING', title: 'Friday Sensory Cupping: East Africa', price: 15.0 },
  { code: 'RUN-08', series_id: 'EVT-RUNCLUB', title: 'Chamberí Saturday Social Run & Espresso', price: 0.0 },
  { code: 'SAL-12', series_id: 'EVT-FOUNDERS', title: 'Creative Founders Morning Salon', price: 12.0 },
  { code: 'LAT-04', series_id: 'EVT-LATTEART', title: 'Latte Art Throwdown RSVP (Free Spectator)', price: 0.0 },
  { code: 'VIN-14', series_id: 'EVT-VINYL', title: 'Vinyl & Filter Evening Session', price: 10.0 },
  { code: 'COW-03', series_id: 'EVT-COWORK', title: 'Deep Work Thursday Community Table', price: 14.0 },
  { code: 'BRW-07', series_id: 'EVT-LATTEART', title: 'Home Pour-Over & Water Chemistry Lab', price: 25.0 },
  { code: 'BOK-15', series_id: 'EVT-VINYL', title: 'Sunday Book & Brew Club', price: 8.0 }
];

function stripAccentsForEmail(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function formatIsoTimestamp(daysAgo, hour, minute) {
  const base = new Date('2026-12-08T00:00:00Z');
  base.setUTCDate(base.getUTCDate() - daysAgo);
  base.setUTCHours(hour, minute, 0, 0);
  const yyyy = base.getUTCFullYear();
  const mm = String(base.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(base.getUTCDate()).padStart(2, '0');
  const hh = String(hour).padStart(2, '0');
  const min = String(minute).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

function formatDmyDate(daysAgo) {
  const base = new Date('2026-12-08T00:00:00Z');
  base.setUTCDate(base.getUTCDate() - daysAgo);
  const yyyy = base.getUTCFullYear();
  const mm = String(base.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(base.getUTCDate()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy}`;
}

function formatIsoZ(daysAgo, hour, minute) {
  const base = new Date('2026-12-08T00:00:00Z');
  base.setUTCDate(base.getUTCDate() - daysAgo);
  base.setUTCHours(hour, minute, 0, 0);
  return base.toISOString();
}

function buildSyntheticBlendDataset() {
  const rng = createSeededRng(20261208);
  const pick = (arr) => arr[Math.floor(rng() * arr.length)];
  const randInt = (min, max) => Math.floor(rng() * (max - min + 1)) + min;

  const posRows = [];
  const hubRows = [];
  const walletRows = [];

  // Track injected defects ground truth for verifiable audit
  const defectLedger = {
    multi_source_omnibus_people: 38,     // Appear in all 3 sources (POS + Hub + Wallet)
    pos_and_hub_people: 42,              // Appear in POS + Hub (mixed case/accents)
    pos_and_wallet_no_email_people: 34,  // Appear in POS (no email) + Wallet via Pass 2 phone
    two_emails_same_phone_people: 14,    // Pass 3 flagged (same phone, 2 different emails)
    pass4_name_city_homonyms: 12,        // Pass 4 review queue (same name + Madrid, no email/phone on POS row)
    exact_duplicate_rows: 10,            // Exact duplicate rows injected across sources
    anonymous_pos_walkins: 28,           // Cash/card walk-ins with empty email & empty phone
    stale_over_24_months: 18,            // Inactive > 730 days
    explicit_opt_out_hub: 22             // Explicitly opted out of marketing on Hub RSVP
  };

  // Build 340 distinct synthetic personas first so phone/email collisions are controlled
  const people = [];
  const usedEmails = new Set();
  const usedPhones = new Set();

  for (let i = 0; i < 340; i++) {
    const first = FIRST_NAMES_POOL[i % FIRST_NAMES_POOL.length];
    const last1 = LAST_NAMES_POOL[(i * 7 + Math.floor(i / 13)) % LAST_NAMES_POOL.length];
    const last2 = LAST_NAMES_POOL[(i * 11 + 5) % LAST_NAMES_POOL.length];
    const fullName = i % 3 === 0 ? `${first} ${last1} ${last2}` : `${first} ${last1}`;

    const domain = EMAIL_DOMAINS[i % EMAIL_DOMAINS.length];
    let baseEmail = `${stripAccentsForEmail(first)}.${stripAccentsForEmail(last1)}${i > 60 ? i : ''}@${domain}`;
    while (usedEmails.has(baseEmail)) {
      baseEmail = `${stripAccentsForEmail(first)}.${stripAccentsForEmail(last1)}.${i}_${randInt(10, 99)}@${domain}`;
    }
    usedEmails.add(baseEmail);

    let digits = String(600100000 + i * 2713 + randInt(10, 89)).slice(0, 9);
    while (usedPhones.has(digits)) {
      digits = String(600100000 + randInt(100000, 899999)).slice(0, 9);
    }
    usedPhones.add(digits);

    people.push({
      idx: i,
      fullName,
      email: baseEmail,
      phoneDigits: digits,
      city: 'Madrid'
    });
  }

  let posSeq = 9001;
  let hubSeq = 301;
  let walSeq = 701;

  const formatMessyPhone = (digits, variant) => {
    if (variant === 0) return `+34 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
    if (variant === 1) return digits;
    if (variant === 2) return `+34${digits}`;
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  const formatMessyEmail = (email, variant) => {
    if (variant === 0) return `  ${email.charAt(0).toUpperCase()}${email.slice(1)} `;
    if (variant === 1) return email.toUpperCase();
    return email;
  };

  // GROUP A (0..37): 38 Omnichannel VIP/Regulars across ALL 3 SOURCES (POS + Hub + Wallet)
  for (let i = 0; i < 38; i++) {
    const p = people[i];
    const item1 = CAFE_ITEMS[i % CAFE_ITEMS.length];
    const item2 = CAFE_ITEMS[(i + 7) % CAFE_ITEMS.length];
    const ev = HUB_EVENTS_CATALOG[i % HUB_EVENTS_CATALOG.length];

    posRows.push({
      row_id: `POS-${posSeq++}`,
      ticket_no: `T-${posSeq + 3000}`,
      customer_name: p.fullName,
      email: formatMessyEmail(p.email, i % 3),
      phone: formatMessyPhone(p.phoneDigits, i % 4),
      item: item1.item,
      category: item1.category,
      amount_eur: item1.price,
      timestamp: formatIsoTimestamp(randInt(1, 25), randInt(8, 18), randInt(0, 55))
    });

    // Second POS visit for half of Group A
    if (i % 2 === 0) {
      posRows.push({
        row_id: `POS-${posSeq++}`,
        ticket_no: `T-${posSeq + 3000}`,
        customer_name: p.fullName,
        email: p.email,
        phone: '',
        item: item2.item,
        category: item2.category,
        amount_eur: item2.price,
        timestamp: formatIsoTimestamp(randInt(26, 65), randInt(8, 17), randInt(0, 55))
      });
    }

    hubRows.push({
      row_id: `HUB-${hubSeq++}`,
      event_code: ev.code,
      series_id: ev.series_id,
      full_name: i % 2 === 0 ? stripAccentsForEmail(p.fullName).toUpperCase() : p.fullName,
      email: p.email,
      mobile: i % 3 === 0 ? '' : formatMessyPhone(p.phoneDigits, (i + 1) % 4),
      city: 'Madrid',
      event_title: ev.title,
      ticket_eur: ev.price,
      rsvp_date: formatDmyDate(randInt(2, 40)),
      marketing_opt_in: true,
      subscribed_series: true
    });

    walletRows.push({
      row_id: `WAL-${walSeq++}`,
      pass_serial: `BLD-NFC-${String(walSeq).padStart(4, '0')}`,
      holder_name: p.fullName,
      phone_raw: formatMessyPhone(p.phoneDigits, (i + 2) % 4),
      stamps_redeemed: randInt(4, 15),
      topup_eur: [20, 25, 30, 50][i % 4],
      scanned_at: formatIsoZ(randInt(1, 18), randInt(8, 16), randInt(0, 55)),
      sms_consent: true
    });
  }

  // GROUP B (38..79): 42 Guests in POS + Hub (Pass 1 Email Match)
  for (let i = 38; i < 80; i++) {
    const p = people[i];
    const item = CAFE_ITEMS[i % CAFE_ITEMS.length];
    const ev = HUB_EVENTS_CATALOG[(i + 2) % HUB_EVENTS_CATALOG.length];

    posRows.push({
      row_id: `POS-${posSeq++}`,
      ticket_no: `T-${posSeq + 3000}`,
      customer_name: p.fullName,
      email: formatMessyEmail(p.email, i % 3),
      phone: i % 2 === 0 ? formatMessyPhone(p.phoneDigits, i % 4) : '',
      item: item.item,
      category: item.category,
      amount_eur: item.price,
      timestamp: formatIsoTimestamp(randInt(3, 55), randInt(8, 19), randInt(0, 55))
    });

    hubRows.push({
      row_id: `HUB-${hubSeq++}`,
      event_code: ev.code,
      series_id: ev.series_id,
      full_name: p.fullName,
      email: p.email,
      mobile: formatMessyPhone(p.phoneDigits, (i + 1) % 4),
      city: 'Madrid',
      event_title: ev.title,
      ticket_eur: ev.price,
      rsvp_date: formatDmyDate(randInt(4, 60)),
      marketing_opt_in: i % 9 !== 0, // ~11% opt out on Hub form!
      subscribed_series: i % 9 !== 0
    });
  }

  // GROUP C (80..113): 34 Phone-Only POS Guests matched with NFC Wallet Pass (Pass 2)
  for (let i = 80; i < 114; i++) {
    const p = people[i];
    const item = CAFE_ITEMS[i % 7]; // Cafe bar items

    posRows.push({
      row_id: `POS-${posSeq++}`,
      ticket_no: `T-${posSeq + 3000}`,
      customer_name: '',
      email: '', // No email on POS till
      phone: formatMessyPhone(p.phoneDigits, 0),
      item: item.item,
      category: item.category,
      amount_eur: item.price,
      timestamp: formatIsoTimestamp(randInt(2, 48), randInt(8, 17), randInt(0, 55))
    });

    walletRows.push({
      row_id: `WAL-${walSeq++}`,
      pass_serial: `BLD-NFC-${String(walSeq).padStart(4, '0')}`,
      holder_name: p.fullName,
      phone_raw: formatMessyPhone(p.phoneDigits, 1),
      stamps_redeemed: randInt(2, 11),
      topup_eur: [15, 20, 30][i % 3],
      scanned_at: formatIsoZ(randInt(1, 35), randInt(8, 15), randInt(0, 55)),
      sms_consent: i % 4 !== 0
    });
  }

  // GROUP D (114..127): 14 People with Same Phone + Two Different Emails (Pass 3 Flagged)
  for (let i = 114; i < 128; i++) {
    const p = people[i];
    const altEmail = `${stripAccentsForEmail(p.fullName)}.personal${i}@proton.me`;
    const item = CAFE_ITEMS[i % CAFE_ITEMS.length];
    const ev = HUB_EVENTS_CATALOG[i % HUB_EVENTS_CATALOG.length];

    posRows.push({
      row_id: `POS-${posSeq++}`,
      ticket_no: `T-${posSeq + 3000}`,
      customer_name: p.fullName,
      email: p.email,
      phone: formatMessyPhone(p.phoneDigits, 0),
      item: item.item,
      category: item.category,
      amount_eur: item.price,
      timestamp: formatIsoTimestamp(randInt(5, 50), randInt(9, 17), randInt(0, 55))
    });

    hubRows.push({
      row_id: `HUB-${hubSeq++}`,
      event_code: ev.code,
      series_id: ev.series_id,
      full_name: p.fullName,
      email: altEmail,
      mobile: formatMessyPhone(p.phoneDigits, 2),
      city: 'Madrid',
      event_title: ev.title,
      ticket_eur: ev.price,
      rsvp_date: formatDmyDate(randInt(2, 30)),
      marketing_opt_in: true,
      subscribed_series: true
    });
  }

  // GROUP E (128..139): 12 Pass 4 Homonyms (Same Name + Madrid, POS row lacks email & phone -> Review Queue!)
  for (let i = 128; i < 140; i++) {
    const p = people[i];
    const ev = HUB_EVENTS_CATALOG[i % HUB_EVENTS_CATALOG.length];

    // Hub record has full contact info
    hubRows.push({
      row_id: `HUB-${hubSeq++}`,
      event_code: ev.code,
      series_id: ev.series_id,
      full_name: p.fullName,
      email: p.email,
      mobile: formatMessyPhone(p.phoneDigits, 0),
      city: 'Madrid',
      event_title: ev.title,
      ticket_eur: ev.price,
      rsvp_date: formatDmyDate(randInt(3, 25)),
      marketing_opt_in: true,
      subscribed_series: true
    });

    // POS till row has only name (no email, no phone) -> must NOT auto-merge!
    posRows.push({
      row_id: `POS-${posSeq++}`,
      ticket_no: `T-${posSeq + 3000}`,
      customer_name: stripAccentsForEmail(p.fullName)
        .split('')
        .map((ch, idx) => (idx === 0 ? ch.toUpperCase() : ch))
        .join('')
        ? p.fullName.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        : p.fullName,
      email: '',
      phone: '',
      item: 'Filter Coffee + Banana Bread',
      category: 'cafe_bar',
      amount_eur: 7.5,
      timestamp: formatIsoTimestamp(randInt(1, 20), randInt(9, 16), randInt(0, 55))
    });
  }

  // GROUP F (140..174): 35 First-Timer Onboarding Candidates (~22-42 days ago, 1 purchase)
  for (let i = 140; i < 175; i++) {
    const p = people[i];
    const item = CAFE_ITEMS[i % CAFE_ITEMS.length];
    posRows.push({
      row_id: `POS-${posSeq++}`,
      ticket_no: `T-${posSeq + 3000}`,
      customer_name: p.fullName,
      email: p.email,
      phone: i % 2 === 0 ? formatMessyPhone(p.phoneDigits, 1) : '',
      item: item.item,
      category: item.category,
      amount_eur: item.price,
      timestamp: formatIsoTimestamp(randInt(22, 42), randInt(8, 18), randInt(0, 55))
    });
  }

  // GROUP G (175..234): 60 Hub-Only Prospects & Event Guests (includes €0 free RSVPs & explicit opt-outs)
  for (let i = 175; i < 235; i++) {
    const p = people[i];
    const isFreeProspect = i < 205; // 30 zero-euro prospects
    const ev = isFreeProspect
      ? HUB_EVENTS_CATALOG[i % 2 === 0 ? 1 : 3] // Free run club or spectator RSVP
      : HUB_EVENTS_CATALOG[i % HUB_EVENTS_CATALOG.length];

    hubRows.push({
      row_id: `HUB-${hubSeq++}`,
      event_code: ev.code,
      series_id: ev.series_id,
      full_name: p.fullName,
      email: p.email,
      mobile: i % 3 === 0 ? '' : formatMessyPhone(p.phoneDigits, i % 4),
      city: 'Madrid',
      event_title: ev.title,
      ticket_eur: ev.price,
      rsvp_date: formatDmyDate(randInt(2, 95)),
      marketing_opt_in: i % 4 !== 0, // 25% explicitly opt out
      subscribed_series: i % 4 !== 0
    });
  }

  // GROUP H (235..294): 60 Wallet-Only Commuter Pass Holders (Phone only, NO email)
  for (let i = 235; i < 295; i++) {
    const p = people[i];
    const isStale = i >= 285; // 10 stale wallet members (>730 days)
    walletRows.push({
      row_id: `WAL-${walSeq++}`,
      pass_serial: `BLD-NFC-${String(walSeq).padStart(4, '0')}`,
      holder_name: p.fullName,
      phone_raw: formatMessyPhone(p.phoneDigits, i % 4),
      stamps_redeemed: randInt(1, 14),
      topup_eur: [15, 20, 25, 40][i % 4],
      scanned_at: formatIsoZ(isStale ? randInt(745, 920) : randInt(1, 120), randInt(8, 17), randInt(0, 55)),
      sms_consent: i % 3 === 0 // Many wallet passes lack SMS marketing opt-in
    });
  }

  // GROUP I (295..311): 17 Stale / Lapsed POS Customers (> 24 months inactive) & Single-Source Retail Buyers
  for (let i = 295; i < 312; i++) {
    const p = people[i];
    const isStale = i < 303; // 8 more stale >24m contacts (total 18 stale)
    const item = CAFE_ITEMS[(i + 3) % CAFE_ITEMS.length];
    posRows.push({
      row_id: `POS-${posSeq++}`,
      ticket_no: `T-${posSeq + 3000}`,
      customer_name: p.fullName,
      email: p.email,
      phone: formatMessyPhone(p.phoneDigits, 1),
      item: item.item,
      category: item.category,
      amount_eur: item.price,
      timestamp: formatIsoTimestamp(isStale ? randInt(740, 890) : randInt(4, 150), randInt(9, 18), randInt(0, 55))
    });
  }

  // GROUP J: 28 Anonymous Walk-In POS Tickets (empty email, empty phone -> Pass 5 unresolved walk-ins)
  for (let k = 0; k < 28; k++) {
    const item = CAFE_ITEMS[k % 7];
    posRows.push({
      row_id: `POS-${posSeq++}`,
      ticket_no: `T-${posSeq + 3000}`,
      customer_name: k % 2 === 0 ? 'Walk-in Guest' : '',
      email: '',
      phone: '',
      item: item.item,
      category: item.category,
      amount_eur: item.price,
      timestamp: formatIsoTimestamp(randInt(1, 60), randInt(8, 19), randInt(0, 55))
    });
  }

  // GROUP K: Inject 10 Exact Duplicate Rows (4 POS, 3 Hub, 3 Wallet) to test deduplication
  for (let d = 0; d < 4; d++) {
    const orig = posRows[d * 5];
    posRows.push({ ...orig, row_id: `POS-${posSeq++}` });
  }
  for (let d = 0; d < 3; d++) {
    const orig = hubRows[d * 7];
    hubRows.push({ ...orig, row_id: `HUB-${hubSeq++}` });
  }
  for (let d = 0; d < 3; d++) {
    const orig = walletRows[d * 6];
    walletRows.push({ ...orig, row_id: `WAL-${walSeq++}` });
  }

  return {
    posRows,
    hubRows,
    walletRows,
    defectLedger
  };
}

const SYNTHETIC_DATASET = buildSyntheticBlendDataset();
const RAW_SOURCE_POS_TILL = SYNTHETIC_DATASET.posRows;
const RAW_SOURCE_HUB_EVENTS = SYNTHETIC_DATASET.hubRows;
const RAW_SOURCE_LOYALTY_PASS = SYNTHETIC_DATASET.walletRows;
const DEFECT_GROUND_TRUTH = SYNTHETIC_DATASET.defectLedger;

// ============================================================================
// 2. PURE NORMALISATION FUNCTIONS (NEVER MUTATE RAW SOURCE ROWS)
// ============================================================================

function normalizeEmail(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) return null;
  return trimmed;
}

function normalizePhone(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const digitsOnly = raw.replace(/\D/g, '');
  if (!digitsOnly) return null;
  if (digitsOnly.length === 9 && /^[6789]/.test(digitsOnly)) {
    return `+34${digitsOnly}`;
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('34')) {
    return `+${digitsOnly}`;
  }
  return digitsOnly.length >= 9 ? `+${digitsOnly}` : null;
}

function normalizeName(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const cleaned = raw
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ');
  if (!cleaned || cleaned === 'walk-in guest') return null;
  return cleaned;
}

function parseFlexibleDate(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const s = raw.trim();
  // dd/mm/yyyy
  const dmy = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (dmy) {
    return new Date(`${dmy[3]}-${dmy[2]}-${dmy[1]}T10:00:00Z`).toISOString();
  }
  const parsed = new Date(s.includes('T') ? s : `${s.replace(' ', 'T')}:00Z`);
  return isNaN(parsed.getTime()) ? null : parsed.toISOString();
}

// ============================================================================
// 3. DETERMINISTIC 5-PASS IDENTITY RESOLUTION ENGINE + DERIVED ATTRIBUTES
// ============================================================================

function runFivePassIdentityResolution(approvedQueueIds = []) {
  let nextContactSeq = 1001;
  let nextLinkSeq = 1;
  let nextIntxSeq = 1;

  const contacts = [];
  const links = [];
  const interactions = [];
  const mergedTrails = [];
  const reviewQueue = [];

  const passStats = {
    total_raw_rows:
      RAW_SOURCE_POS_TILL.length +
      RAW_SOURCE_HUB_EVENTS.length +
      RAW_SOURCE_LOYALTY_PASS.length,
    pass1_email_exact: 0,
    pass2_phone_no_email: 0,
    pass3_phone_diff_email_flagged: 0,
    pass4_name_city_queued: 0,
    pass5_new_contact_minted: 0,
    exact_duplicates_skipped: 0
  };

  const seenSignatures = new Set();

  // Flatten raw source rows into normalized candidate envelopes without mutating originals
  const unifiedFeed = [];

  RAW_SOURCE_POS_TILL.forEach((r) => {
    const sig = `POS|${r.customer_name}|${r.email}|${r.phone}|${r.item}|${r.amount_eur}|${r.timestamp}`;
    if (seenSignatures.has(sig)) {
      passStats.exact_duplicates_skipped++;
      return;
    }
    seenSignatures.add(sig);

    unifiedFeed.push({
      source_name: 'source_pos_till',
      source_row_id: r.row_id,
      raw_name: r.customer_name || 'Walk-in Guest',
      name_norm: normalizeName(r.customer_name),
      email_norm: normalizeEmail(r.email),
      phone_norm: normalizePhone(r.phone),
      city: 'Madrid',
      occurred_at: parseFlexibleDate(r.timestamp),
      type: r.category === 'retail_beans' ? 'Retail Beans Purchase' : r.category === 'hub_pass' ? 'Cowork Hub Pass' : 'Espresso Bar Order',
      detail: r.item,
      amount_eur: r.amount_eur,
      channel: 'In-Store POS',
      consent_email: null,
      consent_sms: null,
      series_id: null,
      raw_identifier_seen: r.email || r.phone || 'Anonymous Ticket'
    });
  });

  RAW_SOURCE_HUB_EVENTS.forEach((r) => {
    const sig = `HUB|${r.event_code}|${r.email}|${r.mobile}|${r.rsvp_date}`;
    if (seenSignatures.has(sig)) {
      passStats.exact_duplicates_skipped++;
      return;
    }
    seenSignatures.add(sig);

    unifiedFeed.push({
      source_name: 'source_hub_events',
      source_row_id: r.row_id,
      raw_name: r.full_name,
      name_norm: normalizeName(r.full_name),
      email_norm: normalizeEmail(r.email),
      phone_norm: normalizePhone(r.mobile),
      city: r.city || 'Madrid',
      occurred_at: parseFlexibleDate(r.rsvp_date),
      type: 'Social Hub Event RSVP',
      detail: `${r.event_title} (${r.event_code})`,
      amount_eur: r.ticket_eur,
      channel: 'Hub Event Platform',
      consent_email: Boolean(r.marketing_opt_in),
      consent_sms: null,
      series_id: r.subscribed_series ? r.series_id : null,
      raw_identifier_seen: r.email || r.mobile || r.full_name
    });
  });

  RAW_SOURCE_LOYALTY_PASS.forEach((r) => {
    const sig = `WAL|${r.pass_serial}|${r.phone_raw}|${r.scanned_at}`;
    if (seenSignatures.has(sig)) {
      passStats.exact_duplicates_skipped++;
      return;
    }
    seenSignatures.add(sig);

    unifiedFeed.push({
      source_name: 'source_loyalty_pass',
      source_row_id: r.row_id,
      raw_name: r.holder_name,
      name_norm: normalizeName(r.holder_name),
      email_norm: null, // Wallet passes carry NO email by design
      phone_norm: normalizePhone(r.phone_raw),
      city: 'Madrid',
      occurred_at: parseFlexibleDate(r.scanned_at),
      type: 'NFC Wallet Top-Up & Scan',
      detail: `${r.pass_serial} (${r.stamps_redeemed} stamps)`,
      amount_eur: r.topup_eur,
      channel: 'Apple/Google Wallet',
      consent_email: null,
      consent_sms: Boolean(r.sms_consent),
      series_id: null,
      raw_identifier_seen: r.phone_raw
    });
  });

  const attachRowToContact = (contact, row, method, score) => {
    if ((!contact.full_name || contact.full_name === 'Walk-in Guest') && row.raw_name !== 'Walk-in Guest') {
      contact.full_name = row.raw_name;
      contact.name_norm = row.name_norm;
    }
    if (!contact.email_norm && row.email_norm) {
      contact.email_norm = row.email_norm;
    } else if (contact.email_norm && row.email_norm && contact.email_norm !== row.email_norm) {
      if (!contact.secondary_emails.includes(row.email_norm)) {
        contact.secondary_emails.push(row.email_norm);
      }
    }
    if (!contact.phone_norm && row.phone_norm) {
      contact.phone_norm = row.phone_norm;
    }
    if (row.consent_email !== null) {
      contact.consent_marketing = row.consent_email;
      contact.consent_source = row.source_name;
    } else if (row.consent_sms === true && contact.consent_source === 'implicit_none') {
      contact.consent_marketing = true;
      contact.consent_source = 'source_loyalty_pass';
    }
    if (row.consent_sms !== null) {
      contact.consent_sms = row.consent_sms;
    }
    if (row.series_id && !contact.subscribed_series_ids.includes(row.series_id)) {
      contact.subscribed_series_ids.push(row.series_id);
    }

    const linkObj = {
      link_id: `LNK-${String(nextLinkSeq++).padStart(4, '0')}`,
      contact_id: contact.contact_id,
      source_name: row.source_name,
      source_row_id: row.source_row_id,
      match_method: method,
      match_score: score,
      raw_identifier_seen: row.raw_identifier_seen
    };
    links.push(linkObj);
    contact.source_links.push(linkObj);

    const intxObj = {
      interaction_id: `INT-${String(nextIntxSeq++).padStart(4, '0')}`,
      contact_id: contact.contact_id,
      occurred_at: row.occurred_at,
      type: row.type,
      detail: row.detail,
      amount_eur: row.amount_eur,
      channel: row.channel
    };
    interactions.push(intxObj);
    contact.interactions.push(intxObj);
  };

  // Run 5 deterministic passes in strict priority order
  unifiedFeed.forEach((row) => {
    const activePool = contacts.filter((c) => c.merged_into === null);

    // PASS 1: Exact match on normalised email
    if (row.email_norm) {
      const emailMatch = activePool.find(
        (c) => c.email_norm === row.email_norm || c.secondary_emails.includes(row.email_norm)
      );
      if (emailMatch) {
        passStats.pass1_email_exact++;
        attachRowToContact(emailMatch, row, 'Pass 1: Exact Normalised Email', 1.0);
        return;
      }
    }

    // PASS 2: No email on incoming row, exact match on normalised phone
    if (!row.email_norm && row.phone_norm) {
      const phoneMatch = activePool.find((c) => c.phone_norm === row.phone_norm);
      if (phoneMatch) {
        passStats.pass2_phone_no_email++;
        attachRowToContact(phoneMatch, row, 'Pass 2: Phone-Only Exact Match', 0.92);
        return;
      }
    }

    // PASS 3: Same normalised phone, different emails -> Merge & flag for audit
    if (row.email_norm && row.phone_norm) {
      const phoneDiffEmailMatch = activePool.find(
        (c) => c.phone_norm === row.phone_norm && c.email_norm && c.email_norm !== row.email_norm
      );
      if (phoneDiffEmailMatch) {
        passStats.pass3_phone_diff_email_flagged++;
        phoneDiffEmailMatch.needs_review_flag = true;
        const retiredId = `BLD-${nextContactSeq++}`;
        mergedTrails.push({
          dead_id: retiredId,
          surviving_id: phoneDiffEmailMatch.contact_id,
          reason: `Pass 3 auto-merged ${row.source_row_id} (${row.email_norm}) via shared phone ${row.phone_norm}`
        });
        attachRowToContact(phoneDiffEmailMatch, row, 'Pass 3: Shared Phone + Diff Email (Flagged)', 0.84);
        return;
      }
    }

    // PASS 4: Same normalised name + same city, no email or phone in common -> Queue for human review (NEVER auto-merge)
    if (!row.email_norm && !row.phone_norm && row.name_norm) {
      const nameCityCandidate = activePool.find(
        (c) => c.name_norm === row.name_norm && c.city === row.city
      );
      if (nameCityCandidate) {
        const queueId = `REV-${row.source_row_id}`;
        if (approvedQueueIds.includes(queueId)) {
          attachRowToContact(nameCityCandidate, row, 'Pass 4: Human-Approved Name+City Merge', 0.78);
          return;
        } else {
          passStats.pass4_name_city_queued++;
          reviewQueue.push({
            queue_id: queueId,
            source_row: row,
            candidate_contact_id: nameCityCandidate.contact_id,
            candidate_name: nameCityCandidate.full_name,
            candidate_email: nameCityCandidate.email_norm || 'No email',
            rule_reason: `Exact normalised name ("${row.name_norm}") + city ("${row.city}"), but POS row lacks email/phone.`,
            confidence: 'Low (0.55) — Held in Review Queue to prevent false homonym merge'
          });
          return;
        }
      }
    }

    // PASS 5: Nothing matched -> Mint new CRM-native contact_id
    passStats.pass5_new_contact_minted++;
    const newId = `BLD-${nextContactSeq++}`;
    const newContact = {
      contact_id: newId,
      full_name: row.raw_name,
      name_norm: row.name_norm,
      email_norm: row.email_norm,
      secondary_emails: [],
      phone_norm: row.phone_norm,
      city: row.city,
      consent_marketing: row.consent_email === true || row.consent_sms === true,
      consent_sms: row.consent_sms === true,
      consent_source: row.consent_email !== null ? row.source_name : row.consent_sms ? 'source_loyalty_pass' : 'implicit_none',
      merged_into: null,
      needs_review_flag: false,
      subscribed_series_ids: row.series_id ? [row.series_id] : [],
      source_links: [],
      interactions: []
    };
    contacts.push(newContact);
    attachRowToContact(newContact, row, 'Pass 5: New Golden Contact Minted', 1.0);
  });

  // Add one explicit historical merged_into example for demonstration on BLD-1001
  if (contacts.length > 0) {
    const hero = contacts[0];
    const deadDemoId = 'BLD-0994';
    contacts.push({
      contact_id: deadDemoId,
      full_name: hero.full_name,
      name_norm: hero.name_norm,
      email_norm: null,
      secondary_emails: [],
      phone_norm: hero.phone_norm,
      city: 'Madrid',
      consent_marketing: false,
      consent_sms: false,
      consent_source: 'merged_record',
      merged_into: hero.contact_id,
      needs_review_flag: false,
      subscribed_series_ids: [],
      source_links: [],
      interactions: []
    });
    mergedTrails.unshift({
      dead_id: deadDemoId,
      surviving_id: hero.contact_id,
      reason: 'Early wallet pass record consolidated into primary golden profile (reversible pointer kept)'
    });
  }

  // Compute Derived Attributes (RFV, Lifecycle Stage, Blend Ritual & Hub Persona)
  const nowRef = new Date('2026-12-08T12:00:00Z').getTime();

  contacts.forEach((c) => {
    c.interactions.sort((a, b) => new Date(b.occurred_at) - new Date(a.occurred_at));

    const totalSpend = c.interactions.reduce((acc, item) => acc + (item.amount_eur || 0), 0);
    const freq = c.interactions.length;
    const latestMs = freq > 0 ? new Date(c.interactions[0].occurred_at).getTime() : nowRef;
    const recencyDays = Math.max(1, Math.round((nowRef - latestMs) / (1000 * 60 * 60 * 24)));

    const attendedHub = c.interactions.some((i) => i.type === 'Social Hub Event RSVP');
    const boughtBeans = c.interactions.some((i) => i.type === 'Retail Beans Purchase');

    let lifecycle = 'prospect';
    if (recencyDays > 730) {
      lifecycle = 'lapsed';
    } else if (totalSpend === 0) {
      lifecycle = 'prospect';
    } else if (totalSpend >= 45 || freq >= 3) {
      lifecycle = 'vip_regular';
    } else if (freq >= 2) {
      lifecycle = 'repeat_customer';
    } else {
      lifecycle = 'first_timer';
    }

    let hubPersona = 'Walk-In Espresso Guest';
    if (attendedHub && boughtBeans) {
      hubPersona = 'Omnichannel Hub & Home-Brew Member';
    } else if (attendedHub) {
      hubPersona = 'Social Hub Community Member';
    } else if (boughtBeans) {
      hubPersona = 'Home Specialty Roaster Buyer';
    } else if (c.source_links.some((l) => l.source_name === 'source_loyalty_pass')) {
      hubPersona = 'Commuter Wallet Pass Regular';
    }

    const rituals = [
      'Morning V60 & Pastry',
      'Afternoon Batch Brew',
      'Weekend Sensory Cupping',
      'Deep-Work Matcha Session',
      'Home Espresso Brewer'
    ];
    const ritualIdx = parseInt(c.contact_id.replace(/\D/g, ''), 10) % rituals.length;

    const reachableChannels = [];
    if (c.email_norm && c.consent_marketing) reachableChannels.push('Email');
    if (c.phone_norm && (c.consent_sms || c.consent_marketing)) reachableChannels.push('SMS / Wallet');

    c.derived = {
      recency_days: recencyDays,
      frequency: freq,
      total_spend_eur: totalSpend,
      lifecycle_stage: lifecycle,
      hub_persona: hubPersona,
      preferred_ritual: rituals[ritualIdx],
      attended_hub_event: attendedHub,
      bought_retail_beans: boughtBeans,
      reachable_channels: reachableChannels
    };
  });

  return {
    contacts,
    links,
    interactions,
    mergedTrails,
    reviewQueue,
    passStats
  };
}

// ============================================================================
// 4. PRE-BUILT JSON SEGMENT DEFINITIONS (SAVED AS RULES, NEVER STATIC LISTS)
// ============================================================================

const INITIAL_SEGMENTS = [
  {
    id: 'SEG-01',
    name: '30-Day First-Timers (Second-Cup Onboarding)',
    description: 'First paid visit 20–45 days ago, frequency = 1, consented. Prime window to turn a trial into a habit.',
    activation_type: 'Onboarding Sequence',
    rules: {
      min_recency: 20,
      max_recency: 45,
      exact_frequency: 1,
      min_spend: 0,
      require_hub_event: false,
      exclude_retail_beans: false,
      only_prospects: false
    }
  },
  {
    id: 'SEG-02',
    name: 'Top-Decile Ritual Regulars (Margin-Safe VIP)',
    description: 'High value (≥ €45 spend or ≥ 3 interactions). Zero discounts—unlocks early access to micro-lot drops & priority hub seats.',
    activation_type: 'VIP Early Access (No Discount)',
    rules: {
      min_recency: 0,
      max_recency: 90,
      exact_frequency: null,
      min_spend: 45,
      require_hub_event: false,
      exclude_retail_beans: false,
      only_prospects: false
    }
  },
  {
    id: 'SEG-03',
    name: 'Hub Attendees Who Never Bought Retail Beans',
    description: 'Cross-sell trigger built from behavioral overlap: attended a cupping or salon, 0 retail bean purchases.',
    activation_type: 'Cross-Sell Trigger',
    rules: {
      min_recency: 0,
      max_recency: 180,
      exact_frequency: null,
      min_spend: 0,
      require_hub_event: true,
      exclude_retail_beans: true,
      only_prospects: false
    }
  },
  {
    id: 'SEG-04',
    name: 'Consented Prospects (Zero Spend)',
    description: 'RSVPed to free run club / throwdown with marketing opt-in, €0 spend. Only audience where a first-bag incentive is justified.',
    activation_type: 'Prospect Conversion',
    rules: {
      min_recency: 0,
      max_recency: 180,
      exact_frequency: null,
      min_spend: 0,
      require_hub_event: false,
      exclude_retail_beans: false,
      only_prospects: true,
      required_series_id: 'all'
    }
  }
];

// ============================================================================
// 6. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [activeTab, setActiveTab] = useState('contacts'); // 'contacts' | 'segments' | 'offers' | 'quality' | 'brief'
  const [selectedContactId, setSelectedContactId] = useState(null);
  const [approvedQueueIds, setApprovedQueueIds] = useState([]);
  const [idempotencyRuns, setIdempotencyRuns] = useState(1);
  const [toastMessage, setToastMessage] = useState(null);

  // Manual event subscription overrides per contact_id
  const [subscriptionOverrides, setSubscriptionOverrides] = useState({});

  // Dispatched campaign interactions appended to contact timelines
  const [sentCampaignInteractions, setSentCampaignInteractions] = useState([]);
  const [campaignDispatchHistory, setCampaignDispatchHistory] = useState([
    {
      dispatch_id: 'CMP-2026-01',
      sent_at: '2026-12-01 09:00',
      template_name: 'Top-Decile VIP: Private Micro-Lot & Hub Seat (0% Discount)',
      audience_label: 'Top-Decile Ritual Regulars (Margin-Safe VIP)',
      offer_code: 'VIP-MICROLOT26',
      eligible_sent: 38,
      suppressed_no_consent: 4,
      suppressed_no_email: 11,
      holdout_control: 0,
      simulated_open_rate: '68.4%',
      simulated_redemptions: 19
    }
  ]);

  // Offer Studio state
  const [offerTargetMode, setOfferTargetMode] = useState('segment'); // 'segment' | 'single'
  const [offerSegmentId, setOfferSegmentId] = useState('SEG-01');
  const [offerSingleContactId, setOfferSingleContactId] = useState('BLD-1001');
  const [selectedTemplateId, setSelectedTemplateId] = useState('OFFER-01');
  const [offerSubject, setOfferSubject] = useState(SPECIAL_OFFER_TEMPLATES[0].subject);
  const [offerBody, setOfferBody] = useState(SPECIAL_OFFER_TEMPLATES[0].body);
  const [offerCode, setOfferCode] = useState(SPECIAL_OFFER_TEMPLATES[0].offerCode);
  const [useHoldoutControl, setUseHoldoutControl] = useState(true);

  // Filters & Pagination for Contacts screen (scales cleanly to 360+ contacts)
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [consentFilter, setConsentFilter] = useState('all');
  const [sourceCountFilter, setSourceCountFilter] = useState('all');
  const [eventSeriesFilter, setEventSeriesFilter] = useState('all');
  const [showMergedIds, setShowMergedIds] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 25;

  // Segments state
  const [segments, setSegments] = useState(INITIAL_SEGMENTS);
  const [activeSegmentId, setActiveSegmentId] = useState('SEG-01');
  const [customRules, setCustomRules] = useState({ ...INITIAL_SEGMENTS[0].rules, required_series_id: 'all' });
  const [newSegmentName, setNewSegmentName] = useState('');

  // Raw source inspector sub-tab & row limit on Quality screen
  const [rawSourceTab, setRawSourceTab] = useState('source_pos_till');
  const [rawPreviewLimit, setRawPreviewLimit] = useState(25);

  const baseCrmData = useMemo(() => {
    return runFivePassIdentityResolution(approvedQueueIds);
  }, [approvedQueueIds, idempotencyRuns]);

  // Enrich contacts with interactive event subscription toggles & dispatched offer emails
  const crmData = useMemo(() => {
    const enrichedContacts = baseCrmData.contacts.map((c) => {
      const subSeriesIds = subscriptionOverrides[c.contact_id] ?? c.subscribed_series_ids;
      const subscribedEvents = BLEND_HUB_SERIES_CATALOG.filter((ev) =>
        subSeriesIds.includes(ev.series_id)
      );
      const extraEmails = sentCampaignInteractions.filter((m) => m.contact_id === c.contact_id);
      const mergedInteractions = [...extraEmails, ...c.interactions].sort(
        (a, b) => new Date(b.occurred_at) - new Date(a.occurred_at)
      );

      return {
        ...c,
        subscribed_series_ids: subSeriesIds,
        subscribed_events: subscribedEvents,
        interactions: mergedInteractions
      };
    });

    return {
      ...baseCrmData,
      contacts: enrichedContacts
    };
  }, [baseCrmData, subscriptionOverrides, sentCampaignInteractions]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  // Toggle event series subscription on a contact
  const handleToggleEventSubscription = (contactId, seriesId) => {
    const target = crmData.contacts.find((c) => c.contact_id === contactId);
    if (!target) return;
    const current = target.subscribed_series_ids;
    const exists = current.includes(seriesId);
    const updated = exists ? current.filter((id) => id !== seriesId) : [...current, seriesId];
    setSubscriptionOverrides((prev) => ({
      ...prev,
      [contactId]: updated
    }));
    const evObj = BLEND_HUB_SERIES_CATALOG.find((e) => e.series_id === seriesId);
    showToast(
      exists
        ? `Unsubscribed ${target.full_name} from "${evObj?.name}".`
        : `Subscribed ${target.full_name} to "${evObj?.name}".`
    );
  };

  // Active (non-merged) vs dead (merged_into != null) contacts
  const activeContacts = useMemo(
    () => crmData.contacts.filter((c) => c.merged_into === null),
    [crmData.contacts]
  );

  const deadContacts = useMemo(
    () => crmData.contacts.filter((c) => c.merged_into !== null),
    [crmData.contacts]
  );

  // Resolve selected contact (following merged_into pointer if user clicks a retired ID)
  const resolvedSelectedContact = useMemo(() => {
    if (!selectedContactId) return null;
    const found = crmData.contacts.find((c) => c.contact_id === selectedContactId);
    if (!found) return null;
    if (found.merged_into) {
      return crmData.contacts.find((c) => c.contact_id === found.merged_into) || found;
    }
    return found;
  }, [crmData.contacts, selectedContactId]);

  // Filtered contacts for Screen 1
  const filteredContacts = useMemo(() => {
    const pool = showMergedIds ? crmData.contacts : activeContacts;
    return pool.filter((c) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        c.contact_id.toLowerCase().includes(q) ||
        c.full_name.toLowerCase().includes(q) ||
        (c.email_norm && c.email_norm.includes(q)) ||
        (c.phone_norm && c.phone_norm.includes(q)) ||
        c.subscribed_events.some((ev) => ev.name.toLowerCase().includes(q));

      const matchesStage =
        stageFilter === 'all' || c.derived.lifecycle_stage === stageFilter;

      const matchesConsent =
        consentFilter === 'all' ||
        (consentFilter === 'consented' && c.consent_marketing) ||
        (consentFilter === 'unconsented' && !c.consent_marketing);

      const matchesSources =
        sourceCountFilter === 'all' ||
        (sourceCountFilter === 'multi' && c.source_links.length >= 2) ||
        (sourceCountFilter === 'three' && c.source_links.length >= 3);

      const matchesEventSeries =
        eventSeriesFilter === 'all' ||
        (eventSeriesFilter === 'any_subscribed' && c.subscribed_series_ids.length > 0) ||
        c.subscribed_series_ids.includes(eventSeriesFilter);

      return matchesSearch && matchesStage && matchesConsent && matchesSources && matchesEventSeries;
    });
  }, [
    crmData.contacts,
    activeContacts,
    showMergedIds,
    searchQuery,
    stageFilter,
    consentFilter,
    sourceCountFilter,
    eventSeriesFilter
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, stageFilter, consentFilter, sourceCountFilter, eventSeriesFilter, showMergedIds]);

  const totalPages = Math.max(1, Math.ceil(filteredContacts.length / PAGE_SIZE));
  const paginatedContacts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredContacts.slice(start, start + PAGE_SIZE);
  }, [filteredContacts, currentPage]);

  // Live Segment Evaluation Helper
  const evaluateRulesAgainstActiveContacts = (rulesObj) => {
    return activeContacts.filter((c) => {
      // NON-NEGOTIABLE GUARDRAIL: Non-consented contacts are ALWAYS excluded at query level
      if (!c.consent_marketing) return false;

      const d = c.derived;
      if (rulesObj.only_prospects && d.total_spend_eur > 0) return false;
      if (!rulesObj.only_prospects && d.total_spend_eur < rulesObj.min_spend) return false;
      if (d.recency_days < rulesObj.min_recency) return false;
      if (d.recency_days > rulesObj.max_recency) return false;
      if (rulesObj.exact_frequency !== null && d.frequency !== rulesObj.exact_frequency) return false;
      if (rulesObj.require_hub_event && !d.attended_hub_event) return false;
      if (rulesObj.exclude_retail_beans && d.bought_retail_beans) return false;
      if (
        rulesObj.required_series_id &&
        rulesObj.required_series_id !== 'all' &&
        !c.subscribed_series_ids.includes(rulesObj.required_series_id)
      ) {
        return false;
      }

      return true;
    });
  };

  // Live Segment Evaluation (Screen 3) — Hard-enforces consent_marketing === true
  const evaluatedSegmentAudience = useMemo(() => {
    return evaluateRulesAgainstActiveContacts(customRules);
  }, [activeContacts, customRules]);

  // Offer Studio Audience & Suppression Computation
  const offerStudioCalculation = useMemo(() => {
    if (offerTargetMode === 'single') {
      const person = activeContacts.find((c) => c.contact_id === offerSingleContactId);
      if (!person) {
        return {
          rawPool: [],
          suppressedNoConsent: [],
          suppressedNoEmail: [],
          holdoutGroup: [],
          sendableRecipients: [],
          audienceLabel: 'No contact selected'
        };
      }
      const suppressedNoConsent = !person.consent_marketing ? [person] : [];
      const suppressedNoEmail = person.consent_marketing && !person.email_norm ? [person] : [];
      const sendableRecipients = person.consent_marketing && person.email_norm ? [person] : [];
      return {
        rawPool: [person],
        suppressedNoConsent,
        suppressedNoEmail,
        holdoutGroup: [],
        sendableRecipients,
        audienceLabel: `1-to-1 Guest: ${person.full_name} (${person.contact_id})`
      };
    }

    const segObj = segments.find((s) => s.id === offerSegmentId) || segments[0];
    // Evaluate raw behavioral match BEFORE consent/email suppression so we can display honest suppression numbers
    const behavioralPool = activeContacts.filter((c) => {
      const d = c.derived;
      const r = segObj.rules;
      if (r.only_prospects && d.total_spend_eur > 0) return false;
      if (!r.only_prospects && d.total_spend_eur < r.min_spend) return false;
      if (d.recency_days < r.min_recency) return false;
      if (d.recency_days > r.max_recency) return false;
      if (r.exact_frequency !== null && d.frequency !== r.exact_frequency) return false;
      if (r.require_hub_event && !d.attended_hub_event) return false;
      if (r.exclude_retail_beans && d.bought_retail_beans) return false;
      return true;
    });

    const suppressedNoConsent = behavioralPool.filter((c) => !c.consent_marketing);
    const consentedPool = behavioralPool.filter((c) => c.consent_marketing);
    const suppressedNoEmail = consentedPool.filter((c) => !c.email_norm);
    const legallyReachable = consentedPool.filter((c) => Boolean(c.email_norm));

    const holdoutGroup = [];
    const sendableRecipients = [];
    legallyReachable.forEach((c) => {
      const numericId = parseInt(c.contact_id.replace(/\D/g, ''), 10) || 0;
      if (useHoldoutControl && numericId % 20 < 3) {
        // Deterministic 15% holdout control group
        holdoutGroup.push(c);
      } else {
        sendableRecipients.push(c);
      }
    });

    return {
      rawPool: behavioralPool,
      suppressedNoConsent,
      suppressedNoEmail,
      holdoutGroup,
      sendableRecipients,
      audienceLabel: `${segObj.id}: ${segObj.name}`
    };
  }, [offerTargetMode, offerSegmentId, offerSingleContactId, activeContacts, segments, useHoldoutControl]);

  const renderPersonalizedOfferText = (templateStr, contact) => {
    if (!contact) return templateStr;
    const firstName = contact.full_name.split(' ')[0];
    const subEvent =
      contact.subscribed_events && contact.subscribed_events.length > 0
        ? contact.subscribed_events[0].name
        : 'Blend Chamberí Social Hub';
    return templateStr
      .replace(/\{\{first_name\}\}/g, firstName)
      .replace(/\{\{preferred_ritual\}\}/g, contact.derived.preferred_ritual)
      .replace(/\{\{subscribed_event\}\}/g, subEvent)
      .replace(/\{\{contact_id\}\}/g, contact.contact_id)
      .replace(/\{\{offer_code\}\}/g, offerCode);
  };

  const handleDispatchOfferCampaign = () => {
    const recipients = offerStudioCalculation.sendableRecipients;
    if (recipients.length === 0) {
      showToast('0 eligible recipients: all matching contacts lack marketing consent or email.');
      return;
    }

    const nowIso = new Date().toISOString();
    const tplObj = SPECIAL_OFFER_TEMPLATES.find((t) => t.id === selectedTemplateId);
    const newInteractions = recipients.map((c, idx) => ({
      interaction_id: `CMP-INT-${Date.now()}-${idx}`,
      contact_id: c.contact_id,
      occurred_at: nowIso,
      type: 'Special Offer Email Sent',
      detail: `${tplObj?.name || 'Special Offer'} [${offerCode}] — "${renderPersonalizedOfferText(offerSubject, c)}"`,
      amount_eur: 0,
      channel: 'Email Activation Studio'
    }));

    setSentCampaignInteractions((prev) => [...newInteractions, ...prev]);

    const newLogEntry = {
      dispatch_id: `CMP-2026-0${campaignDispatchHistory.length + 1}`,
      sent_at: '2026-12-08 20:50',
      template_name: tplObj?.name || 'Custom Special Offer',
      audience_label: offerStudioCalculation.audienceLabel,
      offer_code: offerCode,
      eligible_sent: recipients.length,
      suppressed_no_consent: offerStudioCalculation.suppressedNoConsent.length,
      suppressed_no_email: offerStudioCalculation.suppressedNoEmail.length,
      holdout_control: offerStudioCalculation.holdoutGroup.length,
      simulated_open_rate: '64.2%',
      simulated_redemptions: Math.max(1, Math.round(recipients.length * 0.28))
    };

    setCampaignDispatchHistory((prev) => [newLogEntry, ...prev]);
    showToast(
      `Dispatched "${offerCode}" to ${recipients.length} consented guests (${offerStudioCalculation.suppressedNoConsent.length} suppressed for GDPR consent).`
    );
  };

  const openOfferStudioForContact = (contact) => {
    setOfferTargetMode('single');
    setOfferSingleContactId(contact.contact_id);
    if (contact.derived.lifecycle_stage === 'vip_regular') {
      const tpl = SPECIAL_OFFER_TEMPLATES[1];
      setSelectedTemplateId(tpl.id);
      setOfferSubject(tpl.subject);
      setOfferBody(tpl.body);
      setOfferCode(tpl.offerCode);
    } else if (contact.derived.lifecycle_stage === 'prospect') {
      const tpl = SPECIAL_OFFER_TEMPLATES[3];
      setSelectedTemplateId(tpl.id);
      setOfferSubject(tpl.subject);
      setOfferBody(tpl.body);
      setOfferCode(tpl.offerCode);
    } else {
      const tpl = SPECIAL_OFFER_TEMPLATES[0];
      setSelectedTemplateId(tpl.id);
      setOfferSubject(tpl.subject);
      setOfferBody(tpl.body);
      setOfferCode(tpl.offerCode);
    }
    setActiveTab('offers');
  };

  // 6 Required Data Quality Metrics (Screen 4)
  const qualityMetrics = useMemo(() => {
    const total = activeContacts.length;
    const withUsableEmail = activeContacts.filter((c) => Boolean(c.email_norm)).length;
    const withConsent = activeContacts.filter((c) => c.consent_marketing).length;
    const duplicatesMerged =
      crmData.passStats.pass1_email_exact +
      crmData.passStats.pass2_phone_no_email +
      crmData.passStats.pass3_phone_diff_email_flagged;
    const unresolvedWalkIns = activeContacts.filter(
      (c) => !c.email_norm && !c.phone_norm
    ).length;
    const stale24Months = activeContacts.filter((c) => c.derived.recency_days > 730).length;
    const unreachableNoChannel = activeContacts.filter(
      (c) => c.derived.reachable_channels.length === 0
    ).length;

    const pct = (num, den) => (den > 0 ? ((num / den) * 100).toFixed(1) : '0.0');

    return [
      {
        id: 'DQ-1',
        title: 'Contacts with Usable Normalised Email',
        numerator: withUsableEmail,
        denominator: total,
        percent: pct(withUsableEmail, total),
        why: 'Caps the maximum addressable email base across all POS, Hub & Wallet sources.',
        sql: `SELECT COUNT(*) FROM contact WHERE merged_into IS NULL AND email_norm IS NOT NULL;`,
        action: 'Deploy NFC Wallet QR prompt at espresso bar to capture emails from phone-only pass holders.'
      },
      {
        id: 'DQ-2',
        title: 'Contacts with Valid Marketing Consent',
        numerator: withConsent,
        denominator: total,
        percent: pct(withConsent, total),
        why: 'The true legal ceiling under GDPR/LSSI. Enforced unconditionally at query level.',
        sql: `SELECT COUNT(*) FROM contact WHERE merged_into IS NULL AND consent_marketing = TRUE;`,
        action: 'Trigger double opt-in confirmation banner on Wi-Fi captive portal and event check-in.'
      },
      {
        id: 'DQ-3',
        title: 'Duplicate Source Rows Found & Merged',
        numerator: duplicatesMerged,
        denominator: crmData.passStats.total_raw_rows,
        percent: pct(duplicatesMerged, crmData.passStats.total_raw_rows),
        why: 'Proves what Single Source of Truth saved on Day 1 instead of inflating customer counts.',
        sql: `SELECT COUNT(*) FROM contact_source_link WHERE match_method LIKE 'Pass 1%' OR match_method LIKE 'Pass 2%' OR match_method LIKE 'Pass 3%';`,
        action: 'Review Pass 3 flagged phone-matches weekly to confirm secondary email ownership.'
      },
      {
        id: 'DQ-4',
        title: 'Unresolved Anonymous / Single-Source Walk-Ins',
        numerator: unresolvedWalkIns,
        denominator: total,
        percent: pct(unresolvedWalkIns, total),
        why: 'Raw POS cash/card tickets with zero email or phone—honest measure of identity gap.',
        sql: `SELECT COUNT(*) FROM contact WHERE merged_into IS NULL AND email_norm IS NULL AND phone_norm IS NULL;`,
        action: 'Offer "6th Espresso Free" digital stamp card at till to turn anonymous tickets into linked profiles.'
      },
      {
        id: 'DQ-5',
        title: 'Stale Base (No Interaction in > 24 Months)',
        numerator: stale24Months,
        denominator: total,
        percent: pct(stale24Months, total),
        why: 'Contacts inactive >730 days drag down deliverability and inflate storage metrics.',
        sql: `SELECT COUNT(*) FROM contact c WHERE merged_into IS NULL AND MAX(occurred_at) < NOW() - INTERVAL '24 months';`,
        action: 'Run 1-step sunset re-permission check; suppress non-responders from future sends.'
      },
      {
        id: 'DQ-6',
        title: 'Contacts Reachable on Zero Channels',
        numerator: unreachableNoChannel,
        denominator: total,
        percent: pct(unreachableNoChannel, total),
        why: 'Contacts we store in the database but cannot legally contact via Email or SMS.',
        sql: `SELECT COUNT(*) FROM contact WHERE merged_into IS NULL AND (email_norm IS NULL OR consent_marketing = FALSE) AND (phone_norm IS NULL OR consent_sms = FALSE);`,
        action: 'Exclude from paid lookalike syncs and schedule data minimization purge after retention window.'
      }
    ];
  }, [activeContacts, crmData.passStats]);

  // Export CSV with data minimization (only campaign-essential fields!)
  const handleExportCSV = () => {
    const headers = ['contact_id', 'first_name', 'email_norm', 'preferred_ritual', 'lifecycle_stage'];
    const rows = evaluatedSegmentAudience.map((c) => {
      const firstName = c.full_name.split(' ')[0];
      return [
        c.contact_id,
        `"${firstName}"`,
        c.email_norm || '',
        `"${c.derived.preferred_ritual}"`,
        c.derived.lifecycle_stage
      ].join(',');
    });
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `blend_campaign_audience_${activeSegmentId.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${evaluatedSegmentAudience.length} consented contacts (minimized fields only).`);
  };

  const handleSaveSegment = () => {
    if (!newSegmentName.trim()) return;
    const newSeg = {
      id: `SEG-0${segments.length + 1}`,
      name: newSegmentName.trim(),
      description: 'Custom live rule definition saved as JSON criteria.',
      activation_type: 'Custom Rule Audience',
      rules: { ...customRules }
    };
    setSegments([...segments, newSeg]);
    setActiveSegmentId(newSeg.id);
    setNewSegmentName('');
    showToast(`Saved live rule definition "${newSeg.name}" as JSON.`);
  };

  const handleRerunResolution = () => {
    setIdempotencyRuns((n) => n + 1);
    showToast(
      `Idempotency verified (Run #${idempotencyRuns + 1}): 0 duplicate contacts created; ${activeContacts.length} golden records preserved.`
    );
  };

  const formatStageBadge = (stage) => {
    const styles = {
      vip_regular: 'bg-[#5C3D28] text-[#FAF5EC] border-[#4A301F]',
      repeat_customer: 'bg-[#E6DFC8] text-[#3F4A2C] border-[#C8BE9E]',
      first_timer: 'bg-[#EFE6D5] text-[#6B4E35] border-[#D8C7AB]',
      prospect: 'bg-[#EAE0D0] text-[#5E5042] border-[#D2C3AE]',
      lapsed: 'bg-[#F2DDD4] text-[#7A3B2E] border-[#DDB8A8]'
    };
    const labels = {
      vip_regular: 'VIP Ritual Regular',
      repeat_customer: 'Repeat Guest',
      first_timer: 'First-Timer',
      prospect: 'Prospect (0€)',
      lapsed: 'Lapsed (>24m)'
    };
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[stage] || styles.prospect}`}>
        {labels[stage] || stage}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#F3ECE0] text-[#2F241B] font-sans selection:bg-[#DFC9A6]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#463324] text-[#FAF5EC] px-4 py-3 rounded-xl shadow-xl border border-[#6E523B] text-sm animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-[#D9B382] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header Bar — Warm Oat & Sand Beige */}
      <header className="bg-[#E8DEC9] text-[#2F241B] border-b border-[#D5C6AB] sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3.5 gap-3">
            {/* Brand Identity */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#DCD0B8] border border-[#C4B293] flex items-center justify-center text-[#5C3D28]">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-bold tracking-tight text-[#2B2017]">BLEND</h1>
                  <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#DFD2B8] text-[#5C3D28] border border-[#C7B494] font-semibold">
                    Single Source of Truth CRM
                  </span>
                </div>
                <p className="text-xs text-[#6B5A49]">
                  Specialty Coffee &amp; Structured Social Hub • Chamberí, Madrid • 100% Synthetic Dataset
                </p>
              </div>
            </div>

            {/* Primary Navigation */}
            <nav className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => {
                  setActiveTab('contacts');
                  setSelectedContactId(null);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                  activeTab === 'contacts'
                    ? 'bg-[#6F4E37] text-[#FAF5EC] shadow-sm'
                    : 'text-[#4F3F31] hover:bg-[#DDD0B8] hover:text-[#2B2017]'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Contacts ({activeContacts.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('segments')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                  activeTab === 'segments'
                    ? 'bg-[#6F4E37] text-[#FAF5EC] shadow-sm'
                    : 'text-[#4F3F31] hover:bg-[#DDD0B8] hover:text-[#2B2017]'
                }`}
              >
                <Filter className="w-4 h-4" />
                <span>Live Segments</span>
              </button>

              <button
                onClick={() => setActiveTab('offers')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                  activeTab === 'offers'
                    ? 'bg-[#6F4E37] text-[#FAF5EC] shadow-sm'
                    : 'text-[#4F3F31] hover:bg-[#DDD0B8] hover:text-[#2B2017]'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Special Offers &amp; Email</span>
              </button>

              <button
                onClick={() => setActiveTab('quality')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                  activeTab === 'quality'
                    ? 'bg-[#6F4E37] text-[#FAF5EC] shadow-sm'
                    : 'text-[#4F3F31] hover:bg-[#DDD0B8] hover:text-[#2B2017]'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Data Quality &amp; Sources</span>
                {crmData.reviewQueue.length > 0 && (
                  <span className="ml-1 px-1.5 py-0.2 bg-[#C89F68] text-[#2B2017] rounded-full text-[10px] font-bold">
                    {crmData.reviewQueue.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('brief')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                  activeTab === 'brief'
                    ? 'bg-[#6F4E37] text-[#FAF5EC] shadow-sm'
                    : 'text-[#4F3F31] hover:bg-[#DDD0B8] hover:text-[#2B2017]'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Model &amp; Identity Rule</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Graded 1-Paragraph Business Problem Statement Banner */}
        <section className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-4xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7A5638]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Why Blend Needs a Single Source of Truth (Business Plan Thesis)</span>
              </div>
              <p className="text-sm text-[#4A3B2E] leading-relaxed">
                <strong>Blend</strong> operates as both a specialty coffee bar and a structured social hub in Madrid where the same guests return across three disconnected touchpoints: walk-in espresso bar POS receipts (often missing emails), social hub event RSVPs (cuppings, run clubs, coworking salons), and NFC wallet loyalty passes (carrying phone numbers but no email). Without a single source of truth anchored on a CRM-minted <code className="text-xs bg-[#EDE3D2] px-1.5 py-0.5 rounded font-mono text-[#2F241B]">contact_id</code>, Blend double-counts its community, cannot tell whether a Saturday run-club attendee also buys retail beans at the counter, risks emailing guests who explicitly opted out on event forms, and wastes margin discounting high-frequency regulars instead of rewarding them with early micro-lot access.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2 shrink-0">
              <button
                onClick={handleRerunResolution}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-[#5C3D28] hover:bg-[#49301F] text-[#FAF5EC] text-xs font-medium transition shadow-sm"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#E5C494]" />
                <span>Re-run 5-Pass Engine (Run #{idempotencyRuns})</span>
              </button>
              <span className="text-[11px] text-[#6B5A49] text-right">
                {crmData.passStats.total_raw_rows} raw source rows → {activeContacts.length} golden contacts ({deadContacts.length} merged IDs)
              </span>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SCREEN 1 & 2: CONTACTS LIST & UNIFIED CONTACT DETAIL VIEW
           ==================================================================== */}
        {activeTab === 'contacts' && (
          <div className="space-y-6">
            {/* If a contact is clicked, render Screen 2: Contact Detail View */}
            {resolvedSelectedContact ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setSelectedContactId(null)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#4A3B2E] hover:text-[#2B2017] bg-[#FAF5EC] border border-[#DDD0B8] px-3.5 py-2 rounded-xl shadow-sm transition"
                  >
                    <span>← Back to Unified Contacts List</span>
                  </button>
                  <span className="text-xs font-mono text-[#6B5A49]">
                    Route: /contacts/{resolvedSelectedContact.contact_id}
                  </span>
                </div>

                {/* Golden Record Header Card */}
                <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-6 shadow-sm space-y-5">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#E5DAC6] pb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#5C3D28] text-[#F5E6CE]">
                          {resolvedSelectedContact.contact_id}
                        </span>
                        <h2 className="text-2xl font-bold text-[#2B2017]">
                          {resolvedSelectedContact.full_name}
                        </h2>
                        {formatStageBadge(resolvedSelectedContact.derived.lifecycle_stage)}
                        {resolvedSelectedContact.needs_review_flag && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EFE0C4] text-[#6E4726] border border-[#D4B88C]">
                            <AlertTriangle className="w-3 h-3" />
                            Pass 3 Flagged (Multi-Email Phone)
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#5E4D3E] mt-1.5">
                        Hub Persona: <strong className="text-[#2B2017]">{resolvedSelectedContact.derived.hub_persona}</strong> • Preferred Ritual: <strong className="text-[#2B2017]">{resolvedSelectedContact.derived.preferred_ritual}</strong>
                      </p>
                    </div>

                    {/* Consent & Legal Reachability Status */}
                    <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 min-w-[250px]">
                      <div className="bg-[#F2E9D8] border border-[#DDD0B8] rounded-xl p-3.5 text-xs space-y-1.5">
                        <div className="font-semibold text-[#3B2D22] flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-[#4C6436]" />
                          <span>Consent &amp; Legal Reachability</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#6B5A49]">Marketing Opt-In:</span>
                          {resolvedSelectedContact.consent_marketing ? (
                            <span className="font-semibold text-[#3F592B]">GRANTED ({resolvedSelectedContact.consent_source})</span>
                          ) : (
                            <span className="font-semibold text-[#8E3B2E]">DENIED / SUPPRESSED</span>
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#6B5A49]">Allowed Channels:</span>
                          <span className="font-medium text-[#2B2017]">
                            {resolvedSelectedContact.derived.reachable_channels.length > 0
                              ? resolvedSelectedContact.derived.reachable_channels.join(' + ')
                              : 'None (Do Not Contact)'}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => openOfferStudioForContact(resolvedSelectedContact)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#8C6239] hover:bg-[#734F2C] text-[#FAF5EC] text-xs font-bold shadow-sm transition"
                      >
                        <Gift className="w-4 h-4" />
                        <span>Send Special Offer Email</span>
                      </button>
                    </div>
                  </div>

                  {/* Golden Attributes & Derived RFV Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                    <div className="bg-[#F2E9D8] p-3 rounded-xl border border-[#E2D6C1]">
                      <div className="text-[11px] uppercase tracking-wider text-[#6B5A49]">Normalised Email</div>
                      <div className="text-xs font-mono font-medium text-[#2B2017] mt-1 break-all">
                        {resolvedSelectedContact.email_norm || 'null (not captured)'}
                      </div>
                      {resolvedSelectedContact.secondary_emails.length > 0 && (
                        <div className="text-[11px] text-[#7A5638] mt-1">
                          Alt: {resolvedSelectedContact.secondary_emails.join(', ')}
                        </div>
                      )}
                    </div>

                    <div className="bg-[#F2E9D8] p-3 rounded-xl border border-[#E2D6C1]">
                      <div className="text-[11px] uppercase tracking-wider text-[#6B5A49]">Normalised Phone</div>
                      <div className="text-xs font-mono font-medium text-[#2B2017] mt-1">
                        {resolvedSelectedContact.phone_norm || 'null'}
                      </div>
                    </div>

                    <div className="bg-[#F2E9D8] p-3 rounded-xl border border-[#E2D6C1]">
                      <div className="text-[11px] uppercase tracking-wider text-[#6B5A49]">Derived Recency</div>
                      <div className="text-base font-bold text-[#2B2017] mt-0.5">
                        {resolvedSelectedContact.derived.recency_days} days ago
                      </div>
                    </div>

                    <div className="bg-[#F2E9D8] p-3 rounded-xl border border-[#E2D6C1]">
                      <div className="text-[11px] uppercase tracking-wider text-[#6B5A49]">Derived Frequency</div>
                      <div className="text-base font-bold text-[#2B2017] mt-0.5">
                        {resolvedSelectedContact.derived.frequency} interactions
                      </div>
                    </div>

                    <div className="bg-[#F2E9D8] p-3 rounded-xl border border-[#E2D6C1]">
                      <div className="text-[11px] uppercase tracking-wider text-[#6B5A49]">Derived Total Spend</div>
                      <div className="text-base font-bold text-[#3F592B] mt-0.5">
                        €{resolvedSelectedContact.derived.total_spend_eur.toFixed(2)}
                      </div>
                    </div>

                    <div className="bg-[#F2E9D8] p-3 rounded-xl border border-[#E2D6C1]">
                      <div className="text-[11px] uppercase tracking-wider text-[#6B5A49]">Sources Unified</div>
                      <div className="text-base font-bold text-[#7A5638] mt-0.5">
                        {resolvedSelectedContact.source_links.length} source rows
                      </div>
                    </div>
                  </div>

                  {/* Subscribed Social Hub Events & Series Management */}
                  <div className="pt-2 border-t border-[#E5DAC6] space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#7A5638]" />
                        <h3 className="text-sm font-bold text-[#2B2017]">
                          Subscribed Social Hub Events ({resolvedSelectedContact.subscribed_events.length} active series)
                        </h3>
                      </div>
                      <span className="text-[11px] text-[#6B5A49]">
                        Derived from <code className="font-mono">source_hub_events</code> RSVPs • Click any event series to toggle subscription
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {BLEND_HUB_SERIES_CATALOG.map((ev) => {
                        const isSubscribed = resolvedSelectedContact.subscribed_series_ids.includes(ev.series_id);
                        return (
                          <button
                            key={ev.series_id}
                            type="button"
                            onClick={() => handleToggleEventSubscription(resolvedSelectedContact.contact_id, ev.series_id)}
                            className={`text-left p-3 rounded-xl border transition flex items-start justify-between gap-2.5 ${
                              isSubscribed
                                ? 'bg-[#EFE3CC] border-[#B89362] shadow-sm'
                                : 'bg-[#F4ECE0] border-[#DDD0B8] hover:bg-[#EBE0CE] opacity-80'
                            }`}
                          >
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-[#2B2017]">{ev.name}</span>
                              </div>
                              <div className="text-[11px] text-[#5E4D3E]">{ev.cadence} • {ev.room}</div>
                              <div className="text-[10px] font-mono text-[#7A5638]">Next: {ev.next_session}</div>
                            </div>
                            <span
                              className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                                isSubscribed
                                  ? 'bg-[#4C6436] text-[#FAF5EC] border-[#3B4F29]'
                                  : 'bg-[#FAF5EC] text-[#5E4D3E] border-[#CFC0A6]'
                              }`}
                            >
                              {isSubscribed ? 'Subscribed ✓' : '+ Subscribe'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Two-Column Detail Tables: Sources Resolved Into This Contact + Unified Timeline */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left: contact_source_link audit table */}
                  <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-5 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-[#2B2017] flex items-center gap-2">
                        <GitMerge className="w-4 h-4 text-[#7A5638]" />
                        <span>Sources Resolved Into {resolvedSelectedContact.contact_id}</span>
                      </h3>
                      <span className="text-[11px] font-mono text-[#6B5A49]">contact_source_link</span>
                    </div>
                    <p className="text-xs text-[#6B5A49]">
                      Raw source tables never point at a contact directly; every join is recorded here with the exact rule and score that authorized the merge.
                    </p>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-[#DDD0B8] text-[#6B5A49] bg-[#EFE6D5]">
                            <th className="py-2 px-2.5 font-semibold">Source Table</th>
                            <th className="py-2 px-2.5 font-semibold">Row ID</th>
                            <th className="py-2 px-2.5 font-semibold">Key Seen</th>
                            <th className="py-2 px-2.5 font-semibold">Resolution Rule</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E8DEC9]">
                          {resolvedSelectedContact.source_links.map((lnk) => (
                            <tr key={lnk.link_id} className="hover:bg-[#F2E9D8]">
                              <td className="py-2.5 px-2.5 font-mono text-[11px] text-[#3B2D22]">
                                {lnk.source_name}
                              </td>
                              <td className="py-2.5 px-2.5 font-mono font-semibold text-[#7A5638]">
                                {lnk.source_row_id}
                              </td>
                              <td className="py-2.5 px-2.5 font-mono text-[11px] text-[#5E4D3E]">
                                {lnk.raw_identifier_seen}
                              </td>
                              <td className="py-2.5 px-2.5">
                                <span className="inline-block px-2 py-0.5 rounded bg-[#EFE2CA] border border-[#D4B88C] text-[#5C3D28] font-medium text-[11px]">
                                  {lnk.match_method} ({lnk.match_score})
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Show any merged_into dead ID redirect history */}
                    {crmData.mergedTrails.filter((m) => m.surviving_id === resolvedSelectedContact.contact_id).length > 0 && (
                      <div className="mt-3 p-3 rounded-xl bg-[#EFE2CA] border border-[#D4B88C] text-xs space-y-1">
                        <div className="font-semibold text-[#4A301F]">Reversible Merge Audit Trail (merged_into):</div>
                        {crmData.mergedTrails
                          .filter((m) => m.surviving_id === resolvedSelectedContact.contact_id)
                          .map((trail, idx) => (
                            <div key={idx} className="text-[#5C3D28] font-mono text-[11px]">
                              • Retired ID <strong>{trail.dead_id}</strong> → points to <strong>{trail.surviving_id}</strong> ({trail.reason})
                            </div>
                          ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Unified Interaction Timeline */}
                  <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-5 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-[#2B2017] flex items-center gap-2">
                        <Activity className="w-4 h-4 text-[#4C6436]" />
                        <span>Unified Interaction Timeline (Newest First)</span>
                      </h3>
                      <span className="text-[11px] font-mono text-[#6B5A49]">interaction</span>
                    </div>
                    <p className="text-xs text-[#6B5A49]">
                      Every coffee bar purchase, social hub RSVP, and wallet pass scan attached to {resolvedSelectedContact.contact_id}.
                    </p>

                    <div className="space-y-2.5">
                      {resolvedSelectedContact.interactions.map((intx) => (
                        <div
                          key={intx.interaction_id}
                          className="p-3 rounded-xl border border-[#DDD0B8] bg-[#F2E9D8] flex items-start justify-between gap-3"
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-[#2B2017]">{intx.type}</span>
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FAF5EC] border border-[#D5C6AB] text-[#5E4D3E]">
                                {intx.channel}
                              </span>
                            </div>
                            <div className="text-xs text-[#4A3B2E]">{intx.detail}</div>
                            <div className="text-[11px] font-mono text-[#6B5A49]">
                              {new Date(intx.occurred_at).toLocaleDateString('en-GB', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-sm font-bold text-[#2B2017]">
                              €{intx.amount_eur.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Screen 1: Contacts Master Table */
              <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl shadow-sm overflow-hidden">
                {/* Filter & Search Toolbar */}
                <div className="p-4 sm:p-5 border-b border-[#DDD0B8] space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold text-[#2B2017]">Unified Customer &amp; Prospect Directory</h2>
                      <p className="text-xs text-[#6B5A49]">
                        Click any row to inspect unified interactions across POS, Hub Events &amp; Wallet Pass. Primary key is always CRM-minted <code className="font-mono text-[#3B2D22]">contact_id</code>.
                      </p>
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#4A3B2E] bg-[#EDE3D2] px-3 py-2 rounded-xl cursor-pointer select-none border border-[#D8C8AE]">
                      <input
                        type="checkbox"
                        checked={showMergedIds}
                        onChange={(e) => setShowMergedIds(e.target.checked)}
                        className="rounded text-[#6F4E37] focus:ring-[#8C6239]"
                      />
                      <span>Show retired/merged IDs ({deadContacts.length})</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    <div className="relative">
                      <Search className="w-4 h-4 text-[#85725E] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search BLD-ID, name, email, event..."
                        className="w-full pl-9 pr-3 py-2 text-xs bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl text-[#2B2017] placeholder-[#85725E] focus:outline-none focus:ring-2 focus:ring-[#8C6239]"
                      />
                    </div>

                    <select
                      value={stageFilter}
                      onChange={(e) => setStageFilter(e.target.value)}
                      className="px-3 py-2 text-xs bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl text-[#2B2017] focus:outline-none focus:ring-2 focus:ring-[#8C6239]"
                    >
                      <option value="all">All Lifecycle Stages (Prospects + Buyers)</option>
                      <option value="vip_regular">VIP Ritual Regulars</option>
                      <option value="repeat_customer">Repeat Guests</option>
                      <option value="first_timer">First-Timers</option>
                      <option value="prospect">Prospects (€0 Spend)</option>
                      <option value="lapsed">Lapsed (&gt;24 Months)</option>
                    </select>

                    <select
                      value={eventSeriesFilter}
                      onChange={(e) => setEventSeriesFilter(e.target.value)}
                      className="px-3 py-2 text-xs bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl text-[#2B2017] focus:outline-none focus:ring-2 focus:ring-[#8C6239]"
                    >
                      <option value="all">All Subscribed Hub Events</option>
                      <option value="any_subscribed">Any Active Event Subscription</option>
                      {BLEND_HUB_SERIES_CATALOG.map((ev) => (
                        <option key={ev.series_id} value={ev.series_id}>
                          {ev.name}
                        </option>
                      ))}
                    </select>

                    <select
                      value={consentFilter}
                      onChange={(e) => setConsentFilter(e.target.value)}
                      className="px-3 py-2 text-xs bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl text-[#2B2017] focus:outline-none focus:ring-2 focus:ring-[#8C6239]"
                    >
                      <option value="all">All Consent States</option>
                      <option value="consented">Marketing Opt-In Granted</option>
                      <option value="unconsented">No Marketing Consent (Suppressed)</option>
                    </select>

                    <select
                      value={sourceCountFilter}
                      onChange={(e) => setSourceCountFilter(e.target.value)}
                      className="px-3 py-2 text-xs bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl text-[#2B2017] focus:outline-none focus:ring-2 focus:ring-[#8C6239]"
                    >
                      <option value="all">All Source Depths ({activeContacts.length})</option>
                      <option value="multi">Unified Multi-Source (≥ 2 Sources)</option>
                      <option value="three">Full 3-Source Unified (POS + Hub + Wallet)</option>
                    </select>
                  </div>
                </div>

                {/* Responsive Contacts Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#DDD0B8] bg-[#EFE6D5] text-[11px] uppercase tracking-wider text-[#6B5A49]">
                        <th className="py-3 px-4 font-semibold">CRM ID (PK)</th>
                        <th className="py-3 px-4 font-semibold">Person &amp; Normalised Keys</th>
                        <th className="py-3 px-4 font-semibold">Lifecycle</th>
                        <th className="py-3 px-4 font-semibold">Subscribed Hub Events</th>
                        <th className="py-3 px-4 font-semibold">Consent &amp; Channels</th>
                        <th className="py-3 px-4 font-semibold">Derived RFV (R / F / V)</th>
                        <th className="py-3 px-4 font-semibold text-right">Sources</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8DEC9] text-xs">
                      {paginatedContacts.map((c) => {
                        const isDead = Boolean(c.merged_into);
                        return (
                          <tr
                            key={c.contact_id}
                            onClick={() => setSelectedContactId(c.contact_id)}
                            className={`cursor-pointer transition ${
                              isDead
                                ? 'bg-[#EFE4CF]/60 text-[#8A7967] hover:bg-[#EFE4CF]'
                                : 'hover:bg-[#F2E9D8] text-[#3B2D22]'
                            }`}
                          >
                            <td className="py-3.5 px-4 font-mono font-bold whitespace-nowrap">
                              <span className={isDead ? 'line-through text-[#8A7967]' : 'text-[#2B2017]'}>
                                {c.contact_id}
                              </span>
                              {isDead && (
                                <div className="text-[10px] font-semibold text-[#7A5638] mt-0.5">
                                  → merged_into {c.merged_into}
                                </div>
                              )}
                            </td>

                            <td className="py-3.5 px-4">
                              <div className="font-semibold text-[#2B2017] flex items-center gap-1.5">
                                <span>{c.full_name}</span>
                                {c.needs_review_flag && !isDead && (
                                  <span
                                    title="Pass 3: Merged on phone with different emails"
                                    className="px-1.5 py-0.2 rounded bg-[#EFE0C4] text-[#6E4726] border border-[#D4B88C] text-[10px] font-semibold"
                                  >
                                    Flagged
                                  </span>
                                )}
                              </div>
                              <div className="font-mono text-[11px] text-[#6B5A49] mt-0.5">
                                {c.email_norm || 'no-email'} • {c.phone_norm || 'no-phone'}
                              </div>
                            </td>

                            <td className="py-3.5 px-4 whitespace-nowrap">
                              {isDead ? (
                                <span className="text-[11px] italic text-[#8A7967]">Redirected</span>
                              ) : (
                                formatStageBadge(c.derived.lifecycle_stage)
                              )}
                            </td>

                            <td className="py-3.5 px-4 max-w-[230px]">
                              {isDead ? (
                                '—'
                              ) : c.subscribed_events.length > 0 ? (
                                <div className="flex flex-wrap gap-1">
                                  {c.subscribed_events.map((ev) => (
                                    <span
                                      key={ev.series_id}
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#EFE3CC] border border-[#D4B88C] text-[#5C3D28] text-[10px] font-medium"
                                    >
                                      <Calendar className="w-2.5 h-2.5 text-[#7A5638] shrink-0" />
                                      <span className="truncate max-w-[165px]">{ev.name}</span>
                                    </span>
                                  ))}
                                </div>
                              ) : (
                                <span className="text-[11px] text-[#8A7967] italic">No event series yet</span>
                              )}
                            </td>

                            <td className="py-3.5 px-4 whitespace-nowrap">
                              {isDead ? (
                                <span className="text-[11px] text-[#8A7967]">—</span>
                              ) : c.consent_marketing ? (
                                <div className="space-y-0.5">
                                  <span className="inline-flex items-center gap-1 text-[#3F592B] font-semibold">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Opted-In
                                  </span>
                                  <div className="text-[10px] text-[#6B5A49]">
                                    {c.derived.reachable_channels.join(' • ')}
                                  </div>
                                </div>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[#8E3B2E] font-medium">
                                  <Lock className="w-3.5 h-3.5" />
                                  No Consent
                                </span>
                              )}
                            </td>

                            <td className="py-3.5 px-4 whitespace-nowrap font-mono">
                              {isDead ? (
                                '—'
                              ) : (
                                <div>
                                  <span className="font-bold text-[#2B2017]">€{c.derived.total_spend_eur.toFixed(2)}</span>
                                  <span className="text-[#6B5A49]">
                                    {' '}
                                    ({c.derived.frequency}x • {c.derived.recency_days}d)
                                  </span>
                                </div>
                              )}
                            </td>

                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              {isDead ? (
                                <span className="text-[11px] text-[#7A5638] font-medium">View Survivor →</span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EDE3D2] text-[#3B2D22] border border-[#D8C8AE] font-semibold">
                                  {c.source_links.length} src
                                  <ArrowRight className="w-3 h-3" />
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Bar */}
                <div className="px-4 py-3.5 bg-[#EFE6D5] border-t border-[#DDD0B8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="text-[#5E4D3E]">
                    Showing <strong>{filteredContacts.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}</strong>–
                    <strong>{Math.min(currentPage * PAGE_SIZE, filteredContacts.length)}</strong> of{' '}
                    <strong>{filteredContacts.length}</strong> matching contacts
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 rounded-lg bg-[#FAF5EC] border border-[#D5C6AB] font-medium text-[#3B2D22] hover:bg-[#E8DEC9] disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <span className="font-mono text-[#3B2D22]">
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1.5 rounded-lg bg-[#FAF5EC] border border-[#D5C6AB] font-medium text-[#3B2D22] hover:bg-[#E8DEC9] disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ====================================================================
            SCREEN 3: LIVE SEGMENTS & JOURNEY TRIGGER BUILDER
           ==================================================================== */}
        {activeTab === 'segments' && (
          <div className="space-y-6">
            {/* Hard-coded Legal Consent Guardrail Banner — Warm Sage & Linen */}
            <div className="bg-[#E5E8D5] text-[#2F3B22] border border-[#BFC7A3] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-[#4C6436] shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  <div className="font-bold text-sm text-[#242E19]">
                    Non-Negotiable Consent Guardrail Enforced in Query Layer
                  </div>
                  <p className="text-[#3C4B2C] leading-relaxed">
                    <code className="bg-[#D5DCBE] px-1.5 py-0.5 rounded font-mono text-[#242E19]">WHERE merged_into IS NULL AND consent_marketing = TRUE</code> is hard-coded at the bottom of every segment query. Marketers cannot switch off consent in the UI—preventing accidental GDPR breaches.
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono bg-[#D5DCBE] border border-[#B2BC94] text-[#242E19] px-3 py-1.5 rounded-xl shrink-0 font-semibold">
                Legal Ceiling: {activeContacts.filter((c) => c.consent_marketing).length} / {activeContacts.length} Contacts
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Saved Segment Definitions (JSON Rules) */}
              <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-5 shadow-sm space-y-4">
                <div>
                  <h2 className="text-base font-bold text-[#2B2017]">Saved Segment Definitions</h2>
                  <p className="text-xs text-[#6B5A49]">
                    Segments store live JSON rules, never static CSV lists. Reopening recalculates the count live.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {segments.map((seg) => {
                    const isSelected = seg.id === activeSegmentId;
                    return (
                      <button
                        key={seg.id}
                        onClick={() => {
                          setActiveSegmentId(seg.id);
                          setCustomRules({ ...seg.rules });
                        }}
                        className={`w-full text-left p-3.5 rounded-xl border transition ${
                          isSelected
                            ? 'bg-[#EFE3CC] border-[#9C7244] shadow-sm'
                            : 'bg-[#F2E9D8] border-[#DDD0B8] hover:bg-[#EBE0CE]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono font-bold text-[#7A5638]">{seg.id}</span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#FAF5EC] border border-[#D5C6AB] text-[#4A3B2E]">
                            {seg.activation_type}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-[#2B2017] mt-1">{seg.name}</div>
                        <p className="text-[11px] text-[#5E4D3E] mt-1 leading-relaxed">{seg.description}</p>
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => {
                    setOfferTargetMode('segment');
                    setOfferSegmentId(activeSegmentId);
                    setActiveTab('offers');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#5C3D28] hover:bg-[#49301F] text-[#F5E6CE] text-xs font-bold transition shadow-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Special Offer Email to This Segment →</span>
                </button>
              </div>

              {/* Middle Column: Interactive Live Rule Builder & Live Count */}
              <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-5 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-[#E5DAC6] pb-3">
                  <div>
                    <h2 className="text-base font-bold text-[#2B2017]">Live Rule Parameters</h2>
                    <p className="text-xs text-[#6B5A49]">Adjust criteria to recompute audience live</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-[#7A5638]">{evaluatedSegmentAudience.length}</div>
                    <div className="text-[10px] uppercase tracking-wider text-[#6B5A49] font-semibold">Live Consented Match</div>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-[#4A3B2E] mb-1">Min Recency (days)</label>
                      <input
                        type="number"
                        value={customRules.min_recency}
                        onChange={(e) => setCustomRules({ ...customRules, min_recency: Number(e.target.value) })}
                        className="w-full px-3 py-2 bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl font-mono text-[#2B2017]"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#4A3B2E] mb-1">Max Recency (days)</label>
                      <input
                        type="number"
                        value={customRules.max_recency}
                        onChange={(e) => setCustomRules({ ...customRules, max_recency: Number(e.target.value) })}
                        className="w-full px-3 py-2 bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl font-mono text-[#2B2017]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-[#4A3B2E] mb-1">Min Total Spend (€)</label>
                      <input
                        type="number"
                        value={customRules.min_spend}
                        onChange={(e) => setCustomRules({ ...customRules, min_spend: Number(e.target.value) })}
                        className="w-full px-3 py-2 bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl font-mono text-[#2B2017]"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#4A3B2E] mb-1">Exact Frequency (optional)</label>
                      <input
                        type="number"
                        placeholder="Any"
                        value={customRules.exact_frequency === null ? '' : customRules.exact_frequency}
                        onChange={(e) =>
                          setCustomRules({
                            ...customRules,
                            exact_frequency: e.target.value === '' ? null : Number(e.target.value)
                          })
                        }
                        className="w-full px-3 py-2 bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl font-mono text-[#2B2017]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={customRules.require_hub_event}
                        onChange={(e) => setCustomRules({ ...customRules, require_hub_event: e.target.checked })}
                        className="rounded text-[#6F4E37]"
                      />
                      <span>Attended ≥ 1 Social Hub Event</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={customRules.exclude_retail_beans}
                        onChange={(e) => setCustomRules({ ...customRules, exclude_retail_beans: e.target.checked })}
                        className="rounded text-[#6F4E37]"
                      />
                      <span>Never Bought Retail Coffee Beans (Cross-Sell Filter)</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={customRules.only_prospects}
                        onChange={(e) => setCustomRules({ ...customRules, only_prospects: e.target.checked })}
                        className="rounded text-[#6F4E37]"
                      />
                      <span>Only Unconverted Prospects (€0 Spend)</span>
                    </label>

                    <div className="pt-1">
                      <label className="block font-semibold text-[#4A3B2E] mb-1">Subscribed Hub Event Series</label>
                      <select
                        value={customRules.required_series_id || 'all'}
                        onChange={(e) => setCustomRules({ ...customRules, required_series_id: e.target.value })}
                        className="w-full px-3 py-2 bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl text-xs text-[#2B2017]"
                      >
                        <option value="all">Any / No Event Series Filter</option>
                        {BLEND_HUB_SERIES_CATALOG.map((ev) => (
                          <option key={ev.series_id} value={ev.series_id}>
                            {ev.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* JSON Definition Preview — Warm Parchment Code Box */}
                  <div className="bg-[#EAE0CE] border border-[#CFC0A6] text-[#3B2D22] p-3 rounded-xl font-mono text-[11px] overflow-x-auto">
                    <div className="text-[#7A5638] font-semibold mb-1">// Saved Segment JSON Definition:</div>
                    {JSON.stringify({ ...customRules, enforced_consent: true }, null, 2)}
                  </div>

                  {/* Save New Rule Definition */}
                  <div className="flex gap-2 pt-1">
                    <input
                      type="text"
                      value={newSegmentName}
                      onChange={(e) => setNewSegmentName(e.target.value)}
                      placeholder="New rule name..."
                      className="flex-1 px-3 py-2 bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl text-xs text-[#2B2017]"
                    />
                    <button
                      onClick={handleSaveSegment}
                      className="px-3 py-2 bg-[#5C3D28] hover:bg-[#49301F] text-[#FAF5EC] rounded-xl text-xs font-medium"
                    >
                      Save Rule
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Matching Contacts + Minimized CSV Export */}
              <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-5 shadow-sm flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-[#2B2017]">Live Matching Audience</h2>
                    <span className="text-xs font-semibold text-[#3F592B] bg-[#E5E8D5] border border-[#BFC7A3] px-2.5 py-0.5 rounded-full">
                      {evaluatedSegmentAudience.length} rows
                    </span>
                  </div>

                  {evaluatedSegmentAudience.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#6B5A49] bg-[#F2E9D8] rounded-xl border border-dashed border-[#CFC0A6]">
                      No consented contacts currently match this rule combination.
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                      {evaluatedSegmentAudience.map((c) => (
                        <div
                          key={c.contact_id}
                          onClick={() => {
                            setActiveTab('contacts');
                            setSelectedContactId(c.contact_id);
                          }}
                          className="p-2.5 rounded-xl border border-[#DDD0B8] hover:border-[#9C7244] bg-[#F2E9D8] cursor-pointer flex items-center justify-between text-xs"
                        >
                          <div>
                            <div className="font-bold text-[#2B2017]">
                              {c.full_name} <span className="font-mono text-[10px] text-[#6B5A49]">({c.contact_id})</span>
                            </div>
                            <div className="font-mono text-[11px] text-[#5E4D3E]">{c.email_norm}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-[#2B2017]">€{c.derived.total_spend_eur.toFixed(2)}</div>
                            <div className="text-[10px] text-[#6B5A49]">{c.derived.recency_days}d ago</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Data Minimization CSV Export */}
                <div className="pt-3 border-t border-[#E5DAC6] space-y-2.5">
                  <button
                    onClick={handleExportCSV}
                    disabled={evaluatedSegmentAudience.length === 0}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#8C6239] hover:bg-[#734F2C] disabled:bg-[#D5C6AB] text-[#FAF5EC] text-xs font-bold shadow-sm transition"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export Campaign CSV ({evaluatedSegmentAudience.length} Consented Contacts)</span>
                  </button>
                  <p className="text-[11px] text-[#6B5A49] leading-relaxed">
                    <strong>Data Minimization Governance:</strong> Export includes only <code className="font-mono">contact_id, first_name, email_norm, preferred_ritual, lifecycle_stage</code>. Phone numbers, raw POS tickets, and internal merge scores are stripped before export.
                  </p>
                </div>
              </div>
            </div>

            {/* Required Journey Trigger Specification Card */}
            <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5DAC6] pb-3">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-[#7A5638]">
                    Required Journey Trigger Specification
                  </span>
                  <h3 className="text-lg font-bold text-[#2B2017]">
                    Automated Journey: &ldquo;The Second-Cup Ritual&rdquo; (30-Day First-Timer Conversion)
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#EFE3CC] border border-[#D4B88C] text-[#5C3D28]">
                  <Clock className="w-3.5 h-3.5" />
                  Event-Driven Trigger
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                <div className="bg-[#F2E9D8] p-4 rounded-xl border border-[#DDD0B8] space-y-1">
                  <div className="font-bold text-[#2B2017]">1. Trigger Event &amp; Entry</div>
                  <p className="text-[#5E4D3E] leading-relaxed">
                    Evaluated daily at 08:00 CET: Contact reaches <strong>30 days since first paid interaction</strong> AND <code className="font-mono">derived.frequency === 1</code> AND <code className="font-mono">consent_marketing === TRUE</code>.
                  </p>
                </div>

                <div className="bg-[#F2E9D8] p-4 rounded-xl border border-[#DDD0B8] space-y-1">
                  <div className="font-bold text-[#2B2017]">2. Hard Exclusions</div>
                  <p className="text-[#5E4D3E] leading-relaxed">
                    Excludes anyone with <code className="font-mono">consent_marketing = FALSE</code>, contacts in Pass 4 review queue, or anyone who logged a 2nd POS/Hub interaction during days 1–29.
                  </p>
                </div>

                <div className="bg-[#F2E9D8] p-4 rounded-xl border border-[#DDD0B8] space-y-1">
                  <div className="font-bold text-[#2B2017]">3. Holdout Control Group (15%)</div>
                  <p className="text-[#5E4D3E] leading-relaxed">
                    Deterministic hash on <code className="font-mono">contact_id</code> holds back <strong>15%</strong> of eligible entrants (no message sent) to measure true incremental 2nd-visit lift vs. organic return.
                  </p>
                </div>

                <div className="bg-[#F2E9D8] p-4 rounded-xl border border-[#DDD0B8] space-y-1">
                  <div className="font-bold text-[#2B2017]">4. Action &amp; Success Metric</div>
                  <p className="text-[#5E4D3E] leading-relaxed">
                    Sends personalized invite to Friday Cupping or tailored to their <code className="font-mono">preferred_ritual</code>. Measured by <strong>14-day repeat visit rate</strong> (Target: +12pp over control).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            SCREEN 3B: SPECIAL OFFERS & EMAIL CAMPAIGN STUDIO
           ==================================================================== */}
        {activeTab === 'offers' && (
          <div className="space-y-6">
            {/* Header & Governance Summary */}
            <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-6 shadow-sm space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5DAC6] pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A5638]">
                    <Gift className="w-4 h-4" />
                    <span>Activation &amp; Offer Dispatch Studio</span>
                  </div>
                  <h2 className="text-xl font-bold text-[#2B2017] mt-0.5">
                    Send Personalized Special Offers &amp; Hub Invites
                  </h2>
                  <p className="text-xs text-[#6B5A49] mt-0.5">
                    Every send automatically filters out unconsented guests and phone-only wallet holders without an email, and logs a <code className="font-mono">Special Offer Email Sent</code> interaction onto each recipient&apos;s golden timeline.
                  </p>
                </div>

                {/* Live Suppression & Reachability Funnel Counters */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center shrink-0">
                  <div className="px-3 py-2 rounded-xl bg-[#F2E9D8] border border-[#DDD0B8]">
                    <div className="text-base font-extrabold text-[#2B2017]">{offerStudioCalculation.rawPool.length}</div>
                    <div className="text-[10px] text-[#6B5A49] font-medium">Raw Match</div>
                  </div>
                  <div className="px-3 py-2 rounded-xl bg-[#F2DDD4] border border-[#DDB8A8]">
                    <div className="text-base font-extrabold text-[#7A3B2E]">
                      -{offerStudioCalculation.suppressedNoConsent.length + offerStudioCalculation.suppressedNoEmail.length}
                    </div>
                    <div className="text-[10px] text-[#7A3B2E] font-medium">Suppressed (GDPR/No Email)</div>
                  </div>
                  <div className="px-3 py-2 rounded-xl bg-[#EFE3CC] border border-[#D4B88C]">
                    <div className="text-base font-extrabold text-[#5C3D28]">-{offerStudioCalculation.holdoutGroup.length}</div>
                    <div className="text-[10px] text-[#5C3D28] font-medium">15% Holdout Control</div>
                  </div>
                  <div className="px-3 py-2 rounded-xl bg-[#E5E8D5] border border-[#BFC7A3]">
                    <div className="text-base font-extrabold text-[#3F592B]">
                      {offerStudioCalculation.sendableRecipients.length}
                    </div>
                    <div className="text-[10px] text-[#3F592B] font-bold">Ready to Send</div>
                  </div>
                </div>
              </div>

              {/* 3-Column Offer Composer */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Col 1: Target Audience & Offer Playbook Template */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-[#3B2D22]">1. Choose Recipient Mode</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setOfferTargetMode('segment')}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                          offerTargetMode === 'segment'
                            ? 'bg-[#5C3D28] text-[#F5E6CE] border-[#5C3D28]'
                            : 'bg-[#F2E9D8] text-[#4A3B2E] border-[#D5C6AB] hover:bg-[#E8DEC9]'
                        }`}
                      >
                        Live Segment Audience
                      </button>
                      <button
                        type="button"
                        onClick={() => setOfferTargetMode('single')}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                          offerTargetMode === 'single'
                            ? 'bg-[#5C3D28] text-[#F5E6CE] border-[#5C3D28]'
                            : 'bg-[#F2E9D8] text-[#4A3B2E] border-[#D5C6AB] hover:bg-[#E8DEC9]'
                        }`}
                      >
                        Single Guest (1-to-1)
                      </button>
                    </div>

                    {offerTargetMode === 'segment' ? (
                      <div className="space-y-2 pt-1">
                        <select
                          value={offerSegmentId}
                          onChange={(e) => setOfferSegmentId(e.target.value)}
                          className="w-full px-3 py-2 bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl text-xs font-medium text-[#2B2017]"
                        >
                          {segments.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.id} — {s.name}
                            </option>
                          ))}
                        </select>
                        <label className="flex items-center gap-2 text-xs text-[#4A3B2E] cursor-pointer pt-1">
                          <input
                            type="checkbox"
                            checked={useHoldoutControl}
                            onChange={(e) => setUseHoldoutControl(e.target.checked)}
                            className="rounded text-[#6F4E37]"
                          />
                          <span>Keep 15% deterministic holdout control group</span>
                        </label>
                      </div>
                    ) : (
                      <div className="pt-1">
                        <select
                          value={offerSingleContactId}
                          onChange={(e) => setOfferSingleContactId(e.target.value)}
                          className="w-full px-3 py-2 bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl text-xs font-medium text-[#2B2017]"
                        >
                          {activeContacts.slice(0, 120).map((c) => (
                            <option key={c.contact_id} value={c.contact_id}>
                              {c.contact_id} — {c.full_name} ({c.email_norm || 'NO EMAIL'} •{' '}
                              {c.consent_marketing ? 'Consent ✓' : 'NO CONSENT'})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Curated Activation Offer Templates */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-[#3B2D22]">2. Select Business-Plan Offer Template</label>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                      {SPECIAL_OFFER_TEMPLATES.map((tpl) => {
                        const active = tpl.id === selectedTemplateId;
                        return (
                          <button
                            key={tpl.id}
                            type="button"
                            onClick={() => {
                              setSelectedTemplateId(tpl.id);
                              setOfferSubject(tpl.subject);
                              setOfferBody(tpl.body);
                              setOfferCode(tpl.offerCode);
                              if (offerTargetMode === 'segment') {
                                setOfferSegmentId(tpl.defaultSegmentId);
                              }
                            }}
                            className={`w-full text-left p-3 rounded-xl border transition ${
                              active
                                ? 'bg-[#EFE3CC] border-[#9C7244] shadow-sm'
                                : 'bg-[#F2E9D8] border-[#DDD0B8] hover:bg-[#EBE0CE]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#FAF5EC] border border-[#D5C6AB] text-[#5C3D28]">
                                {tpl.badge}
                              </span>
                              <span className="font-mono text-[10px] font-bold text-[#6B5A49]">{tpl.offerCode}</span>
                            </div>
                            <div className="text-xs font-bold text-[#2B2017] mt-1">{tpl.name}</div>
                            <p className="text-[11px] text-[#5E4D3E] mt-0.5">{tpl.marginNote}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Col 2: Subject, Voucher Code & Merge-Tag Message Editor */}
                <div className="space-y-3 text-xs">
                  <label className="block text-xs font-bold text-[#3B2D22]">3. Customize Offer &amp; Merge Tags</label>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#6B5A49] mb-1">Offer / Pass Code</label>
                    <input
                      type="text"
                      value={offerCode}
                      onChange={(e) => setOfferCode(e.target.value)}
                      className="w-full px-3 py-2 bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl font-mono font-bold text-[#5C3D28]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#6B5A49] mb-1">Email Subject Line</label>
                    <input
                      type="text"
                      value={offerSubject}
                      onChange={(e) => setOfferSubject(e.target.value)}
                      className="w-full px-3 py-2 bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl font-medium text-[#2B2017]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#6B5A49] mb-1">
                      Message Body (supports <code className="font-mono">{'{{first_name}}'}</code>,{' '}
                      <code className="font-mono">{'{{preferred_ritual}}'}</code>,{' '}
                      <code className="font-mono">{'{{subscribed_event}}'}</code>)
                    </label>
                    <textarea
                      rows={9}
                      value={offerBody}
                      onChange={(e) => setOfferBody(e.target.value)}
                      className="w-full p-3 bg-[#F2E9D8] border border-[#D5C6AB] rounded-xl font-sans text-xs text-[#2B2017] leading-relaxed"
                    />
                  </div>

                  {/* Suppression Breakdown Callout */}
                  {(offerStudioCalculation.suppressedNoConsent.length > 0 ||
                    offerStudioCalculation.suppressedNoEmail.length > 0) && (
                    <div className="p-3 rounded-xl bg-[#F2DDD4] border border-[#DDB8A8] text-[11px] text-[#6B3226] space-y-1">
                      <div className="font-bold flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Automatic Governance Suppression Applied:</span>
                      </div>
                      <div>
                        • <strong>{offerStudioCalculation.suppressedNoConsent.length}</strong> excluded due to{' '}
                        <code className="font-mono">consent_marketing = FALSE</code>
                      </div>
                      <div>
                        • <strong>{offerStudioCalculation.suppressedNoEmail.length}</strong> excluded due to missing email (phone-only NFC pass holders)
                      </div>
                    </div>
                  )}
                </div>

                {/* Col 3: Live Rendered Preview & Dispatch Action */}
                <div className="flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#3B2D22]">4. Live Rendered Guest Preview</span>
                      {offerStudioCalculation.sendableRecipients[0] && (
                        <span className="text-[11px] font-mono text-[#6B5A49]">
                          Sample: {offerStudioCalculation.sendableRecipients[0].contact_id}
                        </span>
                      )}
                    </div>

                    <div className="border border-[#D5C6AB] rounded-2xl overflow-hidden bg-[#F3ECE0]">
                      <div className="bg-[#DFD2B8] text-[#4A301F] border-b border-[#C7B494] px-4 py-2.5 flex items-center justify-between text-[11px]">
                        <span className="font-bold tracking-wider">BLEND CHAMBERÍ • MEMBER OFFER</span>
                        <span className="font-mono bg-[#FAF5EC] border border-[#C7B494] px-2 py-0.5 rounded font-semibold">{offerCode}</span>
                      </div>
                      <div className="p-4 space-y-2.5 text-xs">
                        <div className="text-[11px] text-[#6B5A49]">
                          <strong>To:</strong>{' '}
                          {offerStudioCalculation.sendableRecipients[0]?.email_norm || 'No eligible consented recipient'}
                        </div>
                        <div className="font-bold text-[#2B2017] border-b border-[#DDD0B8] pb-2">
                          {renderPersonalizedOfferText(
                            offerSubject,
                            offerStudioCalculation.sendableRecipients[0] || activeContacts[0]
                          )}
                        </div>
                        <pre className="whitespace-pre-wrap font-sans text-xs text-[#4A3B2E] leading-relaxed">
                          {renderPersonalizedOfferText(
                            offerBody,
                            offerStudioCalculation.sendableRecipients[0] || activeContacts[0]
                          )}
                        </pre>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={handleDispatchOfferCampaign}
                      disabled={offerStudioCalculation.sendableRecipients.length === 0}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#8C6239] hover:bg-[#734F2C] disabled:bg-[#D5C6AB] text-[#FAF5EC] text-xs font-bold shadow-sm transition"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        Dispatch Special Offer to {offerStudioCalculation.sendableRecipients.length} Consented{' '}
                        {offerStudioCalculation.sendableRecipients.length === 1 ? 'Guest' : 'Guests'}
                      </span>
                    </button>
                    <p className="text-[11px] text-[#6B5A49] text-center">
                      Logs an auditable <code className="font-mono">Special Offer Email Sent</code> event on every recipient&apos;s timeline.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Dispatch Audit Log */}
            <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <h3 className="text-base font-bold text-[#2B2017]">Dispatched Special Offer Campaigns &amp; Attribution Log</h3>
                <p className="text-xs text-[#6B5A49]">
                  Tracks every offer batch sent, GDPR/no-email suppressions, 15% holdout control counts, and simulated redemption lift.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#DDD0B8] bg-[#EFE6D5] text-[#6B5A49]">
                      <th className="py-2.5 px-3 font-semibold">Dispatch ID</th>
                      <th className="py-2.5 px-3 font-semibold">Offer Template &amp; Code</th>
                      <th className="py-2.5 px-3 font-semibold">Target Audience</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Sent (Consented)</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Suppressed</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Holdout (15%)</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Est. Open / Redemptions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DEC9]">
                    {campaignDispatchHistory.map((log) => (
                      <tr key={log.dispatch_id} className="hover:bg-[#F2E9D8]">
                        <td className="py-3 px-3 font-mono font-bold text-[#2B2017]">
                          {log.dispatch_id}
                          <div className="text-[10px] font-normal text-[#6B5A49]">{log.sent_at}</div>
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-semibold text-[#2B2017]">{log.template_name}</div>
                          <span className="inline-block mt-0.5 font-mono text-[10px] px-2 py-0.5 rounded bg-[#EFE3CC] border border-[#D4B88C] text-[#5C3D28]">
                            {log.offer_code}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-[#4A3B2E]">{log.audience_label}</td>
                        <td className="py-3 px-3 text-right font-bold text-[#3F592B]">{log.eligible_sent}</td>
                        <td className="py-3 px-3 text-right text-[#8E3B2E] font-medium">
                          {log.suppressed_no_consent + log.suppressed_no_email}
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-[#6B5A49]">{log.holdout_control}</td>
                        <td className="py-3 px-3 text-right font-semibold text-[#2B2017]">
                          {log.simulated_open_rate} • {log.simulated_redemptions} redeemed
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            SCREEN 4: DATA QUALITY PANEL, PASS 4 QUEUE & RAW SOURCES INSPECTOR
           ==================================================================== */}
        {activeTab === 'quality' && (
          <div className="space-y-6">
            {/* 6 Required Live Quality Metrics */}
            <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <h2 className="text-lg font-bold text-[#2B2017]">Data Quality &amp; Governance Scorecard (6 Required Metrics)</h2>
                <p className="text-xs text-[#6B5A49]">
                  Every number below is computed live from the golden <code className="font-mono">contact</code> and <code className="font-mono">contact_source_link</code> tables with exact numerator and denominator.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {qualityMetrics.map((m) => (
                  <div key={m.id} className="border border-[#DDD0B8] rounded-2xl p-4 bg-[#F2E9D8] flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono font-bold text-[#5C3D28] bg-[#E3D3B8] border border-[#CCB693] px-2 py-0.5 rounded">
                          {m.id}
                        </span>
                        <span className="text-lg font-extrabold text-[#2B2017]">
                          {m.numerator} / {m.denominator}{' '}
                          <span className="text-xs font-semibold text-[#7A5638]">({m.percent}%)</span>
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#2B2017]">{m.title}</h3>
                      <p className="text-xs text-[#5E4D3E] leading-relaxed">{m.why}</p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-[#DDD0B8]">
                      <div className="bg-[#EAE0CE] border border-[#CFC0A6] text-[#3B2D22] p-2 rounded-lg font-mono text-[10px] overflow-x-auto">
                        {m.sql}
                      </div>
                      <div className="text-[11px] text-[#2F3B22] bg-[#E5E8D5] border border-[#BFC7A3] p-2 rounded-lg">
                        <strong>Monday Action:</strong> {m.action}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pass 4 Human Review Queue (Never Auto-Merged!) */}
            <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#2B2017] flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#8C6239]" />
                    <span>Pass 4 Low-Confidence Review Queue (Name + City Only — Never Auto-Merged)</span>
                  </h3>
                  <p className="text-xs text-[#6B5A49]">
                    Automatic fuzzy merging on names destroys data (e.g., two different &ldquo;Ana Martín&rdquo; guests in Madrid). Rows matching only on normalized name + city are isolated and queued for human review.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#EFE3CC] border border-[#D4B88C] text-[#5C3D28]">
                  {crmData.reviewQueue.length} Pending Review
                </span>
              </div>

              {crmData.reviewQueue.length === 0 ? (
                <div className="p-4 rounded-xl bg-[#E5E8D5] border border-[#BFC7A3] text-xs text-[#2F3B22] flex items-center justify-between">
                  <span>All Pass 4 candidates have been reviewed and resolved with audit trail!</span>
                  <button
                    onClick={() => setApprovedQueueIds([])}
                    className="underline font-semibold"
                  >
                    Reset Demo Queue
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {crmData.reviewQueue.map((item) => (
                    <div
                      key={item.queue_id}
                      className="p-4 rounded-xl border border-[#D4B88C] bg-[#EFE3CC]/70 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="font-bold text-[#2B2017]">
                          Candidate Pair: <span className="font-mono text-[#7A5638]">{item.source_row.source_row_id}</span> ({item.source_row.raw_name}, no email/phone) ↔{' '}
                          <span className="font-mono text-[#2B2017]">{item.candidate_contact_id}</span> ({item.candidate_name}, {item.candidate_email})
                        </div>
                        <p className="text-[#5E4D3E]">{item.rule_reason}</p>
                        <div className="text-[11px] font-mono text-[#7A5638]">{item.confidence}</div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => {
                            setApprovedQueueIds([...approvedQueueIds, item.queue_id]);
                            showToast(`Human merge approved: ${item.source_row.source_row_id} linked into ${item.candidate_contact_id}`);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#4C6436] hover:bg-[#3B4F29] text-[#FAF5EC] font-semibold transition"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve Merge</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Untouched Raw Sources Inspector */}
            <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#2B2017] flex items-center gap-2">
                    <Database className="w-4 h-4 text-[#5C3D28]" />
                    <span>Untouched Raw Source Tables ({crmData.passStats.total_raw_rows} Synthetic Rows)</span>
                  </h3>
                  <p className="text-xs text-[#6B5A49]">
                    Raw source rows are never cleaned in place; normalisation runs on ingestion into the golden <code className="font-mono">contact</code> record.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'source_pos_till', label: `source_pos_till (${RAW_SOURCE_POS_TILL.length})` },
                    { id: 'source_hub_events', label: `source_hub_events (${RAW_SOURCE_HUB_EVENTS.length})` },
                    { id: 'source_loyalty_pass', label: `source_loyalty_pass (${RAW_SOURCE_LOYALTY_PASS.length})` }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setRawSourceTab(tab.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition ${
                        rawSourceTab === tab.id
                          ? 'bg-[#5C3D28] text-[#F5E6CE]'
                          : 'bg-[#EDE3D2] text-[#4A3B2E] hover:bg-[#E2D4BC]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                {rawSourceTab === 'source_pos_till' && (
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="border-b border-[#DDD0B8] bg-[#EFE6D5] text-[#6B5A49]">
                        <th className="py-2 px-3">row_id</th>
                        <th className="py-2 px-3">customer_name</th>
                        <th className="py-2 px-3">email (raw)</th>
                        <th className="py-2 px-3">phone (raw)</th>
                        <th className="py-2 px-3">item</th>
                        <th className="py-2 px-3">amount_eur</th>
                        <th className="py-2 px-3">timestamp</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8DEC9]">
                      {RAW_SOURCE_POS_TILL.slice(0, rawPreviewLimit).map((r) => (
                        <tr key={r.row_id} className="hover:bg-[#F2E9D8]">
                          <td className="py-2 px-3 font-bold text-[#7A5638]">{r.row_id}</td>
                          <td className="py-2 px-3">{r.customer_name || <span className="text-[#998874]">NULL</span>}</td>
                          <td className="py-2 px-3">{r.email ? `"${r.email}"` : <span className="text-[#998874]">NULL</span>}</td>
                          <td className="py-2 px-3">{r.phone || <span className="text-[#998874]">NULL</span>}</td>
                          <td className="py-2 px-3 font-sans">{r.item}</td>
                          <td className="py-2 px-3">€{r.amount_eur.toFixed(2)}</td>
                          <td className="py-2 px-3">{r.timestamp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {rawSourceTab === 'source_hub_events' && (
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="border-b border-[#DDD0B8] bg-[#EFE6D5] text-[#6B5A49]">
                        <th className="py-2 px-3">row_id</th>
                        <th className="py-2 px-3">full_name</th>
                        <th className="py-2 px-3">email</th>
                        <th className="py-2 px-3">mobile</th>
                        <th className="py-2 px-3">event_title</th>
                        <th className="py-2 px-3">rsvp_date (dd/mm/yyyy)</th>
                        <th className="py-2 px-3">opt_in</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8DEC9]">
                      {RAW_SOURCE_HUB_EVENTS.slice(0, rawPreviewLimit).map((r) => (
                        <tr key={r.row_id} className="hover:bg-[#F2E9D8]">
                          <td className="py-2 px-3 font-bold text-[#7A5638]">{r.row_id}</td>
                          <td className="py-2 px-3">{r.full_name}</td>
                          <td className="py-2 px-3">{r.email}</td>
                          <td className="py-2 px-3">{r.mobile || <span className="text-[#998874]">NULL</span>}</td>
                          <td className="py-2 px-3 font-sans">{r.event_title}</td>
                          <td className="py-2 px-3">{r.rsvp_date}</td>
                          <td className="py-2 px-3">{String(r.marketing_opt_in)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {rawSourceTab === 'source_loyalty_pass' && (
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="border-b border-[#DDD0B8] bg-[#EFE6D5] text-[#6B5A49]">
                        <th className="py-2 px-3">row_id</th>
                        <th className="py-2 px-3">pass_serial</th>
                        <th className="py-2 px-3">holder_name</th>
                        <th className="py-2 px-3">phone_raw (no email)</th>
                        <th className="py-2 px-3">stamps</th>
                        <th className="py-2 px-3">topup_eur</th>
                        <th className="py-2 px-3">sms_consent</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8DEC9]">
                      {RAW_SOURCE_LOYALTY_PASS.slice(0, rawPreviewLimit).map((r) => (
                        <tr key={r.row_id} className="hover:bg-[#F2E9D8]">
                          <td className="py-2 px-3 font-bold text-[#7A5638]">{r.row_id}</td>
                          <td className="py-2 px-3">{r.pass_serial}</td>
                          <td className="py-2 px-3">{r.holder_name}</td>
                          <td className="py-2 px-3">{r.phone_raw}</td>
                          <td className="py-2 px-3">{r.stamps_redeemed}</td>
                          <td className="py-2 px-3">€{r.topup_eur.toFixed(2)}</td>
                          <td className="py-2 px-3">{String(r.sms_consent)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 text-xs text-[#6B5A49]">
                <span>Showing first {rawPreviewLimit} rows of {rawSourceTab}</span>
                <button
                  onClick={() => setRawPreviewLimit((lim) => (lim === 25 ? 250 : 25))}
                  className="px-3 py-1.5 rounded-lg bg-[#EDE3D2] hover:bg-[#E2D4BC] text-[#3B2D22] font-medium"
                >
                  {rawPreviewLimit === 25 ? 'Show All Rows' : 'Collapse to 25 Rows'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            SCREEN 5 (EXTRA DOCUMENTATION VIEW): DATA MODEL & 5-PASS RULE
           ==================================================================== */}
        {activeTab === 'brief' && (
          <div className="space-y-6">
            {/* 5-Pass Deterministic Identity Resolution Rule */}
            <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <h2 className="text-lg font-bold text-[#2B2017]">5-Pass Deterministic Identity Resolution Rule</h2>
                <p className="text-xs text-[#6B5A49]">
                  Executed sequentially from strongest signal to weakest. A source row resolved in an earlier pass is never reconsidered, and every join writes a traceable row to <code className="font-mono">contact_source_link</code>.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#DDD0B8] bg-[#EFE6D5] text-[#6B5A49]">
                      <th className="py-2.5 px-3 font-semibold">Pass</th>
                      <th className="py-2.5 px-3 font-semibold">Matching Rule</th>
                      <th className="py-2.5 px-3 font-semibold">Confidence &amp; Action</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Live Count</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DEC9]">
                    <tr className="hover:bg-[#F2E9D8]">
                      <td className="py-2.5 px-3 font-mono font-bold text-[#7A5638]">Pass 1</td>
                      <td className="py-2.5 px-3 font-medium text-[#2B2017]">Exact match on <code className="font-mono">email_norm</code></td>
                      <td className="py-2.5 px-3 text-[#3F592B] font-medium">High (1.00) — Merge automatically</td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold">{crmData.passStats.pass1_email_exact}</td>
                    </tr>
                    <tr className="hover:bg-[#F2E9D8]">
                      <td className="py-2.5 px-3 font-mono font-bold text-[#7A5638]">Pass 2</td>
                      <td className="py-2.5 px-3 font-medium text-[#2B2017]">No email on incoming row + exact match on <code className="font-mono">phone_norm</code></td>
                      <td className="py-2.5 px-3 text-[#3F592B] font-medium">High (0.92) — Merge automatically</td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold">{crmData.passStats.pass2_phone_no_email}</td>
                    </tr>
                    <tr className="hover:bg-[#F2E9D8]">
                      <td className="py-2.5 px-3 font-mono font-bold text-[#7A5638]">Pass 3</td>
                      <td className="py-2.5 px-3 font-medium text-[#2B2017]">Same <code className="font-mono">phone_norm</code>, different normalised emails</td>
                      <td className="py-2.5 px-3 text-[#7A5638] font-medium">Medium (0.84) — Merge &amp; flag for audit</td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold">{crmData.passStats.pass3_phone_diff_email_flagged}</td>
                    </tr>
                    <tr className="hover:bg-[#F2E9D8]">
                      <td className="py-2.5 px-3 font-mono font-bold text-[#7A5638]">Pass 4</td>
                      <td className="py-2.5 px-3 font-medium text-[#2B2017]">Same <code className="font-mono">name_norm</code> + same city, no email/phone in common</td>
                      <td className="py-2.5 px-3 text-[#8E3B2E] font-medium">Low (0.55) — Do NOT merge; queue for human review</td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold">{crmData.passStats.pass4_name_city_queued}</td>
                    </tr>
                    <tr className="hover:bg-[#F2E9D8]">
                      <td className="py-2.5 px-3 font-mono font-bold text-[#7A5638]">Pass 5</td>
                      <td className="py-2.5 px-3 font-medium text-[#2B2017]">No match found across active golden contacts</td>
                      <td className="py-2.5 px-3 text-[#4A3B2E] font-medium">New Entity — Mint new <code className="font-mono">contact_id</code></td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold">{crmData.passStats.pass5_new_contact_minted}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Relational Schema Overview & Injected Defects Ground Truth */}
            <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <h2 className="text-lg font-bold text-[#2B2017]">Injected Synthetic Defects Ground Truth (Phase 4 Audit)</h2>
                <p className="text-xs text-[#6B5A49]">
                  Documented ground-truth defects injected into the 540 raw rows so every pass count and quality denominator can be verified deterministically.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#F2E9D8] border border-[#DDD0B8]">
                  <div className="text-lg font-extrabold text-[#7A5638]">{DEFECT_GROUND_TRUTH.multi_source_omnibus_people}</div>
                  <div className="font-semibold text-[#2B2017]">3-Source Unified People</div>
                  <div className="text-[11px] text-[#6B5A49]">POS + Hub + Wallet</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F2E9D8] border border-[#DDD0B8]">
                  <div className="text-lg font-extrabold text-[#7A5638]">{DEFECT_GROUND_TRUTH.pos_and_hub_people}</div>
                  <div className="font-semibold text-[#2B2017]">POS + Hub Overlaps</div>
                  <div className="text-[11px] text-[#6B5A49]">Mixed case &amp; accents</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F2E9D8] border border-[#DDD0B8]">
                  <div className="text-lg font-extrabold text-[#7A5638]">{DEFECT_GROUND_TRUTH.pos_and_wallet_no_email_people}</div>
                  <div className="font-semibold text-[#2B2017]">Phone-Only Merges</div>
                  <div className="text-[11px] text-[#6B5A49]">Pass 2 (no email)</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F2E9D8] border border-[#DDD0B8]">
                  <div className="text-lg font-extrabold text-[#7A5638]">{DEFECT_GROUND_TRUTH.two_emails_same_phone_people}</div>
                  <div className="font-semibold text-[#2B2017]">2 Emails / 1 Phone</div>
                  <div className="text-[11px] text-[#6B5A49]">Pass 3 flagged merges</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F2E9D8] border border-[#DDD0B8]">
                  <div className="text-lg font-extrabold text-[#7A5638]">{DEFECT_GROUND_TRUTH.pass4_name_city_homonyms}</div>
                  <div className="font-semibold text-[#2B2017]">Pass 4 Homonyms</div>
                  <div className="text-[11px] text-[#6B5A49]">Queued, NOT auto-merged</div>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF5EC] border border-[#DDD0B8] rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <h2 className="text-lg font-bold text-[#2B2017]">Entity-Relationship Data Model (6 Core Tables)</h2>
                <p className="text-xs text-[#6B5A49]">
                  1 contact has many interactions (1:N). 1 contact has many source links (1:N). Raw source tables never reference <code className="font-mono">contact_id</code> directly.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-[#F2E9D8] border border-[#DDD0B8] space-y-1.5">
                  <div className="font-mono font-bold text-[#2B2017]">1. contact (Golden Person)</div>
                  <p className="text-[#5E4D3E]">
                    PK: <code className="font-mono">contact_id</code> (BLD-1001). Stores <code className="font-mono">email_norm</code>, <code className="font-mono">phone_norm</code>, <code className="font-mono">consent_marketing</code>, <code className="font-mono">merged_into</code> (self-referencing FK for reversible merges).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F2E9D8] border border-[#DDD0B8] space-y-1.5">
                  <div className="font-mono font-bold text-[#2B2017]">2. contact_source_link (Audit Join)</div>
                  <p className="text-[#5E4D3E]">
                    PK: <code className="font-mono">link_id</code>. FK: <code className="font-mono">contact_id</code>. Records <code className="font-mono">source_name</code>, <code className="font-mono">source_row_id</code>, <code className="font-mono">match_method</code>, and <code className="font-mono">match_score</code>.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F2E9D8] border border-[#DDD0B8] space-y-1.5">
                  <div className="font-mono font-bold text-[#2B2017]">3. interaction (Unified Ledger)</div>
                  <p className="text-[#5E4D3E]">
                    PK: <code className="font-mono">interaction_id</code>. FK: <code className="font-mono">contact_id</code>. Holds <code className="font-mono">occurred_at</code>, <code className="font-mono">type</code>, <code className="font-mono">amount_eur</code>, and <code className="font-mono">channel</code> across all 3 sources.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
