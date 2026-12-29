export const IMAGES = {
  heroLift: '/src/assets/images/hero_athlete_lift_1798567942288.jpg',
  philosophyAthlete: '/src/assets/images/philosophy_athlete_portrait_1798567942714.jpg',
  strengthFloor: '/src/assets/images/facility_strength_floor_1798567942952.jpg',
  freeweightsTurf: '/src/assets/images/facility_freeweights_turf_1798567945568.jpg',
  recoveryZone: '/src/assets/images/facility_recovery_zone_1798567944051.jpg',
  headCoach: '/src/assets/images/head_coach_portrait_1798567945546.jpg',
} as const;

export interface ProgramItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  intensity: string;
  frequency: string;
  image: string;
  imageClass: string;
  gridClass: string;
  highlights: string[];
  weeklyFocus: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'strength-conditioning',
    index: '01',
    title: 'Strength & Conditioning',
    subtitle: 'Barbell precision · Peak power',
    description:
      'Structured progressive overload built around squat, bench, deadlift, and Olympic pulls paired with anaerobic energy systems.',
    duration: '60 min',
    intensity: 'High',
    frequency: '4–5 days / week',
    image: IMAGES.strengthFloor,
    imageClass: 'object-center scale-105 contrast-[1.08] brightness-[0.78]',
    gridClass: 'md:col-span-2 lg:col-span-7',
    highlights: [
      'Velocity-tracked barbell progressions on calibrated steel plates',
      'Periodized 12-week mesocycles reviewed every four weeks',
      'Small-group floor supervision (max 6 athletes per coach)',
    ],
    weeklyFocus: 'Lower force · Upper press · Posterior hinge · Power output',
  },
  {
    id: 'personal-training',
    index: '02',
    title: 'Personal Training',
    subtitle: '1-on-1 mastery · Biometric tracking',
    description:
      'Dedicated coach pairing with full movement screening, custom programming, macro calibration, and private suite access.',
    duration: '60 min',
    intensity: 'Tailored',
    frequency: '2–5 days / week',
    image: IMAGES.headCoach,
    imageClass: 'object-[50%_20%] brightness-[0.8] contrast-[1.12]',
    gridClass: 'md:col-span-1 lg:col-span-5',
    highlights: [
      'Full orthopedic mobility & force-plate asymmetry baseline',
      'Direct coach messaging for travel days and recovery check-ins',
      'Flexible morning, midday, and late-evening suite booking',
    ],
    weeklyFocus: 'Custom periodization aligned to your exact timeline and lifestyle',
  },
  {
    id: 'weight-loss',
    index: '03',
    title: 'Weight Loss & Transformation',
    subtitle: 'Metabolic output · Lean retention',
    description:
      'Sustainable fat loss engineered through resistance training, zone-2 aerobic conditioning, and practical Indian nutrition guidance.',
    duration: '50 min',
    intensity: 'Moderate–High',
    frequency: '4 days / week',
    image: IMAGES.philosophyAthlete,
    imageClass: 'object-[50%_22%] grayscale contrast-[1.18] brightness-[0.72]',
    gridClass: 'md:col-span-1 lg:col-span-4',
    highlights: [
      'DEXA-style circumference and body-composition checkpoints every 28 days',
      'Protein-forward meal blueprints tailored to home-cooked Indian kitchens',
      'Zero crash protocols — protect lean muscle while reducing visceral fat',
    ],
    weeklyFocus: 'Full-body resistance · Metabolic intervals · Step & recovery habits',
  },
  {
    id: 'muscle-building',
    index: '04',
    title: 'Muscle Building',
    subtitle: 'Hypertrophy mechanics · Volume discipline',
    description:
      'Evidence-led hypertrophy training emphasizing mechanical tension, full-range biomechanics, and strict tempo execution.',
    duration: '65 min',
    intensity: 'High',
    frequency: '4–6 days / week',
    image: IMAGES.heroLift,
    imageClass: 'object-[52%_32%] brightness-[0.72] contrast-[1.15]',
    gridClass: 'md:col-span-2 lg:col-span-8',
    highlights: [
      'Precision pin-loaded & plate-loaded machines plus 2–60 kg chrome dumbbells',
      'Tracked progressive logbooks across every mesocycle block',
      'Targeted weak-point specialization blocks for upper-lower or push-pull-legs',
    ],
    weeklyFocus: 'High-tension volume · Lengthened partials · Optimal recovery windows',
  },
  {
    id: 'functional-fitness',
    index: '05',
    title: 'Functional Fitness',
    subtitle: 'Athletic durability · Real-world carry',
    description:
      'Loaded carries, kettlebell ballistics, rotational core stability, and multi-planar sled work built for everyday resilience.',
    duration: '50 min',
    intensity: 'Moderate–High',
    frequency: '3–4 days / week',
    image: IMAGES.freeweightsTurf,
    imageClass: 'object-[18%_45%] brightness-[0.78] contrast-[1.1]',
    gridClass: 'md:col-span-1 lg:col-span-6',
    highlights: [
      '28-metre dark conditioning turf for prowler pushes and farmer carries',
      'Joint-friendly rotational power and unilateral balance training',
      'Ideal foundation for runners, cyclists, and weekend competitive athletes',
    ],
    weeklyFocus: 'Mobility flow · Loaded locomotion · Anti-rotation core · Work capacity',
  },
  {
    id: 'cross-training',
    index: '06',
    title: 'Cross Training',
    subtitle: 'Engine building · Mental grit',
    description:
      'High-output team conditioning fusing sled drives, ergometers, gymnastics rings, and timed barbell complexes under coach pace.',
    duration: '55 min',
    intensity: 'Maximal',
    frequency: '3–5 days / week',
    image: IMAGES.freeweightsTurf,
    imageClass: 'object-[78%_55%] grayscale-[0.45] brightness-[0.7] contrast-[1.2]',
    gridClass: 'md:col-span-1 lg:col-span-6',
    highlights: [
      'Concept2 rowers, SkiErgs, assault bikes, and heavy sandbag stations',
      'Scalable RX and foundation tracks so every member pushes safely',
      'Saturday partner team sessions designed to test grit and pacing',
    ],
    weeklyFocus: 'Mixed modal engine · Barbell cycling · Lactate tolerance · Team heat',
  },
];

