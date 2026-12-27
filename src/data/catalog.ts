export type CatalogCategory = 'all' | 'rudraksha' | 'precious' | 'semi-precious';

export type EnquiryFocus =
  | 'Rudraksha Piece Enquiry'
  | 'Precious Gemstone (Navaratna)'
  | 'Semi-Precious Gemstone'
  | 'Complimentary Initial Consultation'
  | 'Astrology / Numerology Consultation';

export interface RudrakshaOffering {
  id: string;
  range: string;
  availability: string;
  title: string;
  summary: string;
  ctaLabel: string;
  enquiryFocus: EnquiryFocus;
  accessionCode: string;
  traditionalContext: string;
  inspectionPoints: string[];
  originNote: string;
}

export interface PreciousGemstone {
  id: string;
  classification: string;
  planet: string;
  name: string;
  sanskritName: string;
  summary: string;
  materialType: 'Crystalline Mineral' | 'Organic Gem Material';
  mineralGroup: string;
  colorRange: string;
  disclosureNote: string;
  hardnessMohs: string;
}

export interface SemiPreciousGemstone {
  id: string;
  name: string;
  summary: string;
  mineralFamily: string;
  colorNotes: string;
  typicalOriginNote: string;
  hardnessMohs: string;
}

export interface JournalEssay {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  ctaLabel: string;
  ctaTarget: 'enquiry' | 'authenticity';
  enquiryFocus?: EnquiryFocus;
  byline: string;
  publishedNote: string;
  pullQuote: string;
  paragraphs: string[];
}

export interface ConsultationService {
  id: string;
  title: string;
  description: string;
  icon: 'sparkles' | 'hash' | 'gem' | 'flower';
  enquiryFocus: EnquiryFocus;
  suggestedPrep: string;
}

export interface HousePolicy {
  id: string;
  title: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
}

export const EDITORIAL_IMAGES = {
  hero: '/src/assets/images/hero_still_life_1798378127331.jpg',
  rudraksha: '/src/assets/images/rudraksha_macro_1798378127124.jpg',
  precious: '/src/assets/images/precious_gemstones_1798378129130.jpg',
  semiPrecious: '/src/assets/images/semi_precious_gemstones_1798378128435.jpg',
  consultation: '/src/assets/images/consultation_desk_1798378128140.jpg',
} as const;

