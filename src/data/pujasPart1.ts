import type { Puja } from '../types';
import { IMAGES } from './images';
import { buildStandardPackages } from './packages';

const DEFAULT_INCLUDED = [
  'Experienced, traditionally trained Vedic pandits from Ujjain',
  'Complete fresh puja samagri, flowers, and pure ghee',
  'Personalized sankalp in the devotee’s name and gotra',
  'Guidance on traditional attire, timing, and ritual etiquette',
  'Sacred prasad and blessing thread (mauli) after puja',
  'Dedicated coordination support prior to arrival in Ujjain',
];

export const PUJAS_PART_1: Puja[] = [
  {
    id: 'puja-mangal-dosh',
    slug: 'mangal-dosh-puja',
    name: 'Mangal Dosh Puja',
    sanskritName: 'मंगल दोष पूजा',
    category: 'dosh-nivaran-pujas',
    shortDescription:
      'Traditional Vedic Mars pacification ritual performed near Ujjain’s revered Mangalnath tradition with sankalp and havan.',
    intro:
      'Mangal Dosh Puja is one of Ujjain’s most deeply rooted Vedic ceremonies, performed with devotion to honor Lord Mangala and seek inner balance and harmony within family life.',
    image: IMAGES.havanRitual,
    imageAlt: 'Traditional Mangal Dosh havan fire ceremony with red flowers and copper kalash in Ujjain',
    startingPrice: 3100,
    duration: '2 – 3 Hours',
    popularity: 99,
    featured: true,
    location: 'Near Mangalnath Temple & Shipra Banks, Ujjain',
    recommendedDays: 'Tuesdays, Angarki Chaturthi & auspicious Shukla Paksha days',
    muhuratNote:
      'Morning hours between sunrise and Abhijit Muhurat are traditionally preferred. Exact auspicious timing is reviewed once you choose a preferred date.',
    about: [
      'In classical Hindu astrology (Jyotisha), Ujjain holds special heritage as the sacred city historically associated with Mangala (Mars). Devotees from across India and abroad travel here to offer prayers when Mars occupies specific houses in a birth chart, commonly referred to as Mangal Dosh or Kuja Dosh.',
      'Our arrangements bring together learned Vedic pandits who follow authentic scripture-based steps—beginning with Gauri-Ganesh invocation, Punyahavachan, and Navgraha sthapan, followed by Mangal mantra jaap and a dedicated havan offering.',
      'All rituals are offered respectfully as spiritual observances encouraging steadiness, humility, and family goodwill rather than guaranteed worldly outcomes.',
    ],
    significance:
      'According to Puranic texts such as the Skanda Purana, the sacred soil of Avanti (Ujjain) has long been connected to the worship of Lord Mangala and Lord Shiva. Offering red flowers, copper vessels, and disciplined Vedic chanting in this city is regarded as an especially meaningful expression of reverence.',
    whyPerformed: [
      'To seek calm, emotional balance, and harmonious understanding in personal and family relationships',
      'As a traditional observance prior to marriage discussions or important life milestones',
      'To honor Lord Mangala according to ancestral Hindu customs and Jyotisha guidance',
      'To express gratitude and cultivate patience during demanding phases of life',
    ],
    whoShouldConsider: [
      'Individuals whose traditional kundali consultation mentions Mangal or Angarak influence',
      'Families preparing for upcoming matrimonial alliances who wish to observe ancestral customs',
      'Devotees visiting Ujjain seeking a sincere, guided Vedic ceremony at the Shipra banks',
    ],
    traditionalBenefits: [
      'Cultivates mental calm, steadiness, and patience according to Vedic traditions',
      'Honors planetary harmony through sacred fire (Agni) and mantra vibration',
      'Offers spiritual reassurance and shared family devotion during transitions',
      'Connects devotees with Ujjain’s unbroken temple heritage and priestly guidance',
    ],
    vidhiSteps: [
      { title: 'Snan & Traditional Attire', detail: 'Devotees arrive freshly bathed; red, saffron, ivory, or yellow traditional attire is customarily worn.' },
      { title: 'Sankalp & Gauri-Ganesh Puja', detail: 'The presiding acharya recites the formal sankalp stating your name, gotra, and devotional intention.' },
      { title: 'Kalash & Navgraha Sthapan', detail: 'Sacred copper kalash and nine-planet mandala are consecrated with flowers, akshat, and hymns.' },
      { title: 'Mangal Mantra Jaap & Abhishek', detail: 'Prescribed Vedic hymns honoring Lord Mangala and Lord Shiva are chanted with rhythmic offerings.' },
      { title: 'Havan & Poorna Ahuti', detail: 'Herbal samagri, black sesame, and pure ghee are offered into the sacred fire culminating in Aarti.' },
      { title: 'Prasad & Blessing', detail: 'Devotees receive sacred tilak, mauli thread, and prasad along with traditional daan guidance.' },
    ],
    samagri: [
      'Copper Kalash with coconut & fresh mango leaves',
      'Red cloth (vastra), kumkum, sindoor & sandalwood',
      'Red hibiscus or rose petals & fresh marigold garlands',
      'Masoor dal (red lentils), jaggery & whole wheat grains',
      'Pure cow ghee, havan samagri & dried mango wood',
      'Camphor, incense, brass diya & cotton wicks',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(3100, '2 – 3 Hours'),
    faqs: [
      {
        question: 'Can Mangal Dosh Puja be performed only on Tuesdays?',
        answer: 'Tuesday is traditionally most favored, though other auspicious dates in the Hindu panchang can also be selected in consultation with the pandit.',
      },
      {
        question: 'What attire should devotees wear for this ritual?',
        answer: 'Traditional Indian attire such as dhoti-kurta, kurta-pajama, or saree/salwar suit in red, saffron, yellow, or white is customarily recommended.',
      },
      {
        question: 'Does this puja guarantee marriage or specific life changes?',
        answer: 'No. Hindu rituals are sincere acts of faith, discipline, and traditional observance; no specific worldly or personal outcome can be guaranteed.',
      },
    ],
    reviews: [
      {
        id: 'rev-md-1',
        name: 'Rohan & Neha Kulkarni (Sample Review)',
        city: 'Pune',
        rating: 5,
        comment: 'The pandit explained each mantra gently in Hindi so our entire family understood the meaning behind every offering. Very serene arrangements near the river.',
        date: 'November 2026',
      },
      {
        id: 'rev-md-2',
        name: 'Ananya Deshmukh (Sample Review)',
        city: 'Bengaluru',
        rating: 5,
        comment: 'Calm, respectful, and completely unhurried. Everything from samagri to seating was thoughtfully prepared before we arrived.',
        date: 'October 2026',
      },
    ],
    relatedSlugs: ['bhat-puja', 'angarak-dosh-puja', 'mangalnath-puja'],
  },
  {
    id: 'puja-bhat',
    slug: 'bhat-puja',
    name: 'Bhat Puja',
    sanskritName: 'भात पूजा',
    category: 'dosh-nivaran-pujas',
    shortDescription:
      'Ujjain’s distinctive sacred rice (bhat) offering ceremony performed with deep reverence in the Mangalnath tradition.',
    intro:
      'Unique to Ujjain’s sacred heritage, Bhat Puja involves offering cooling cooked rice alongside traditional herbs, flowers, and Vedic chanting to honor Lord Mangalnath.',
    image: IMAGES.rudrabhishek,
    imageAlt: 'Sacred offering on a Shivalinga surrounded by fresh bilva leaves and marigold blossoms',
    startingPrice: 4100,
    duration: '2.5 – 3 Hours',
    popularity: 96,
    featured: true,
    location: 'Mangalnath Tradition, Ujjain, Madhya Pradesh',
    recommendedDays: 'Tuesdays, Purnima & auspicious morning muhurats',
    muhuratNote:
      'Traditionally conducted before noon so the fresh rice offering (bhat) can be prepared cleanly at sunrise and presented with calm morning chants.',
    about: [
      'Bhat Puja is a centuries-old devotional practice particularly celebrated in Ujjain. Because Mars (Mangala) is traditionally symbolized by fiery energy (Agni tattva), cooling cooked rice (bhat) blended with select sacred offerings is presented to honor balance and serenity.',
      'Our experienced pandits prepare the entire puja altar carefully, guiding devotees step by step through the sankalp, abhishek, bhat shringar, mantra recitation, and concluding aarti.',
    ],
    significance:
      'Among the sacred cities of India, Ujjain is uniquely renowned for Bhat Puja. The ritual reflects the timeless Indian philosophy of balancing intense energy with cool, nourishing devotion and humility.',
    whyPerformed: [
      'To observe Ujjain’s unique ancestral tradition of cooling fiery planetary alignments',
      'When advised by family elders or traditional Vedic astrologers regarding Mars placements',
      'As a heartfelt prayer for calm temperament and household peace',
    ],
    whoShouldConsider: [
      'Devotees seeking the authentic Ujjain-specific Bhat Puja experience',
      'Families observing Mangal-related rituals prior to life milestones',
      'Pilgrims wishing to offer a reverent Shivalinga shringar with traditional chants',
    ],
    traditionalBenefits: [
      'Symbolically fosters coolness, patience, and balanced temperament in tradition',
      'Honors both Lord Shiva and Lord Mangala in a single harmonious ceremony',
      'Preserves one of Madhya Pradesh’s most cherished living Vedic traditions',
    ],
    vidhiSteps: [
      { title: 'Preparation of Sacred Bhat', detail: 'Freshly cooked plain rice is ritually prepared with pure water and cooling aromatic ingredients.' },
      { title: 'Ganesh & Kalash Invocation', detail: 'Opening prayers seek clarity and removal of obstacles before the main sankalp.' },
      { title: 'Panchamrit Abhishek', detail: 'Milk, curd, ghee, honey, and sacred water are gently offered with Rudram excerpts.' },
      { title: 'Bhat Shringar Offering', detail: 'The prepared rice is reverently offered in traditional floral and herbal formation.' },
      { title: 'Mangal Mantra & Aarti', detail: 'Vedic chanting concludes with lamp aarti, pushpanjali, and sacred prasad.' },
    ],
    samagri: [
      'Freshly cooked unspiced sacred rice (bhat)',
      'Panchamrit ingredients (milk, curd, ghee, honey, sugar)',
      'Bilva leaves, red flowers & sandalwood paste',
      'Copper kalash, betel leaves, kumkum & akshat',
      'Pure ghee diya, incense & camphor',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(4100, '2.5 – 3 Hours'),
    faqs: [
      {
        question: 'Do we need to cook the rice ourselves?',
        answer: 'No. In our sample full-service arrangements, the sacred bhat and all fresh puja samagri are thoughtfully prepared ahead of your scheduled time.',
      },
      {
        question: 'How is Bhat Puja different from Mangal Dosh Puja?',
        answer: 'While both honor Lord Mangala, Bhat Puja specifically features the signature cooling cooked-rice (bhat) shringar offering closely associated with Ujjain’s Mangalnath heritage.',
      },
    ],
    reviews: [
      {
        id: 'rev-bh-1',
        name: 'Siddharth & Pooja Verma (Sample Review)',
        city: 'Ahmedabad',
        rating: 5,
        comment: 'We had heard so much about Ujjain’s Bhat Puja and the ceremony felt deeply peaceful and authentic.',
        date: 'December 2026',
      },
    ],
    relatedSlugs: ['mangal-dosh-puja', 'mangalnath-puja', 'mahamangal-puja'],
  },
  {
    id: 'puja-kaal-sarp',
    slug: 'kaal-sarp-dosh-puja',
    name: 'Kaal Sarp Dosh Puja',
    sanskritName: 'काल सर्प दोष पूजा',
    category: 'dosh-nivaran-pujas',
    shortDescription:
      'Revered Vedic Rahu-Ketu and Shiva worship performed in Ujjain with silver serpent symbols, mantra jaap, and havan.',
    intro:
      'Devotees across the globe visit Ujjain to offer Kaal Sarp Dosh Puja, honoring Lord Mahakaleshwar alongside Rahu and Ketu through disciplined Vedic chanting and sacred offerings.',
    image: IMAGES.shipraGhat,
    imageAlt: 'Evening lamps reflecting on the sacred Shipra River ghats in Ujjain',
    startingPrice: 5100,
    duration: '3 – 4 Hours',
    popularity: 98,
    featured: true,
    location: 'Shipra River Ghats & Temple Pavilion, Ujjain',
    recommendedDays: 'Amavasya, Nag Panchami, Mondays & Shukla Paksha auspicious days',
    muhuratNote:
      'Early morning sessions near the river ghat offer a quiet, meditative atmosphere well suited for extended Rahu-Ketu and Shiva recitations.',
    about: [
      'In traditional Jyotisha, when all seven classical planets appear positioned between the lunar nodes Rahu and Ketu in a natal chart, elders often recommend a devotional Kaal Sarp Shanti ceremony.',
      'Ujjain—graced by Shri Mahakaleshwar, considered Lord of Time (Maha-Kaal)—is traditionally revered as one of the premier pilgrimage towns for this ritual. Our pandits conduct the ceremony calmly with Nag-Nagin symbols, Navgraha worship, Mahamrityunjaya chanting, and havan.',
    ],
    significance:
      'In Sanatana tradition, Lord Shiva wears the sacred serpent harmoniously around his neck, symbolizing mastery over restlessness and fear. Worshiping Shiva alongside Rahu and Ketu in Ujjain honors equilibrium and inner fortitude.',
    whyPerformed: [
      'To seek calm, focus, and perseverance during perceived periods of repeated hurdles',
      'As a traditional spiritual observance recommended in classical Jyotisha consultations',
      'To offer sincere prayers honoring Lord Shiva and the lunar nodes at Mahakal Nagri',
    ],
    whoShouldConsider: [
      'Devotees whose traditional birth chart consultation highlights Rahu-Ketu axis alignment',
      'Pilgrims planning a meaningful spiritual day along the sacred Shipra River',
    ],
    traditionalBenefits: [
      'Encourages inner steadiness, patience, and devotional clarity',
      'Honors ancestral and natural equilibrium through sacred riverfront offerings',
      'Provides structured mantra recitation and reflection in a sacred setting',
    ],
    vidhiSteps: [
      { title: 'Holy Water Sprinkling & Sankalp', detail: 'Purification rites followed by a formal sankalp reciting family lineage and intention.' },
      { title: 'Gauri-Ganesh & Kalash Sthapan', detail: 'Sacred foundation deities are invoked on the ritual mandala.' },
      { title: 'Rahu, Ketu & Navgraha Puja', detail: 'Individual offerings of grains, flowers, and mantras to the nine planetary deities.' },
      { title: 'Nag-Nagin Symbol Worship', detail: 'Traditional symbolic pair is consecrated with milk, flowers, and Shiva hymns.' },
      { title: 'Mantra Jaap, Havan & Visarjan', detail: 'Sacred fire ahuti, concluding Aarti, and traditional offering etiquette at the ghat.' },
    ],
    samagri: [
      'Traditional Nag-Nagin symbolic pair',
      'Black sesame, urad dal, mustard seeds & blue/white flowers',
      'Copper kalash, coconut & fresh bilva leaves',
      'Pure cow ghee, havan kund herbs & camphor',
      'Traditional cloth pieces & Panchamrit',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(5100, '3 – 4 Hours'),
    faqs: [
      {
        question: 'Is fasting required before Kaal Sarp Dosh Puja?',
        answer: 'Many devotees prefer light sattvic food or fasting until the ritual concludes, though comfort and health always come first—especially for senior citizens.',
      },
      {
        question: 'How long should we stay in Ujjain for this puja?',
        answer: 'A single-day visit works well for the standard ceremony, allowing extra time to visit Mahakaleshwar and Harsiddhi temples peacefully.',
      },
    ],
    reviews: [
      {
        id: 'rev-ks-1',
        name: 'Vikramjit Singh (Sample Review)',
        city: 'Chandigarh',
        rating: 5,
        comment: 'The morning atmosphere near Shipra was unforgettable. Our acharya guided every step without rushing us through the prayers.',
        date: 'November 2026',
      },
    ],
    relatedSlugs: ['sarva-dosh-nivaran-puja', 'navgraha-shanti-puja', 'pitra-dosh-puja'],
  },
  {
    id: 'puja-shani-dosh',
    slug: 'shani-dosh-puja',
    name: 'Shani Dosh Puja',
    sanskritName: 'शनि दोष एवं शांति पूजा',
    category: 'grah-shanti-pujas',
    shortDescription:
      'Disciplined Vedic Shani Shanti ritual honoring Lord Shani Dev with sesame oil lamps, hymns, and charity guidance.',
    intro:
      'Observed with humility and patience, Shani Dosh Shanti Puja honors Lord Shani Dev—the celestial symbol of karma, discipline, and steady perseverance.',
    image: IMAGES.pujaSamagri,
    imageAlt: 'Warm brass oil lamp, kalash, rudraksha beads, and Vedic ritual offerings',
    startingPrice: 3500,
    duration: '2 – 2.5 Hours',
    popularity: 92,
    featured: true,
    location: 'Dedicated Temple Pavilion, Ujjain',
    recommendedDays: 'Saturdays & Shani Amavasya',
    muhuratNote:
      'Morning and evening Sandhya hours on Saturdays are traditionally preferred for Shani prayers and sesame oil lamp offerings.',
    about: [
      'Lord Shani is revered in Hindu tradition as the dispenser of discipline, fairness, and long-term spiritual maturity. During phases such as Sade Sati or Dhaiya, devotees often turn to quiet prayer, mantra chanting, and acts of charity (daan).',
      'This ceremony includes Shani Stotra recitation, Navgraha invocation, sacred oil lamp lighting, and traditional havan conducted by calm, knowledgeable pandits in Ujjain.',
    ],
    significance:
      'Ujjain’s sacred heritage includes reverence for Lord Shani alongside Mahakaleshwar and Harsiddhi. Observing Shani Shanti with humility encourages mindful conduct and compassionate service.',
    whyPerformed: [
      'To seek patience, resilience, and grounded perspective during testing chapters',
      'As a traditional observance during Sade Sati or Shani Dhaiya periods',
      'To combine Vedic prayer with meaningful charitable offerings (daan)',
    ],
    whoShouldConsider: [
      'Devotees seeking traditional Saturday Shani Shanti observance in Ujjain',
      'Families wishing to practice disciplined gratitude and ancestral daan rituals',
    ],
    traditionalBenefits: [
      'Encourages humility, steady work ethic, and inner resilience',
      'Reminds devotees of the value of compassion and charitable sharing',
      'Brings calm reflection through rhythmic Shani Stotra and Hanuman Chalisa chants',
    ],
    vidhiSteps: [
      { title: 'Sankalp & Ganesh Worship', detail: 'Opening prayers establish calm intent and lineage remembrance.' },
      { title: 'Shani Yantra & Kalash Puja', detail: 'Sacred invocation accompanied by blue or dark flowers and sesame offerings.' },
      { title: 'Taila Deepam & Shani Stotra', detail: 'Mustard or sesame oil diya lighting followed by Dasharatha Krit Shani Stotra.' },
      { title: 'Havan & Daan Sankalp', detail: 'Traditional herbal ahuti and guidance on charitable sharing with those in need.' },
    ],
    samagri: [
      'Black sesame (til), mustard/sesame oil & earthen/brass diya',
      'Dark blue cloth piece & seasonal flowers',
      'Whole black urad dal & jaggery',
      'Copper kalash, incense, camphor & havan samagri',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(3500, '2 – 2.5 Hours'),
    faqs: [
      {
        question: 'Is Shani Puja combined with Hanuman prayers?',
        answer: 'Yes, many traditional lineages include a brief Hanuman Chalisa or Sankat Mochan recitation alongside Shani Shanti hymns.',
      },
    ],
    reviews: [
      {
        id: 'rev-sh-1',
        name: 'Prakash Nair (Sample Review)',
        city: 'Kochi',
        rating: 5,
        comment: 'Thoughtful guidance throughout, including practical notes on simple daan offerings afterward.',
        date: 'September 2026',
      },
    ],
    relatedSlugs: ['navgraha-shanti-puja', 'grah-dosh-puja', 'kaal-bhairav-puja'],
  },
  {
    id: 'puja-navgraha',
    slug: 'navgraha-shanti-puja',
    name: 'Navgraha Shanti Puja',
    sanskritName: 'नवग्रह शांति पूजा',
    category: 'navgraha-pujas',
    shortDescription:
      'Harmonious Vedic mandala worship of all nine planetary deities with distinct grains, hymns, and sacred havan.',
    intro:
      'Navgraha Shanti Puja unites reverence for all nine celestial influences—Surya, Chandra, Mangal, Budha, Guru, Shukra, Shani, Rahu, and Ketu—inside a balanced Vedic mandala.',
    image: IMAGES.vedicPandits,
    imageAlt: 'Three Vedic pandits reciting scriptures during Navgraha Shanti ceremony',
    startingPrice: 4500,
    duration: '2.5 – 3.5 Hours',
    popularity: 95,
    featured: true,
    location: 'Vedic Puja Pavilion, Ujjain',
    recommendedDays: 'Auspicious Shukla Paksha days, birthdays, anniversaries & Griha Pravesh',
    muhuratNote:
      'Mid-morning hours allow unhurried consecration of the nine-planet mandala and sacred nine-wood (Navgraha Samidha) havan.',
    about: [
      'Rather than focusing on a single planet, Navgraha Shanti celebrates the interconnected harmony of the entire cosmic order. Each graha is represented with its traditional direction, grain, flower, and Vedic sukta.',
      'This ritual is widely chosen by families marking new homes, annual family observances, education milestones, or visiting Ujjain for holistic spiritual grounding.',
    ],
    significance:
      'As an ancient center of Indian astronomy and meridian calculation (Karka Rekha heritage), Ujjain holds an enduring bond with celestial worship and classical Vedic timekeeping.',
    whyPerformed: [
      'To seek harmony before entering a new home, venture, or family chapter',
      'As an annual household thanksgiving and spiritual reset ritual',
      'When looking for a broad, balanced planetary prayer rather than a single dosh ceremony',
    ],
    whoShouldConsider: [
      'Families celebrating milestones, anniversaries, or new beginnings',
      'Devotees visiting Ujjain who desire a complete Vedic Navgraha Havan',
    ],
    traditionalBenefits: [
      'Honors cosmic balance across all nine traditional planetary energies',
      'Brings a family together in serene collective mantra chanting',
      'Creates a grateful, centered mindset ahead of major commitments',
    ],
    vidhiSteps: [
      { title: 'Mandala Construction', detail: 'A traditional nine-grid Navgraha mandala is carefully prepared with colored rice grains.' },
      { title: 'Gauri-Ganesh & Kalash Sthapan', detail: 'Auspicious invocation prepares the sacred space.' },
      { title: 'Navgraha Avahan & Shodashopchar', detail: 'Each of the nine deities receives dedicated mantras, flowers, and offerings.' },
      { title: 'Navgraha Samidha Havan', detail: 'Sacred woods traditional to each planet are offered into the Agni kund with ghee.' },
      { title: 'Poorna Ahuti & Aarti', detail: 'Concluding prayers, circumambulation, and distribution of prasad.' },
    ],
    samagri: [
      'Nine distinct Navgraha grains (wheat, rice, moong, chana, sesame, etc.)',
      'Traditional Navgraha Samidha wood bundle',
      'Multi-colored cloth pieces & assorted fresh flowers',
      'Copper kalash, coconut, pure ghee, camphor & sandalwood',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(4500, '2.5 – 3.5 Hours'),
    faqs: [
      {
        question: 'Can multiple family members sit together for Navgraha Puja?',
        answer: 'Yes. Couples and immediate family members commonly participate together under one shared sankalp.',
      },
    ],
    reviews: [
      {
        id: 'rev-ng-1',
        name: 'Meera & Ajay Joshi (Sample Review)',
        city: 'Jaipur',
        rating: 5,
        comment: 'The nine-grain mandala and synchronized chanting by the pandits created an extraordinary sense of peace.',
        date: 'November 2026',
      },
    ],
    relatedSlugs: ['grah-dosh-puja', 'sarva-dosh-nivaran-puja', 'satyanarayan-puja'],
  },
  {
    id: 'puja-grah-dosh',
    slug: 'grah-dosh-puja',
    name: 'Grah Dosh Puja',
    sanskritName: 'ग्रह दोष शांति पूजा',
    category: 'grah-shanti-pujas',
    shortDescription:
      'Personalized Vedic planetary pacification tailored to specific chart observances and ancestral traditions.',
    intro:
      'Grah Dosh Puja offers a focused devotional ceremony honoring specific celestial influences noted in a devotee’s traditional kundali consultation.',
    image: IMAGES.pujaSamagri,
    imageAlt: 'Traditional brass lamp and sacred grains arranged for Grah Dosh Puja',
    startingPrice: 3800,
    duration: '2 – 3 Hours',
    popularity: 88,
    featured: true,
    location: 'Ujjain, Madhya Pradesh',
    recommendedDays: 'Selected based on the primary planet honored in the ritual',
    muhuratNote:
      'Once you share your preferred date and optional note, the presiding pandit suggests a fitting morning or evening muhurat window.',
    about: [
      'Every family tradition approaches planetary phases with unique prayers. Grah Dosh Puja adapts classical Vedic chanting, kalash worship, and targeted ahuti to reflect the specific graha highlighted in your personal consultation.',
      'Whether focusing on Guru (Jupiter), Budha (Mercury), Shukra (Venus), Chandra (Moon), or Surya (Sun), the ceremony remains grounded in calm devotion and scriptural fidelity.',
    ],
    significance:
      'Rooted in Ujjain’s heritage of Jyotisha scholarship, Grah Dosh Puja emphasizes self-reflection, gratitude, and alignment with the rhythms of nature.',
    whyPerformed: [
      'To observe a tailored prayer focusing on one or two specific planetary influences',
      'As a mindful spiritual step during periods of change, study, or transition',
    ],
    whoShouldConsider: [
      'Individuals looking for a customized planetary shanti ceremony',
      'Families wishing to include children or elders in an approachable Vedic ritual',
    ],
    traditionalBenefits: [
      'Offers thoughtful personalization within classical Vedic boundaries',
      'Supports emotional grounding and mindful reflection',
    ],
    vidhiSteps: [
      { title: 'Consultation Review & Sankalp', detail: 'Brief discussion before commencing to align the formal sankalp.' },
      { title: 'Ganesh & Kalash Sthapan', detail: 'Sacred invocation establishing spiritual focus.' },
      { title: 'Graha Mantra Recitation', detail: 'Dedicated Vedic hymns addressing the primary honored deity.' },
      { title: 'Havan & Concluding Blessing', detail: 'Offering of herbs and ghee followed by Aarti and prasad.' },
    ],
    samagri: [
      'Dedicated grains & flowers corresponding to honored graha',
      'Copper kalash, mango leaves & coconut',
      'Pure cow ghee, kumkum, turmeric & sandalwood',
      'Incense, camphor & havan samagri',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(3800, '2 – 3 Hours'),
    faqs: [
      {
        question: 'Can I mention which specific planet I want honored?',
        answer: 'Yes, you can include your preference in the Special Requirements step during the booking flow.',
      },
    ],
    reviews: [],
    relatedSlugs: ['navgraha-shanti-puja', 'shani-dosh-puja', 'mangal-dosh-puja'],
  },
  {
    id: 'puja-sarva-dosh',
    slug: 'sarva-dosh-nivaran-puja',
    name: 'Sarva Dosh Nivaran Puja',
    sanskritName: 'सर्व दोष निवारण पूजा',
    category: 'dosh-nivaran-pujas',
    shortDescription:
      'Comprehensive multi-deity Vedic anushthan combining Navgraha, Rudra, and dosh shanti prayers in one session.',
    intro:
      'Designed for devotees seeking a thorough, unified observance during a single Ujjain pilgrimage, Sarva Dosh Nivaran Puja integrates collective Vedic prayers and sacred havan.',
    image: IMAGES.heroTemple,
    imageAlt: 'Sunlit sandstone temple spires in Ujjain representing comprehensive Vedic worship',
    startingPrice: 7500,
    duration: '4 – 5 Hours',
    popularity: 93,
    featured: true,
    location: 'Dedicated Courtyard Pavilion, Ujjain',
    recommendedDays: 'Purnima, Amavasya, Mondays & auspicious seasonal tithis',
    muhuratNote:
      'An early morning start is recommended to complete the extended chanting, abhishek, and grand havan peacefully before midday.',
    about: [
      'Families visiting Ujjain from distant cities or overseas often seek a unified, respectful ceremony honoring Lord Shiva, the nine planets, and ancestral blessings in one structured morning.',
      'Led by multiple experienced pandits, Sarva Dosh Nivaran Puja weaves together Ganesh invocation, Navgraha mandala worship, selected Rudrabhishek chants, Rahu-Ketu and Mangal pacification, and Poorna Ahuti.',
    ],
    significance:
      'In the sacred energy of Avanti, uniting diverse Vedic hymns in one cohesive anushthan reflects the holistic spirit of Sanatana Dharma—seeking balance across family, ancestors, and nature.',
    whyPerformed: [
      'To combine several recommended traditional observances into a single Ujjain visit',
      'To honor Lord Shiva, Navgraha, and ancestral memory together in gratitude',
    ],
    whoShouldConsider: [
      'NRI and out-of-state families visiting Ujjain with limited travel days',
      'Families wishing to host a collective multi-pandit prayer ceremony',
    ],
    traditionalBenefits: [
      'Comprehensive spiritual harmony covering multiple traditional observances',
      'Unhurried multi-pandit Vedic chanting atmosphere',
    ],
    vidhiSteps: [
      { title: 'Maha Sankalp & Purification', detail: 'Collective family sankalp acknowledging lineage and devotional intent.' },
      { title: 'Ganesh, Kalash & Matrika Puja', detail: 'Traditional founding invocations on a sacred mandala.' },
      { title: 'Navgraha & Dosh Shanti Recitations', detail: 'Synchronized hymns addressing planetary and ancestral harmony.' },
      { title: 'Shiva Abhishek', detail: 'Cooling offerings on Shivalinga with Sri Rudram chanting.' },
      { title: 'Grand Havan & Poorna Ahuti', detail: 'Concluding sacred fire ritual, Aarti, and prasad distribution.' },
    ],
    samagri: [
      'Complete Navgraha, Shiva Abhishek & Havan samagri',
      'Multiple copper kalash sets, coconut & fresh seasonal fruits',
      'Bilva leaves, red/white floral garlands & sacred herbs',
      'Pure cow ghee, samidha woods & traditional cloth sets',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(7500, '4 – 5 Hours'),
    faqs: [
      {
        question: 'Can this ritual be split across two days?',
        answer: 'Yes. For larger families preferring shorter daily sessions, our coordinators can plan a serene two-morning schedule.',
      },
    ],
    reviews: [],
    relatedSlugs: ['kaal-sarp-dosh-puja', 'navgraha-shanti-puja', 'mahamrityunjaya-jaap'],
  },
  {
    id: 'puja-rudrabhishek',
    slug: 'rudrabhishek-puja',
    name: 'Rudrabhishek Puja',
    sanskritName: 'रुद्राभिषेक पूजा',
    category: 'shiva-pujas',
    shortDescription:
      'Sacred bathing ritual of Lord Shiva accompanied by ancient Yajurveda Sri Rudram chanting in Ujjain.',
    intro:
      'In the timeless city of Mahakaleshwar, Rudrabhishek stands as one of the purest expressions of Shiva bhakti—uniting rhythmic Sri Rudram mantras with sacred liquid offerings.',
    image: IMAGES.rudrabhishek,
    imageAlt: 'Sacred milk pouring over a black stone Shivalinga with bilva leaves and marigold flowers',
    startingPrice: 2500,
    duration: '1.5 – 2 Hours',
    popularity: 97,
    featured: true,
    location: 'Shiva Temple Pavilion, Ujjain',
    recommendedDays: 'Mondays, Pradosh, Masik Shivaratri & Shravan Maas',
    muhuratNote:
      'Brahma Muhurat and morning hours are deeply revered for Rudrabhishek; evening Pradosh kala slots are also cherished.',
    about: [
      'Rudrabhishek combines two sacred elements: Rudra (the compassionate yet transformative aspect of Lord Shiva) and Abhishek (ceremonial pouring of purifying offerings).',
      'Guided by Vedic scholars well-versed in Krishna Yajurveda chanting, pure water, cow milk, curd, honey, ghee, and sugarcane juice are gently poured over the Shivalinga alongside fresh bilva leaves and white flowers.',
    ],
    significance:
      'Ujjain’s reverence for Shri Mahakaleshwar makes Rudrabhishek here an unforgettable pilgrimage memory. The resonance of Namakam and Chamakam chants fills the sanctum with serene stillness.',
    whyPerformed: [
      'To offer heartfelt gratitude and devotion to Lord Mahakaleshwar',
      'On auspicious family occasions such as birthdays, anniversaries, or Shravan Mondays',
      'To invite peaceful focus and meditative calm into daily life',
    ],
    whoShouldConsider: [
      'Every Shiva devotee visiting Ujjain',
      'Families seeking an accessible, deeply moving traditional ritual',
    ],
    traditionalBenefits: [
      'Fosters deep meditative stillness and devotional connection',
      'Celebrates gratitude and renewal according to Shaiva scriptures',
    ],
    vidhiSteps: [
      { title: 'Ganesh Smaran & Sankalp', detail: 'Brief opening invocation and personalized sankalp.' },
      { title: 'Shivalinga Shuddhi', detail: 'Sacred cleansing with pure water and bilva leaves.' },
      { title: 'Panchamrit & Dravya Abhishek', detail: 'Sequential offerings during synchronized Sri Rudram recitation.' },
      { title: 'Shringar, Dhoop & Aarti', detail: 'Floral adornment, sacred sandalwood tripundra, lamp aarti, and prasad.' },
    ],
    samagri: [
      'Fresh cow milk, curd, honey, ghee & sugarcane juice',
      'Fresh green bilva patra, white jasmine & marigold garlands',
      'Chandan paste, bhasma, akshat rice & datura/seasonal offerings',
      'Copper kalash, brass diya, incense & camphor',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(2500, '1.5 – 2 Hours'),
    faqs: [
      {
        question: 'Is this performed inside the inner sanctum of Mahakaleshwar Jyotirlinga?',
        answer: 'Inner sanctum access and official temple bookings are governed solely by the Shri Mahakaleshwar Temple Management Committee. Our demo platform arranges traditional Rudrabhishek ceremonies at serene partner Shiva temples and pavilions in Ujjain.',
      },
    ],
    reviews: [
      {
        id: 'rev-rb-1',
        name: 'Kavita Rao (Sample Review)',
        city: 'Hyderabad',
        rating: 5,
        comment: 'Hearing Sri Rudram chanted smoothly in Ujjain brought tears of quiet joy to my parents.',
        date: 'December 2026',
      },
    ],
    relatedSlugs: ['laghu-rudrabhishek', 'mahamrityunjaya-jaap', 'kaal-bhairav-puja'],
  },
];