export interface FacilityItem {
  id: string;
  index: string;
  name: string;
  area: string;
  summary: string;
  specs: string[];
  image: string;
  imageClass: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'strength-hall',
    index: '01',
    name: 'The Strength Hall',
    area: '6,800 sq ft',
    summary:
      'Twelve custom matte-black power racks anchored into smoked-oak Olympic lifting platforms under recessed architectural lighting.',
    specs: ['Calibrated steel plates', 'Competition power bars', 'Chalk & video-review bays'],
    image: IMAGES.strengthFloor,
    imageClass: 'object-center',
  },
  {
    id: 'free-weights',
    index: '02',
    name: 'Free-Weight & Dumbbell Gallery',
    area: '4,200 sq ft',
    summary:
      'Full run of machined chrome knurled dumbbells from 2 kg to 60 kg alongside commercial adjustable benches and cable columns.',
    specs: ['2–60 kg precision pairs', 'Dual-stack cable towers', 'Custom preacher & deadlift zones'],
    image: IMAGES.freeweightsTurf,
    imageClass: 'object-[82%_52%] scale-[1.08]',
  },
  {
    id: 'conditioning-deck',
    index: '03',
    name: 'Cardio & Sled Turf Lane',
    area: '3,400 sq ft',
    summary:
      'A 28-metre low-friction charcoal turf track paired with prowler sleds, ergometers, curved treadmills, and assault bikes.',
    specs: ['28 m prowler track', 'Curved self-powered treadmills', 'Air bikes & SkiErgs'],
    image: IMAGES.freeweightsTurf,
    imageClass: 'object-[18%_38%] scale-[1.12]',
  },
  {
    id: 'pt-studios',
    index: '04',
    name: 'Private Coaching Suites',
    area: '1,600 sq ft',
    summary:
      'Isolated, distraction-free bays dedicated strictly to 1-on-1 personal training, biomechanical assessments, and athlete prep.',
    specs: ['Private audio & lighting', 'Force-plate testing corner', 'Dedicated kit per suite'],
    image: IMAGES.heroLift,
    imageClass: 'object-[48%_28%] scale-[1.08] brightness-[0.88]',
  },
  {
    id: 'recovery-zone',
    index: '05',
    name: 'Basalt Recovery & Lockers',
    area: '2,400 sq ft',
    summary:
      'Honed black basalt plunge pools chilled to 8 °C, recessed cedar dry saunas at 88 °C, and quiet rain-shower suites.',
    specs: ['8 °C contrast cold plunge', '88 °C cedar dry sauna', 'Heated stone locker suites'],
    image: IMAGES.recoveryZone,
    imageClass: 'object-center',
  },
];