export const RUDRAKSHA_OFFERINGS: RudrakshaOffering[] = [
  {
    id: 'foundational-mukhi',
    range: '1 – 7 Mukhi',
    availability: 'Available · Enquire',
    title: 'Foundational Mukhi Beads',
    summary:
      '1 Mukhi (Shiva), 2 Mukhi (unity), 3 Mukhi (Agni), 4 Mukhi (knowledge), 5 Mukhi (spiritual practice), 6 Mukhi (discipline), and 7 Mukhi (Lakshmi symbolism).',
    ctaLabel: 'Enquire About This Rudraksha',
    enquiryFocus: 'Rudraksha Piece Enquiry',
    accessionCode: 'NV-RD-0107',
    traditionalContext:
      'Widely worn in everyday contemplative and traditional practices. Each Mukhi count carries distinct cultural and textual associations shared purely as traditional symbolism.',
    inspectionPoints: [
      'Natural longitudinal lines verified from pole to pole under magnification',
      'Mouth and tail openings checked for natural formation without carving',
      'Surface density, weight, and dimensions recorded for the exact bead',
      'Close-up natural daylight photographs shared before confirmation',
    ],
    originNote: 'Nepali and Java/Indonesian varieties available with sourcing records where established.',
  },
  {
    id: 'higher-mukhi',
    range: '8 – 14 Mukhi',
    availability: 'Piece-Specific',
    title: 'Higher Mukhi Beads',
    summary:
      '8 Mukhi (Ganesha), 9 Mukhi (Durga), 10 Mukhi (Vishnu), 11 Mukhi (Ekadash Rudra), 12 Mukhi (Surya), 13 Mukhi (Kamadeva), and 14 Mukhi (intuition and discernment).',
    ctaLabel: 'Enquire About This Rudraksha',
    enquiryFocus: 'Rudraksha Piece Enquiry',
    accessionCode: 'NV-RD-0814',
    traditionalContext:
      'Sought after for specific traditional practices and personal study. Higher Mukhi beads occur less frequently in nature and vary considerably in shape, clarity of lines, and maturity.',
    inspectionPoints: [
      'Individual ridge count mapped clearly across every face',
      'Inspection for composite alteration, filling, or added lines',
      'Independent X-ray / laboratory testing certificate available per piece where issued',
      'Exact measurements (length, breadth, weight in grams) disclosed upfront',
    ],
    originNote: 'Origin shared only when backed by direct sourcing records or laboratory documentation.',
  },
  {
    id: 'rare-mukhi',
    range: '15 – 21 Mukhi',
    availability: 'Sourcing on Request',
    title: 'Special-Order Rare Mukhi',
    summary:
      'Collector Mukhi beads arranged strictly on special-order enquiry, subject to actual availability, clear multi-angle photos, and verification.',
    ctaLabel: 'Request Availability',
    enquiryFocus: 'Rudraksha Piece Enquiry',
    accessionCode: 'NV-RD-1521',
    traditionalContext:
      'Rare collector specimens encountered infrequently during harvest cycles. Never listed as generic stock because every bead has unique geometry and provenance.',
    inspectionPoints: [
      'Multi-angle macro video and daylight stills provided for evaluation',
      'Mandatory verification discussion prior to reservation',
      'Documentation review confirming natural seed chambers where supported',
      'Realistic sourcing timeline communicated transparently on enquiry',
    ],
    originNote: 'Arranged individually via our Hubli desk with full verification transparency.',
  },
  {
    id: 'joined-forms',
    range: 'Joined Forms',
    availability: 'Verified Natural',
    title: 'Gauri Shankar, Garbh Gauri & Trijuti',
    summary:
      'Naturally joined two- and three-bead formations. Carefully inspected to confirm natural growth rather than artificial assembly.',
    ctaLabel: 'Enquire About This Piece',
    enquiryFocus: 'Rudraksha Piece Enquiry',
    accessionCode: 'NV-RD-JF01',
    traditionalContext:
      'Naturally fused botanical growths celebrated in traditional iconography for unity and balance. Because artificial gluing exists in the trade, careful joint inspection is essential.',
    inspectionPoints: [
      'Seamless organic tissue continuity examined at the joining line',
      'Absence of adhesives, resin fills, or mechanical pinning checked carefully',
      'Natural variation in bead symmetry documented across all sides',
      'Available as loose collectors’ specimens or capped for dignified wear',
    ],
    originNote: 'Each joined formation is photographed individually; never duplicated across orders.',
  },
  {
    id: 'protrusion-forms',
    range: 'Protrusion Forms',
    availability: 'Enquire',
    title: 'Ganesh, Sawar, Nag & Kamal',
    summary:
      'Distinctive trunk-like, rider, serpent-like, and multi-protrusion formations documented with front, back, and side photography.',
    ctaLabel: 'Enquire About This Piece',
    enquiryFocus: 'Rudraksha Piece Enquiry',
    accessionCode: 'NV-RD-PF02',
    traditionalContext:
      'Naturally occurring morphological variations on Elaeocarpus ganitrus seeds. Appreciated for their rare sculptural form alongside traditional spiritual associations.',
    inspectionPoints: [
      'Front, back, and profile views documented under neutral lighting',
      'Natural attachment of protrusion confirmed without heat shaping or glue',
      'Overall balance and wearability considered for pendant or altar placement',
      'Exact structural traits described plainly—including natural imperfections',
    ],
    originNote: 'Presented strictly as individual piece-specific offerings upon request.',
  },
  {
    id: 'custom-malas',
    range: 'Malas & Origins',
    availability: 'Custom Arranged',
    title: 'Saraswati Bandh & Custom Malas',
    summary:
      'Personalised malas, Siddha-style combinations, and Nepali or Java/Indonesian varieties where origin is backed by sourcing records.',
    ctaLabel: 'Discuss a Custom Mala',
    enquiryFocus: 'Rudraksha Piece Enquiry',
    accessionCode: 'NV-RD-ML03',
    traditionalContext:
      'Composed deliberately according to personal practice, bead size comfort, and preferred thread or metal setting—whether for japa meditation or daily wear.',
    inspectionPoints: [
      'Bead diameter matched within narrow tolerance for tactile uniformity',
      'Choice of traditional silk cord, copper, sterling silver, or gold-tone capping',
      'Individual spacing, knot work, and tassel options discussed in consultation',
      'Care instructions included for long-term preservation of organic beads',
    ],
    originNote: 'Origins differentiated plainly between Nepali and Java/Indonesian bead families.',
  },
];