export interface TransformationStory {
  id: string;
  name: string;
  age: number;
  city: string;
  program: string;
  duration: string;
  summary: string;
  quote: string;
  image: string;
  beforeImageClass: string;
  afterImageClass: string;
  beforeStats: {
    weight: string;
    bodyFat: string;
    deadlift: string;
    restingHr: string;
  };
  afterStats: {
    weight: string;
    bodyFat: string;
    deadlift: string;
    restingHr: string;
  };
  deltaHeadline: string;
}

export const TRANSFORMATIONS: TransformationStory[] = [
  {
    id: 'rohan-kapoor',
    name: 'Rohan Kapoor',
    age: 31,
    city: 'Bengaluru',
    program: 'Weight Loss & Transformation',
    duration: '16 Weeks',
    summary: 'Software architect who traded late-night burnout for structured 6:30 AM sessions four times a week.',
    quote:
      'No gimmicks or starvation diets. My coach fixed my sleep window, built a realistic protein plan around dal and paneer, and helped me drop 11.2 kg while deadlifting heavier than I did at 22.',
    image: IMAGES.headCoach,
    beforeImageClass: 'object-[50%_20%] grayscale contrast-[0.82] brightness-[0.58] blur-[0.4px] scale-100',
    afterImageClass: 'object-[50%_18%] contrast-[1.15] brightness-[0.95] scale-[1.05]',
    beforeStats: { weight: '89.4 kg', bodyFat: '26.8%', deadlift: '85 kg', restingHr: '74 bpm' },
    afterStats: { weight: '78.2 kg', bodyFat: '16.4%', deadlift: '145 kg', restingHr: '58 bpm' },
    deltaHeadline: '−11.2 kg body weight · +60 kg deadlift',
  },
  {
    id: 'meera-nair',
    name: 'Meera Nair',
    age: 28,
    city: 'Mumbai',
    program: 'Strength & Conditioning',
    duration: '20 Weeks',
    summary: 'Distance runner seeking durable hip stability, upper-body strength, and faster marathon splits.',
    quote:
      'I walked in afraid of heavy barbells. Five months later my chronic knee pain is gone, I pulled a 1.5x bodyweight deadlift, and I shaved 14 minutes off my half-marathon time.',
    image: IMAGES.philosophyAthlete,
    beforeImageClass: 'object-[50%_22%] grayscale contrast-[0.82] brightness-[0.56] scale-100',
    afterImageClass: 'object-[50%_18%] contrast-[1.12] brightness-[0.96] scale-[1.06]',
    beforeStats: { weight: '61.0 kg', bodyFat: '27.5%', deadlift: '50 kg', restingHr: '64 bpm' },
    afterStats: { weight: '58.6 kg', bodyFat: '20.1%', deadlift: '95 kg', restingHr: '51 bpm' },
    deltaHeadline: '−7.4% body fat · +45 kg deadlift',
  },
  {
    id: 'devansh-mehta',
    name: 'Devansh Mehta',
    age: 34,
    city: 'Bengaluru',
    program: 'Muscle Building',
    duration: '24 Weeks',
    summary: 'Founder rebuilding posture, shoulder mass, and metabolic stamina after four sedentary years.',
    quote:
      'The training floor feels quiet, focused, and serious. Having every rep tracked took the guesswork out of progress — the mirror finally caught up to the logbook.',
    image: IMAGES.heroLift,
    beforeImageClass: 'object-[52%_26%] grayscale contrast-[0.85] brightness-[0.55] scale-100',
    afterImageClass: 'object-[52%_28%] contrast-[1.16] brightness-[0.94] scale-[1.07]',
    beforeStats: { weight: '69.8 kg', bodyFat: '19.4%', deadlift: '90 kg', restingHr: '69 bpm' },
    afterStats: { weight: '75.6 kg', bodyFat: '14.2%', deadlift: '170 kg', restingHr: '55 bpm' },
    deltaHeadline: '+5.8 kg lean mass · +80 kg deadlift',
  },
];

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  credentials: string;
  bio: string;
  philosophy: string;
  image: string;
  imageClass: string;
}

export const TRAINERS: TrainerItem[] = [
  {
    id: 'vikram-deshmukh',
    name: 'Vikram Deshmukh',
    role: 'Head of Performance',
    specialization: 'Powerlifting & Barbell Mechanics',
    experience: '12 years experience',
    credentials: 'NSCA CSCS · Former National Medalist',
    bio: 'Leads programming across all Iron Cult facilities. Over twelve years coaching competitive strength athletes and executives rebuilding durable power from scratch.',
    philosophy: 'Consistency beats intensity every week of the year. Own the fundamentals until they look effortless.',
    image: IMAGES.headCoach,
    imageClass: 'object-[50%_15%] grayscale contrast-[1.15] group-hover:grayscale-0',
  },
  {
    id: 'ananya-rao',
    name: 'Ananya Rao',
    role: 'Senior Conditioning Coach',
    specialization: 'Hybrid Strength & Endurance',
    experience: '9 years experience',
    credentials: 'EXOS XPS · CrossFit L3',
    bio: 'Designs high-output metabolic cycles that merge heavy compound lifting with zone-2 aerobic capacity and sprint mechanics.',
    philosophy: 'Build an engine that recovers fast and a frame strong enough to use it.',
    image: IMAGES.philosophyAthlete,
    imageClass: 'object-[48%_16%] grayscale contrast-[1.12] group-hover:grayscale-0',
  },
  {
    id: 'kabir-sethi',
    name: 'Kabir Sethi',
    role: 'Hypertrophy Specialist',
    specialization: 'Body Composition & Biomechanics',
    experience: '10 years experience',
    credentials: 'Precision Nutrition L2 · ISSA',
    bio: 'Focuses on evidence-based muscle building, joint-safe leverage adjustments, and sustainable nutrition for demanding work schedules.',
    philosophy: 'Every set in your logbook should have a reason before you touch the iron.',
    image: IMAGES.heroLift,
    imageClass: 'object-[56%_22%] grayscale contrast-[1.18] group-hover:grayscale-0',
  },
  {
    id: 'tanya-bhatia',
    name: 'Tanya Bhatia',
    role: 'Mobility & Recovery Lead',
    specialization: 'Athletic Rehab & Contrast Therapy',
    experience: '8 years experience',
    credentials: 'FRC Mobility Specialist · MPT',
    bio: 'Oversees movement screening, post-injury return to lifting, and structured sauna/cold-plunge recovery protocols.',
    philosophy: 'You do not grow on the platform — you grow when you recover well enough to return stronger.',
    image: IMAGES.recoveryZone,
    imageClass: 'object-[52%_32%] grayscale contrast-[1.12] group-hover:grayscale-0',
  },
];

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPricePerMonth: number;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'BASIC',
    tagline: 'Unrestricted access to the iron floor.',
    monthlyPrice: 999,
    annualPricePerMonth: 849,
    features: [
      'Full access to Strength Hall & Free-Weight Gallery',
      'Cardio Deck & 28 m Conditioning Turf',
      'Digital workout logbook & movement library',
      'Locker rooms & rain-shower suites',
      'Standard hours (05:00 – 23:00 daily)',
    ],
    ctaLabel: 'Choose Basic',
  },
  {
    id: 'pro',
    name: 'PRO',
    tagline: 'Structured coaching, classes & recovery.',
    monthlyPrice: 1999,
    annualPricePerMonth: 1699,
    recommended: true,
    features: [
      'Everything included in Basic membership',
      'Unlimited Cross Training & Functional classes',
      'Monthly body-composition & strength check-in',
      'Cedar dry sauna & cold-plunge recovery access',
      'Extended 24/7 keycard access + 2 guest passes/month',
    ],
    ctaLabel: 'Choose Pro',
  },
  {
    id: 'elite',
    name: 'ELITE',
    tagline: 'Total transformation with dedicated 1-on-1 coaching.',
    monthlyPrice: 3499,
    annualPricePerMonth: 2974,
    features: [
      'Everything included in Pro membership',
      '4 Private 1-on-1 Personal Training sessions / month',
      'Custom Indian nutrition & macro blueprint',
      'Priority booking inside Private Coaching Suites',
      'Dedicated laundry locker & unlimited guest passes',
    ],
    ctaLabel: 'Choose Elite',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
  metric: string;
  image: string;
  imageClass: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Aarav Kulkarni',
    role: 'Product Lead · Member 18 months',
    location: 'Bengaluru',
    rating: 5,
    quote:
      'Every commercial gym feels like a crowded mall. Iron Cult feels like stepping into a private athletic sanctuary — calibrated steel, zero waiting for racks, and coaches who actually watch your bar path.',
    metric: '+45 kg squat total',
    image: IMAGES.headCoach,
    imageClass: 'object-[50%_18%]',
  },
  {
    id: 't2',
    name: 'Neha Singhania',
    role: 'Architect · Member 14 months',
    location: 'Mumbai',
    rating: 5,
    quote:
      'The sauna and cold plunge completely changed how my body handles heavy training weeks. I train four mornings before site visits and finish with more energy than I started.',
    metric: '190 consecutive sessions',
    image: IMAGES.philosophyAthlete,
    imageClass: 'object-[50%_16%]',
  },
  {
    id: 't3',
    name: 'Siddharth Verma',
    role: 'Chartered Accountant · Member 11 months',
    location: 'Bengaluru',
    rating: 5,
    quote:
      'Dropped 9.5 kg over two blocks without ever giving up home meals. Having structured numbers inside the Pro plan kept me accountable during tax season.',
    metric: '−9.5 kg in 16 weeks',
    image: IMAGES.heroLift,
    imageClass: 'object-[55%_20%]',
  },
  {
    id: 't4',
    name: 'Priya Menon',
    role: 'Physiotherapist · Member 2 years',
    location: 'Bengaluru',
    rating: 5,
    quote:
      'As a clinician, I notice poor programming immediately. The coaching team here prioritizes joint longevity, crisp bracing, and measured progressions over mindless exhaustion.',
    metric: '2.0× BW hip thrust',
    image: IMAGES.philosophyAthlete,
    imageClass: 'object-[48%_28%] grayscale',
  },
  {
    id: 't5',
    name: 'Karan Malhotra',
    role: 'Creative Director · Member 9 months',
    location: 'Mumbai',
    rating: 5,
    quote:
      'Architecture, lighting, music volume, and raw equipment quality — nothing feels accidental. It is easily the highest standard training environment I have experienced in India.',
    metric: '100 kg bench achieved',
    image: IMAGES.headCoach,
    imageClass: 'object-[50%_26%] contrast-[1.2]',
  },
];

export const CLUB_STATS = [
  { value: 18400, suffix: '', label: 'Square feet of training floor', format: 'comma' as const },
  { value: 2800, suffix: '+', label: 'Active committed members', format: 'comma' as const },
  { value: 14, suffix: '', label: 'Certified strength coaches', format: 'plain' as const },
  { value: 94, suffix: '%', label: '12-month member retention', format: 'plain' as const },
];