export const PRECIOUS_GEMSTONES: PreciousGemstone[] = [
  {
    id: 'ruby',
    classification: 'Corundum',
    planet: 'Sun',
    name: 'Ruby',
    sanskritName: 'Manikya',
    summary: 'Pinkish-red to deep red corundum. Treatment and origin disclosed per piece.',
    materialType: 'Crystalline Mineral',
    mineralGroup: 'Corundum (Al₂O₃)',
    colorRange: 'Pinkish-red, pigeon-blood, to deep crimson',
    disclosureNote: 'Unheated vs. heat-treated or glass-filled status disclosed explicitly per stone.',
    hardnessMohs: '9.0',
  },
  {
    id: 'emerald',
    classification: 'Beryl',
    planet: 'Mercury',
    name: 'Emerald',
    sanskritName: 'Panna',
    summary: 'Green to bluish-green beryl. Clarity enhancement disclosed per piece.',
    materialType: 'Crystalline Mineral',
    mineralGroup: 'Beryl (Be₃Al₂Si₆O₁₈)',
    colorRange: 'Vivid meadow green to deep bluish-green',
    disclosureNote: 'Degree of traditional cedar-oil or resin clarity enhancement stated plainly.',
    hardnessMohs: '7.5 – 8.0',
  },
  {
    id: 'blue-sapphire',
    classification: 'Corundum',
    planet: 'Saturn',
    name: 'Blue Sapphire',
    sanskritName: 'Neelam',
    summary: 'Light to deep blue corundum. Heat or untreated status shared plainly.',
    materialType: 'Crystalline Mineral',
    mineralGroup: 'Corundum (Al₂O₃)',
    colorRange: 'Cornflower, royal blue, to midnight velvet blue',
    disclosureNote: 'Thermal treatment, diffusion, or unheated status reported with any lab note.',
    hardnessMohs: '9.0',
  },
  {
    id: 'yellow-sapphire',
    classification: 'Corundum',
    planet: 'Jupiter',
    name: 'Yellow Sapphire',
    sanskritName: 'Pukhraj',
    summary: 'Pale to golden yellow corundum, described by exact carat and cut.',
    materialType: 'Crystalline Mineral',
    mineralGroup: 'Corundum (Al₂O₃)',
    colorRange: 'Pale lemon, canary, to warm golden honey',
    disclosureNote: 'Beryllium diffusion or standard heat treatment clearly distinguished from unheated stones.',
    hardnessMohs: '9.0',
  },
  {
    id: 'red-coral',
    classification: 'Organic Coral',
    planet: 'Mars',
    name: 'Red Coral',
    sanskritName: 'Moonga',
    summary: 'Organic marine coral in orange-red to deep red, cut and shape specified.',
    materialType: 'Organic Gem Material',
    mineralGroup: 'Calcium Carbonate (Biogenic)',
    colorRange: 'Oxblood, vermilion, to warm orange-red',
    disclosureNote: 'Natural undyed status vs. dyed or reconstructed material explicitly clarified.',
    hardnessMohs: '3.5',
  },
  {
    id: 'pearl',
    classification: 'Organic Nacre',
    planet: 'Moon',
    name: 'Pearl',
    sanskritName: 'Moti',
    summary: 'Organic nacre in white, cream, and rose hues; natural or cultured disclosed.',
    materialType: 'Organic Gem Material',
    mineralGroup: 'Nacre (Aragonite & Conchiolin)',
    colorRange: 'Lustrous white, warm cream, ivory, and rose overtones',
    disclosureNote: 'Natural vs. saltwater/freshwater cultured status and surface characteristics disclosed.',
    hardnessMohs: '2.5 – 4.5',
  },
  {
    id: 'hessonite',
    classification: 'Garnet',
    planet: 'Rahu',
    name: 'Hessonite',
    sanskritName: 'Gomed',
    summary: 'Grossular garnet in warm honey, orange, or cinnamon-brown tones.',
    materialType: 'Crystalline Mineral',
    mineralGroup: 'Grossular Garnet',
    colorRange: 'Warm honey, amber-orange, to deep cinnamon-brown',
    disclosureNote: 'Natural roiled/treacle internal texture described accurately per specimen.',
    hardnessMohs: '6.5 – 7.5',
  },
  {
    id: 'cats-eye',
    classification: 'Chrysoberyl',
    planet: 'Ketu',
    name: 'Cat’s Eye',
    sanskritName: 'Lehsunia',
    summary: 'Natural chrysoberyl displaying chatoyancy—a moving band of light.',
    materialType: 'Crystalline Mineral',
    mineralGroup: 'Chrysoberyl (BeAl₂O₄)',
    colorRange: 'Honey-yellow, olive-green, to golden-brown',
    disclosureNote: 'Distinguished explicitly from quartz or sillimanite cat’s eye imitations.',
    hardnessMohs: '8.5',
  },
];

export const SEMI_PRECIOUS_GEMSTONES: SemiPreciousGemstone[] = [
  {
    id: 'amethyst',
    name: 'Amethyst',
    summary: 'Purple variety of natural quartz.',
    mineralFamily: 'Quartz (SiO₂)',
    colorNotes: 'Pale lilac to deep royal violet with crisp zoning.',
    typicalOriginNote: 'Sourcing records shared when available for the exact piece.',
    hardnessMohs: '7.0',
  },
  {
    id: 'citrine',
    name: 'Citrine',
    summary: 'Yellow to golden-orange quartz.',
    mineralFamily: 'Quartz (SiO₂)',
    colorNotes: 'Soft champagne-yellow to rich Madeira golden tones.',
    typicalOriginNote: 'Natural vs. heat-treated amethyst-citrine status disclosed plainly.',
    hardnessMohs: '7.0',
  },
  {
    id: 'aquamarine',
    name: 'Aquamarine',
    summary: 'Blue to blue-green variety of beryl.',
    mineralFamily: 'Beryl',
    colorNotes: 'Translucent glacier blue to calm sea-foam green-blue.',
    typicalOriginNote: 'Gentle heating, where present, noted per specimen.',
    hardnessMohs: '7.5 – 8.0',
  },
  {
    id: 'tourmaline',
    name: 'Tourmaline',
    summary: 'Gemstone family in diverse natural hues.',
    mineralFamily: 'Borosilicate Mineral',
    colorNotes: 'Forest green, rubellite pink, indigo, and bi-color zoning.',
    typicalOriginNote: 'Exact variety and cut dimensions shared on private enquiry.',
    hardnessMohs: '7.0 – 7.5',
  },
  {
    id: 'peridot',
    name: 'Peridot',
    summary: 'Yellowish-green variety of olivine.',
    mineralFamily: 'Olivine',
    colorNotes: 'Lively spring-green to warm olive-chartreuse.',
    typicalOriginNote: 'Typically untreated; any notable inclusions described individually.',
    hardnessMohs: '6.5 – 7.0',
  },
  {
    id: 'garnet',
    name: 'Garnet',
    summary: 'Red, orange, and green mineral varieties.',
    mineralFamily: 'Garnet Group',
    colorNotes: 'Spessartine orange, almandine wine, pyrope crimson, and tsavorite green.',
    typicalOriginNote: 'Species identified specifically rather than grouped vaguely.',
    hardnessMohs: '6.5 – 7.5',
  },
  {
    id: 'topaz',
    name: 'Topaz',
    summary: 'Occurs in colourless, blue, and golden tones.',
    mineralFamily: 'Silicate Mineral',
    colorNotes: 'Imperial honey, crisp sky/London blue, and pure colourless.',
    typicalOriginNote: 'Irradiation or coating treatments disclosed candidly per piece.',
    hardnessMohs: '8.0',
  },
  {
    id: 'moonstone',
    name: 'Moonstone',
    summary: 'Known for soft floating adularescence.',
    mineralFamily: 'Feldspar Group',
    colorNotes: 'Milky white to translucent bodies with blue or silver sheen.',
    typicalOriginNote: 'Cabochon dome height and sheen direction shared via daylight video.',
    hardnessMohs: '6.0 – 6.5',
  },
  {
    id: 'opal',
    name: 'Opal',
    summary: 'Displays distinctive play-of-colour.',
    mineralFamily: 'Hydrated Silica',
    colorNotes: 'White, crystal, fire, and dark body tones with spectral flashes.',
    typicalOriginNote: 'Solid natural vs. doublet/triplet status always stated explicitly.',
    hardnessMohs: '5.5 – 6.5',
  },
  {
    id: 'spinel',
    name: 'Spinel',
    summary: 'Occurs in red, pink, blue, and violet.',
    mineralFamily: 'Oxide Mineral',
    colorNotes: 'Vibrant crimson, dusty lavender, cobalt, and silver-slate.',
    typicalOriginNote: 'Natural untreated character highlighted where established.',
    hardnessMohs: '8.0',
  },
  {
    id: 'natural-zircon',
    name: 'Natural Zircon',
    summary: 'Natural brilliance; distinct from cubic zirconia.',
    mineralFamily: 'Nesosilicate (ZrSiO₄)',
    colorNotes: 'White, golden champagne, honey-brown, and electric blue.',
    typicalOriginNote: 'Never confused with synthetic cubic zirconia (CZ).',
    hardnessMohs: '6.5 – 7.5',
  },
  {
    id: 'tanzanite',
    name: 'Tanzanite',
    summary: 'Blue-violet variety of zoisite.',
    mineralFamily: 'Zoisite',
    colorNotes: 'Pleochroic indigo, velvety violet, and soft periwinkle blue.',
    typicalOriginNote: 'Thermal enhancement, standard in the trade, noted transparently.',
    hardnessMohs: '6.0 – 7.0',
  },
  {
    id: 'lapis-lazuli',
    name: 'Lapis Lazuli',
    summary: 'Opaque blue rock, often with pyrite flecks.',
    mineralFamily: 'Metamorphic Rock (Lazurite)',
    colorNotes: 'Deep ultramarine with golden pyrite inclusions and calcite veining.',
    typicalOriginNote: 'Natural colour vs. dye treatment clearly communicated.',
    hardnessMohs: '5.0 – 5.5',
  },
  {
    id: 'turquoise',
    name: 'Turquoise',
    summary: 'Opaque blue to green-blue mineral.',
    mineralFamily: 'Hydrous Phosphate',
    colorNotes: 'Robin’s-egg blue to earthy sage-green with optional matrix.',
    typicalOriginNote: 'Natural, stabilised, or reconstituted grade stated plainly.',
    hardnessMohs: '5.0 – 6.0',
  },
  {
    id: 'labradorite',
    name: 'Labradorite',
    summary: 'Known for flashes of labradorescence.',
    mineralFamily: 'Plagioclase Feldspar',
    colorNotes: 'Smoky slate-grey illuminated by iridescent blue, gold, and teal.',
    typicalOriginNote: 'Photographed at shifting angles to capture true directional flash.',
    hardnessMohs: '6.0 – 6.5',
  },
  {
    id: 'iolite',
    name: 'Iolite',
    summary: 'Blue-violet stone known for pleochroism.',
    mineralFamily: 'Cordierite',
    colorNotes: 'Deep sapphire-violet from one angle, pale straw-grey from another.',
    typicalOriginNote: 'Untreated natural mineral appreciated for its contemplative hue.',
    hardnessMohs: '7.0 – 7.5',
  },
];

export const JOURNAL_ESSAYS: JournalEssay[] = [
  {
    id: 'understanding-mukhi',
    category: 'Rudraksha Guide',
    readTime: '4 min read',
    title: 'Understanding Mukhi: Reading the Natural Lines',
    excerpt:
      'Mukhi refers to the natural longitudinal divisions on a bead. Learn how individual inspection differs from assumptions based on size or appearance.',
    ctaLabel: 'Ask Our Guide',
    ctaTarget: 'enquiry',
    enquiryFocus: 'Rudraksha Piece Enquiry',
    byline: 'Nivira Gems Editorial Desk',
    publishedNote: 'Hubli Archive · Study Note 01',
    pullQuote:
      'Size alone never proves authenticity, nor does surface polish reveal what lies within a natural seed chamber.',
    paragraphs: [
      'The term Mukhi comes from the Sanskrit word for “face.” On a genuine Rudraksha seed, it refers to the natural longitudinal grooves that run continuously from the mouth (top aperture) to the tail (base) of the bead. These external divisions generally correspond to internal seed compartments.',
      'In casual trade, beads are often described solely by dramatic adjectives or assumed diameters. At Nivira Gems, we inspect every piece individually under neutral light. A bead’s texture, natural symmetry, density, and continuity of furrows tell far more than a distant catalogue photograph.',
      'Higher Mukhi formations and joined varieties require particular patience. Because natural rarity invites imitation—through carving, resin filling, or gluing smaller segments—we document ridges across every face and arrange independent laboratory review where appropriate.',
      'Finally, we treat traditional associations with quiet respect: planetary or deity correspondences are shared as cultural and spiritual symbolism, never as guaranteed medical, legal, or financial outcomes.',
    ],
  },
  {
    id: 'enquired-individually',
    category: 'Private Enquiry',
    readTime: '3 min read',
    title: 'Why Every Piece Is Enquired Individually',
    excerpt:
      'Every piece is individual. Its value depends on its specific characteristics, quality, documentation and availability—so we share details directly rather than listing fixed prices.',
    ctaLabel: 'Make a Private Enquiry',
    ctaTarget: 'enquiry',
    enquiryFocus: 'Complimentary Initial Consultation',
    byline: 'Nivira Gems Editorial Desk',
    publishedNote: 'Hubli Archive · Study Note 02',
    pullQuote:
      'Removing a generic cart allows conversation to return to the centre of a considered choice.',
    paragraphs: [
      'Two sapphires of identical carat weight can belong to entirely different worlds once hue saturation, crystal clarity, cutting proportions, thermal history, and laboratory documentation are compared side by side. The same is true of Rudraksha beads, where maturity and furrow definition shift from piece to piece.',
      'Listing flat public price tags alongside generic representative photographs creates false equivalence. Instead, Nivira Gems works as an editorial catalogue and consultation house. When you enquire about a stone or bead, our desk checks current physical availability and responds with details belonging strictly to that exact piece.',
      'You receive natural-light photographs, exact measurements, carat or gram weights, plain disclosures of any known treatments, and supporting certificates where they exist. Whether you proceed immediately, request alternatives, or simply continue learning, there is never pressure to purchase.',
    ],
  },
  {
    id: 'mineral-vs-organic',
    category: 'Gemology Notes',
    readTime: '5 min read',
    title: 'Mineral vs. Organic: Quiet Distinctions in Navaratna',
    excerpt:
      'How crystalline minerals like corundum and beryl differ from organic gem materials such as Pearl (Moti) and Red Coral (Moonga), and why natural Zircon is distinct from cubic zirconia.',
    ctaLabel: 'Request Gemstone Details',
    ctaTarget: 'enquiry',
    enquiryFocus: 'Precious Gemstone (Navaratna)',
    byline: 'Nivira Gems Editorial Desk',
    publishedNote: 'Hubli Archive · Study Note 03',
    pullQuote:
      'Accuracy in naming is the quietest form of respect for both the stone and the person wearing it.',
    paragraphs: [
      'Traditional Navaratna groupings bring together nine storied materials, yet from a gemological perspective they belong to remarkably different families. Ruby, Blue Sapphire, and Yellow Sapphire are all varieties of the crystalline mineral corundum; Emerald belongs to the beryl family; Hessonite is a grossular garnet; and Cat’s Eye is chatoyant chrysoberyl.',
      'By contrast, Pearl (Moti) and Red Coral (Moonga) are organic gem materials produced by living marine organisms. Their structure, lustre, Mohs hardness, and care requirements differ completely from hard crystalline minerals. They must be kept away from harsh chemicals, ultrasonic cleaners, and prolonged abrasion.',
      'Another common point of confusion surrounds natural Zircon. Despite sharing a similar sound in English, natural Zircon is a genuinely occurring zirconium silicate mineral with high dispersion and warm earth-born brilliance—completely distinct from cubic zirconia (CZ), which is a laboratory-created simulant.',
    ],
  },
  {
    id: 'trade-hubs-vs-origin',
    category: 'Sourcing & Trust',
    readTime: '4 min read',
    title: 'Trade Hubs vs. Geological Origin',
    excerpt:
      'Why a cutting or trading centre such as Bangkok is distinct from a stone’s geological origin, and how we share origin details only when backed by reliable records.',
    ctaLabel: 'Read Our Standards',
    ctaTarget: 'authenticity',
    byline: 'Nivira Gems Editorial Desk',
    publishedNote: 'Hubli Archive · Study Note 04',
    pullQuote:
      'If a detail has not been independently established, we will never present it as a certainty.',
    paragraphs: [
      'Across the gemstone trade, the name of a city or market is frequently conflated with a stone’s geological birthplace. Centres such as Bangkok, Jaipur, or Colombo serve as historic cutting, treatment, and trading hubs through which gems from many countries pass.',
      'Describing a stone as coming from a trading hub tells you where it was faceted or transacted—not necessarily the mine or geological deposit where it crystallised. Authentic provenance requires careful distinction between these two facts.',
      'At Nivira Gems, we state geological origin only when supported by reliable sourcing records or an independent gemological laboratory report tied directly to that stone. Where origin remains undetermined or merely probable, we say so plainly rather than relying on romantic labels.',
    ],
  },
];

export const CONSULTATION_SERVICES: ConsultationService[] = [
  {
    id: 'astrology',
    title: 'Astrology Consultation',
    description:
      'A thoughtful conversation around your questions within traditional astrological frameworks.',
    icon: 'sparkles',
    enquiryFocus: 'Astrology / Numerology Consultation',
    suggestedPrep: 'Date, time, and place of birth (if available) along with your main questions.',
  },
  {
    id: 'numerology',
    title: 'Numerology Consultation',
    description:
      'A traditional numerology-based discussion with clear explanation of what details are needed.',
    icon: 'hash',
    enquiryFocus: 'Astrology / Numerology Consultation',
    suggestedPrep: 'Full legal name, commonly used name, and date of birth.',
  },
  {
    id: 'gemstone-guidance',
    title: 'Gemstone Guidance',
    description:
      'Understand gemstone varieties, treatments and what to consider before selecting a stone.',
    icon: 'gem',
    enquiryFocus: 'Precious Gemstone (Navaratna)',
    suggestedPrep: 'Any stone you are already considering or questions about clarity and reports.',
  },
  {
    id: 'rudraksha-guidance',
    title: 'Rudraksha Guidance',
    description:
      'Discuss Mukhi classifications, natural forms and traditional symbolism with clarity.',
    icon: 'flower',
    enquiryFocus: 'Rudraksha Piece Enquiry',
    suggestedPrep: 'Whether you are exploring a single bead, a joined form, or a custom mala.',
  },
];

export const HOUSE_POLICIES: Record<string, HousePolicy> = {
  shipping: {
    id: 'shipping',
    title: 'Shipping & Delivery',
    subtitle: 'Insured domestic dispatch from Hubli, Karnataka',
    sections: [
      {
        heading: 'Dispatch & Packaging',
        body: 'Every selected gemstone or Rudraksha piece is carefully inspected, photographed, and packed in protective archival casing before dispatch via trusted insured couriers across India.',
      },
      {
        heading: 'Timelines',
        body: 'Ready pieces generally dispatch within 2–4 working days following final confirmation. Custom malas or special-order sourcing requests carry individual timelines shared clearly before confirmation.',
      },
      {
        heading: 'Verification on Receipt',
        body: 'Clients receive dispatch tracking details and packing photographs prior to handover. We encourage inspecting parcels upon delivery and contacting our Hubli desk promptly with any questions.',
      },
    ],
  },
  returns: {
    id: 'returns',
    title: 'Returns & Cancellations',
    subtitle: 'Transparent piece-specific terms',
    sections: [
      {
        heading: 'Before Confirmation',
        body: 'Because enquiries carry no obligation, you may pause or withdraw an enquiry at any stage before confirming a piece.',
      },
      {
        heading: 'Custom & Special-Order Items',
        body: 'Custom-strung malas, ring or pendant mountings, and rare special-order acquisitions are prepared specifically for the client. Applicable return or exchange terms are stated in writing prior to confirmation.',
      },
      {
        heading: 'Discrepancy Resolution',
        body: 'If a piece does not match its agreed written disclosure or documentation upon arrival, our desk will review it promptly and arrange a fair resolution.',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    subtitle: 'Quiet discretion for private enquiries & birth details',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you submit an enquiry or request a consultation, we collect only the details you choose to share—such as your name, contact method, piece interest, and optional birth information for traditional astrology discussions.',
      },
      {
        heading: 'How Information Is Used',
        body: 'Your details are used strictly to respond to your enquiry, prepare piece-specific photographs or notes, and coordinate requested consultations. We never sell or share client information with marketing lists.',
      },
      {
        heading: 'Local Draft History',
        body: 'In this web showcase, recent enquiries you submit are stored locally in your browser so you can review your reference numbers. You may clear them at any time.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Consultation Terms',
    subtitle: 'Scope & clarity for personal guidance sessions',
    sections: [
      {
        heading: 'Nature of Guidance',
        body: 'All consultations are rooted in traditional astrological, numerological, or spiritual frameworks offered strictly for informational reflection and personal guidance. They do not constitute medical, legal, psychological, or financial advice.',
      },
      {
        heading: 'Complimentary First Call & Extended Sessions',
        body: 'Initial conversations are complimentary and brief, helping clarify your focus with no obligation to purchase. Extended telephone sessions require prior scheduling with scope and duration confirmed beforehand.',
      },
      {
        heading: 'No Guaranteed Outcomes',
        body: 'Gemstones and Rudraksha beads are offered as natural objects valued for craftsmanship, beauty, and traditional symbolism. No specific material or life outcome is promised or guaranteed.',
      },
    ],
  },
};
