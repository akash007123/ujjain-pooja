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

export const PUJAS_PART_2: Puja[] = [
  {
    id: 'puja-mahamrityunjaya',
    slug: 'mahamrityunjaya-jaap',
    name: 'Mahamrityunjaya Jaap',
    sanskritName: 'महामृत्युंजय जाप',
    category: 'shiva-pujas',
    shortDescription:
      'Meditative Vedic chanting of the sacred Tryambakam mantra dedicated to Lord Shiva with concluding Dashansh Havan.',
    intro:
      'Revered across the Rigveda and Yajurveda, Mahamrityunjaya Jaap is a deeply contemplative prayer offered to Lord Shiva for inner strength, peace of mind, and spiritual protection.',
    image: IMAGES.vedicPandits,
    imageAlt: 'Learned Vedic pandits chanting sacred mantras together inside carved stone arches',
    startingPrice: 6100,
    duration: '3 – 6 Hours (By Jaap Count)',
    popularity: 95,
    location: 'Quiet Vedic Pavilion, Ujjain',
    recommendedDays: 'Mondays, Pradosh, Trayodashi & Maha Shivaratri',
    muhuratNote:
      'Early morning sessions provide serene acoustic quiet suited for disciplined mala chanting. Multi-day schedules are available for 1.25 lakh jaap anushthans.',
    about: [
      'The Mahamrityunjaya Mantra (“Om Tryambakam Yajamahe…”) is one of the oldest and most beloved prayers in Sanatana Dharma. In Ujjain, the city of Mahakaleshwar, reciting this mantra carries profound devotional warmth.',
      'Devotees may choose focused same-day recitations or extended multi-pandit counts concluding with Dashansh Havan (one-tenth sacred fire offerings), tarpan, and marjan.',
    ],
    significance:
      'Scriptures frame this hymn not as a medical promise, but as a soulful invocation of courage, calm endurance, and surrender to the divine grace of Lord Shiva.',
    whyPerformed: [
      'To pray for spiritual fortitude, comfort, and serenity for oneself or a loved one',
      'As an annual milestone blessing on birthdays or family gatherings',
      'To honor Lord Shiva through disciplined Vedic sound and focus',
    ],
    whoShouldConsider: [
      'Families wishing to offer sincere collective prayers for a relative’s well-being and strength',
      'Devotees seeking a deeply peaceful multi-hour mantra environment',
    ],
    traditionalBenefits: [
      'Nurtures deep calm, hope, and emotional steadiness in tradition',
      'Creates a sacred atmosphere of selfless family prayer',
    ],
    vidhiSteps: [
      { title: 'Sankalp & Deity Invocation', detail: 'Setting the formal intention, count, and lineage names.' },
      { title: 'Shiva Kalash & Rudra Pujan', detail: 'Consecration of the sacred altar with bilva and flowers.' },
      { title: 'Rhythmic Mantra Jaap', detail: 'Disciplined counting on rudraksha malas by learned Vedic scholars.' },
      { title: 'Dashansh Havan & Aarti', detail: 'Concluding sacred fire offerings with herbs, ghee, and prasad.' },
    ],
    samagri: [
      'Consecrated Rudraksha malas for chanting',
      'Fresh bilva leaves, white flowers & Panchamrit',
      'Pure cow ghee, giloy/herbal havan samagri & samidha',
      'Copper kalash, incense, camphor & sandalwood',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(6100, '3 – 6 Hours'),
    faqs: [
      {
        question: 'Can this jaap replace medical care or guarantee health outcomes?',
        answer: 'No. Mahamrityunjaya Jaap is a spiritual and devotional observance only. It never replaces qualified medical advice, treatment, or professional care.',
      },
    ],
    reviews: [],
    relatedSlugs: ['rudrabhishek-puja', 'laghu-rudrabhishek', 'sarva-dosh-nivaran-puja'],
  },
  {
    id: 'puja-pitra-dosh',
    slug: 'pitra-dosh-puja',
    name: 'Pitra Dosh Puja',
    sanskritName: 'पितृ दोष पूजा एवं तर्पण',
    category: 'pitru-pujas',
    shortDescription:
      'Humble ancestral remembrance and tarpan ceremony performed peacefully along the sacred Shipra River ghats.',
    intro:
      'Honoring our ancestors with gratitude lies at the heart of Indian heritage. Pitra Dosh Puja at Ujjain’s Shipra River combines Vedic tarpan, Tripindi traditions, and prayers for ancestral peace.',
    image: IMAGES.shipraGhat,
    imageAlt: 'Tranquil evening reflections along the ancient stone steps of Shipra River in Ujjain',
    startingPrice: 4800,
    duration: '3 – 3.5 Hours',
    popularity: 91,
    location: 'Shipra River Ghats, Ujjain',
    recommendedDays: 'Amavasya, Pitru Paksha, Ekadashi & Shraddha tithis',
    muhuratNote:
      'Morning and early noon hours (Kutapa Kala) are traditionally honored for Pitru tarpan and remembrance ceremonies.',
    about: [
      'In Hindu philosophy, Pitru Rin—our debt of gratitude toward forebears—is honored through remembrance, clean water offerings (tarpan), prayer, and charity. Devotees travel to the tranquil banks of the Shipra River in Ujjain to offer this reverent observance.',
      'Guided calmly by learned pandits, the ceremony respects every family lineage custom without rushing devotees through emotional moments.',
    ],
    significance:
      'Known in ancient texts as Mokshadayini, the sacred Shipra River has welcomed pilgrims for centuries seeking serene closure, ancestral remembrance, and family unity.',
    whyPerformed: [
      'To express gratitude and prayerful remembrance toward departed ancestors',
      'During Pitru Paksha, Amavasya, or when advised in a family consultation',
      'To honor lineage traditions passed down across generations',
    ],
    whoShouldConsider: [
      'Families observing annual ancestral remembrance in a sacred river town',
      'Devotees seeking gentle, respectful guidance on tarpan and daan procedures',
    ],
    traditionalBenefits: [
      'Cultivates humility, family gratitude, and intergenerational remembrance',
      'Honors ancestral peace through sacred water, black sesame, and prayers',
    ],
    vidhiSteps: [
      { title: 'Ghat Purification & Sankalp', detail: 'Quiet invocation honoring maternal and paternal ancestral lines.' },
      { title: 'Vishnu & Shiva Smaran', detail: 'Prayers seeking grace and serenity for departed souls.' },
      { title: 'Pinda / Tarpan Offerings', detail: 'Traditional sacred water, kusha grass, and black sesame offerings.' },
      { title: 'Daan Sankalp & Concluding Prayer', detail: 'Guidance on food/grain charity following completion.' },
    ],
    samagri: [
      'Kusha grass ring, black sesame (til) & barley (jau)',
      'Copper tarpan patra & sacred river water',
      'White flowers, sandalwood paste & seasonal grains',
      'Pure ghee diya, incense & traditional offering plates',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(4800, '3 – 3.5 Hours'),
    faqs: [
      {
        question: 'Can women and younger family members attend Pitru remembrance?',
        answer: 'Yes, families attend together respectfully. Our pandits clearly explain optional participation traditions while respecting each family’s personal customs.',
      },
    ],
    reviews: [],
    relatedSlugs: ['kaal-sarp-dosh-puja', 'satyanarayan-puja', 'sarva-dosh-nivaran-puja'],
  },
  {
    id: 'puja-angarak-dosh',
    slug: 'angarak-dosh-puja',
    name: 'Angarak Dosh Puja',
    sanskritName: 'अंगारक दोष पूजा',
    category: 'dosh-nivaran-pujas',
    shortDescription:
      'Specialized Vedic ceremony honoring Mars and Rahu alignment with calming mantra chanting and havan.',
    intro:
      'When Mars (Mangala) and Rahu conjunct in traditional Jyotisha charts, devotees refer to this alignment as Angarak Yoga. Ujjain’s Mangalnath lineage offers calm, disciplined worship to honor balance.',
    image: IMAGES.havanRitual,
    imageAlt: 'Copper havan kund with sacred flame and traditional offerings for Angarak Dosh Puja',
    startingPrice: 4600,
    duration: '2.5 – 3 Hours',
    popularity: 85,
    location: 'Mangalnath Area Pavilion, Ujjain',
    recommendedDays: 'Tuesdays, Saturdays & auspicious morning tithis',
    muhuratNote: 'Morning hours between 7:00 AM and 11:00 AM are traditionally favored for Angarak Shanti.',
    about: [
      'Because Mars represents drive and heat while Rahu signifies restless energy, Hindu tradition encourages cooling prayers, mindful patience, and Shiva devotion whenever Angarak Yoga is observed.',
      'This puja combines Mangal Shanti hymns, Rahu mantra recitation, Shiva abhishek, and herbal havan inside a calm temple courtyard.',
    ],
    significance:
      'Ujjain’s unique dual spiritual association with Lord Mangalnath and Lord Mahakaleshwar makes it a natural pilgrimage site for honoring both steady courage and cool restraint.',
    whyPerformed: [
      'To seek emotional steadiness and thoughtful decision-making',
      'As a traditional remedy observance suggested in classical astrology',
    ],
    whoShouldConsider: [
      'Devotees whose chart consultation highlights Mars–Rahu conjunction',
      'Families seeking calm devotional grounding during high-energy transitions',
    ],
    traditionalBenefits: [
      'Symbolically fosters composure, patience, and balanced temperament',
      'Combines fire purification with cooling Lord Shiva offerings',
    ],
    vidhiSteps: [
      { title: 'Ganesh & Kalash Sthapan', detail: 'Opening invocation for clarity and steadiness.' },
      { title: 'Mangal & Rahu Puja', detail: 'Dedicated offerings of red lentils, black sesame, and flowers.' },
      { title: 'Shiva Abhishek', detail: 'Cooling milk and water offerings seeking inner calm.' },
      { title: 'Havan & Aarti', detail: 'Concluding herbal ahuti, Aarti, and prasad.' },
    ],
    samagri: [
      'Red lentils, black sesame & copper kalash',
      'Red & white fresh flower petals',
      'Panchamrit, bilva leaves & pure cow ghee',
      'Havan samagri, camphor & sandalwood',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(4600, '2.5 – 3 Hours'),
    faqs: [
      {
        question: 'Can Angarak Dosh Puja be paired with Bhat Puja?',
        answer: 'Yes, devotees frequently combine both observances on a single morning schedule. Mention this in your booking preferences.',
      },
    ],
    reviews: [],
    relatedSlugs: ['mangal-dosh-puja', 'bhat-puja', 'kaal-sarp-dosh-puja'],
  },
  {
    id: 'puja-mangalnath',
    slug: 'mangalnath-puja',
    name: 'Mangalnath Puja',
    sanskritName: 'मंगलनाथ विशेष पूजा',
    category: 'dosh-nivaran-pujas',
    shortDescription:
      'Devotional worship honoring Lord Mangalnath with floral shringar, abhishek, and Vedic Mangal hymns.',
    intro:
      'Dedicated directly to the presiding deity of Mars in Ujjain’s sacred heritage, Mangalnath Puja invites devotees into serene abhishek and floral reverence.',
    image: IMAGES.rudrabhishek,
    imageAlt: 'Traditional floral and bilva leaf offering honoring Lord Mangalnath',
    startingPrice: 3600,
    duration: '2 Hours',
    popularity: 89,
    location: 'Mangalnath Heritage Precinct, Ujjain',
    recommendedDays: 'Tuesdays & Angarki Chaturthi',
    muhuratNote: 'Early morning worship allows unhurried devotion before temple afternoon hours.',
    about: [
      'Revered in the Matsya Purana as the birthplace of Mars, Mangalnath draws pilgrims seeking calm strength, family harmony, and connection with Lord Shiva in his Mangala manifestation.',
      'This ceremony emphasizes simple heartfelt devotion—Panchamrit abhishek, floral shringar, Mangal Rin Mochan Stotra, and concluding Aarti.',
    ],
    significance:
      'Unlike extended havan ceremonies, Mangalnath Puja focuses gently on direct abhishek, stotra recitation, and gratitude.',
    whyPerformed: [
      'To offer personal thanksgiving and reverence at Ujjain’s historic Mangalnath tradition',
      'To recite Mangal Stotra in a focused temple atmosphere',
    ],
    whoShouldConsider: [
      'Pilgrims visiting Mangalnath who want guided priestly assistance',
      'Individuals seeking a shorter 2-hour authentic ritual',
    ],
    traditionalBenefits: [
      'Cultivates gratitude, courage, and inner steadiness',
      'Connects devotees with one of Ujjain’s oldest sacred landmarks',
    ],
    vidhiSteps: [
      { title: 'Sankalp & Tilak', detail: 'Opening prayers and lineage remembrance.' },
      { title: 'Panchamrit Abhishek', detail: 'Sacred offerings accompanied by rhythmic chanting.' },
      { title: 'Floral Shringar & Stotra', detail: 'Red hibiscus and marigold adornment with Mangal hymns.' },
      { title: 'Aarti & Prasad', detail: 'Concluding lamp ceremony and blessing thread.' },
    ],
    samagri: [
      'Fresh red flowers, bilva leaves & marigold garlands',
      'Panchamrit, kumkum, chandan & akshat',
      'Copper kalash, pure ghee diya & incense',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(3600, '2 Hours'),
    faqs: [
      {
        question: 'Is this puja suitable for elderly visitors?',
        answer: 'Yes. Comfortable seating is arranged inside the pavilion so elders can participate calmly.',
      },
    ],
    reviews: [],
    relatedSlugs: ['mangal-dosh-puja', 'bhat-puja', 'mahamangal-puja'],
  },
  {
    id: 'puja-mahamangal',
    slug: 'mahamangal-puja',
    name: 'Maha Mangal Puja',
    sanskritName: 'महा मंगल अनुष्ठान',
    category: 'special-anushthan',
    shortDescription:
      'Elaborate multi-pandit Mangal anushthan uniting Bhat shringar, Rin Mochan Stotra, and extended sacred havan.',
    intro:
      'Maha Mangal Puja is an extended devotional observance in Ujjain bringing together multiple acharyas for complete Mangal worship, Bhat offering, and grand Poorna Ahuti.',
    image: IMAGES.havanRitual,
    imageAlt: 'Grand havan fire ceremony led by Vedic priest inside sandstone temple pavilion',
    startingPrice: 7100,
    duration: '3.5 – 4.5 Hours',
    popularity: 84,
    location: 'Dedicated Courtyard Pavilion, Ujjain',
    recommendedDays: 'Tuesdays, Angarki Sankashti & auspicious morning tithis',
    muhuratNote: 'Morning start around 7:30 AM enables relaxed pacing through chanting, Bhat shringar, and havan.',
    about: [
      'For families desiring a fuller ceremony than standard Mangal Dosh Puja, Maha Mangal Anushthan unites higher mantra counts, Panchamrit abhishek, cooling Bhat offering, and extended herbal havan under the guidance of three or more Vedic pandits.',
    ],
    significance:
      'By combining Agni (havan) with cooling rice offering (bhat) and Rudra chants, Maha Mangal expresses comprehensive reverence for balance.',
    whyPerformed: [
      'To observe an unhurried, grand family Mangal ceremony in Ujjain',
      'To unite Mangal Dosh Puja and Bhat Puja harmoniously in one anushthan',
    ],
    whoShouldConsider: [
      'Families seeking an elevated multi-pandit ceremony',
      'Devotees combining Mangal Shanti and ancestral gratitude prayers',
    ],
    traditionalBenefits: [
      'Rich collective chanting atmosphere fostering calm devotion',
      'Complete integration of Ujjain’s traditional Bhat and havan customs',
    ],
    vidhiSteps: [
      { title: 'Maha Sankalp & Panchang Recitation', detail: 'Formal invocation by senior acharya.' },
      { title: 'Navgraha & Kalash Sthapan', detail: 'Preparation of the complete sacred mandala.' },
      { title: 'Abhishek & Bhat Shringar', detail: 'Cooling rice and Panchamrit offerings.' },
      { title: 'Extended Jaap & Poorna Ahuti', detail: 'Grand havan offering followed by family Aarti.' },
    ],
    samagri: [
      'Complete Bhat, Panchamrit & Havan samagri',
      'Copper kalash, red silk cloth & fresh garlands',
      'Pure cow ghee, samidha woods, herbs & camphor',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(7100, '3.5 – 4.5 Hours'),
    faqs: [
      {
        question: 'How many pandits conduct Maha Mangal Puja?',
        answer: 'Our Sampurna and Maha Anushthan packages engage 3 to 5 traditionally trained pandits depending on the selected tier.',
      },
    ],
    reviews: [],
    relatedSlugs: ['mangal-dosh-puja', 'bhat-puja', 'mangalnath-puja'],
  },
  {
    id: 'puja-laghu-rudrabhishek',
    slug: 'laghu-rudrabhishek',
    name: 'Laghu Rudrabhishek',
    sanskritName: 'लघु रुद्राभिषेक',
    category: 'shiva-pujas',
    shortDescription:
      'Extended eleven-cycle Sri Rudram abhishek recited in unison by learned Shiva acharyas in Ujjain.',
    intro:
      'Laghu Rudrabhishek elevates the classic Rudrabhishek through synchronized group chanting of eleven complete recitations of the sacred Sri Rudram hymn.',
    image: IMAGES.rudrabhishek,
    imageAlt: 'Sacred abhishek stream cascading over garlanded stone Shivalinga',
    startingPrice: 8500,
    duration: '3 – 4 Hours',
    popularity: 87,
    location: 'Dedicated Shiva Pavilion, Ujjain',
    recommendedDays: 'Shravan Mondays, Maha Shivaratri & Pradosh',
    muhuratNote: 'Best begun at sunrise so all eleven rhythmic cycles unfold calmly in morning quiet.',
    about: [
      'Traditional Shaiva liturgy describes Laghu Rudra as an uplifting collective prayer involving continuous abhishek alongside disciplined Namakam and Chamakam recitations from the Krishna Yajurveda.',
      'Listening to five or more trained voices chant in harmony inside a stone pavilion creates an enduring meditative stillness.',
    ],
    significance:
      'Within the Jyotirlinga city of Ujjain, Laghu Rudrabhishek stands among the most cherished family offerings of gratitude and devotion to Lord Shiva.',
    whyPerformed: [
      'For auspicious family milestones, birthdays, and Shravan Maas vows',
      'To immerse the entire family in classical Yajurveda acoustic chanting',
    ],
    whoShouldConsider: [
      'Devotees seeking an extended multi-pandit Shiva abhishek experience',
      'Families celebrating landmark anniversaries or spiritual vows',
    ],
    traditionalBenefits: [
      'Creates deep inner serenity and reverent collective focus',
      'Preserves authentic Vedic oral chanting traditions of Ujjain',
    ],
    vidhiSteps: [
      { title: 'Nyasa & Sankalp', detail: 'Preparation of hands, heart, and family intention.' },
      { title: 'Ganesh & Kalash Sthapan', detail: 'Auspicious founding prayers.' },
      { title: 'Eleven-Cycle Rudram Abhishek', detail: 'Continuous gentle abhishek synchronized with Vedic scholars.' },
      { title: 'Shringar, Havan & Aarti', detail: 'Bilva adornment, sacred fire offering, and prasad.' },
    ],
    samagri: [
      'Abundant cow milk, honey, ghee, curd & sugarcane juice',
      '108+ fresh bilva leaves, jasmine & marigold garlands',
      'Bhasma, chandan, incense, camphor & havan samagri',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(8500, '3 – 4 Hours'),
    faqs: [
      {
        question: 'What is the difference between Rudrabhishek and Laghu Rudrabhishek?',
        answer: 'Standard Rudrabhishek features a single cycle of Sri Rudram (typically 1.5–2 hours), while Laghu Rudrabhishek comprises multiple synchronized cycles chanted together by a group of Vedic scholars.',
      },
    ],
    reviews: [],
    relatedSlugs: ['rudrabhishek-puja', 'mahamrityunjaya-jaap', 'kaal-bhairav-puja'],
  },
  {
    id: 'puja-kaal-bhairav',
    slug: 'kaal-bhairav-puja',
    name: 'Kaal Bhairav Puja',
    sanskritName: 'काल भैरव पूजा',
    category: 'special-anushthan',
    shortDescription:
      'Reverent protective prayers honoring Lord Kaal Bhairav, the traditional guardian deity of Ujjain.',
    intro:
      'Considered the Kotwal (guardian deity) of ancient Avanti, Lord Kaal Bhairav is deeply honored by devotees seeking fearlessness, clarity, and righteous discipline.',
    image: IMAGES.heroTemple,
    imageAlt: 'Warm sunlit ancient temple architecture in Ujjain honoring guardian traditions',
    startingPrice: 3900,
    duration: '1.5 – 2.5 Hours',
    popularity: 86,
    location: 'Ujjain Heritage Precinct, Madhya Pradesh',
    recommendedDays: 'Sundays, Ashtami (Kaal Bhairav Ashtami) & Saturdays',
    muhuratNote: 'Morning and twilight hours carry serene devotional atmosphere for Bhairav Ashtakam chanting.',
    about: [
      'In Shaiva and Shakta traditions, a pilgrimage to Ujjain is traditionally completed by paying humble respects to Lord Kaal Bhairav, the fierce yet deeply compassionate protector of dharma.',
      'Our arrangements focus on sattvic Vedic prayers—Kaal Bhairav Ashtakam, lamp offerings, flowers, coconut, and pure vegetarian prasad—performed respectfully in keeping with temple decorum.',
    ],
    significance:
      'Honoring Kaal Bhairav reminds devotees to respect time (Kaal), stay courageous amidst uncertainty, and walk with integrity.',
    whyPerformed: [
      'To seek courage, mental steadiness, and protection from restlessness',
      'As an integral devotional observance when completing a Ujjain yatra',
    ],
    whoShouldConsider: [
      'Pilgrims wishing to include Ujjain’s guardian deity in their spiritual itinerary',
      'Devotees seeking grounded sattvic Bhairav Ashtakam prayers',
    ],
    traditionalBenefits: [
      'Inspires fearlessness, discipline, and awareness of time',
      'Honors Ujjain’s classical pilgrimage tradition',
    ],
    vidhiSteps: [
      { title: 'Ganesh Smaran & Sankalp', detail: 'Opening invocation setting respectful intent.' },
      { title: 'Kalash & Deepam Lighting', detail: 'Sacred sesame oil diya offered in reverence.' },
      { title: 'Kaal Bhairav Ashtakam Recitation', detail: 'Traditional Sanskrit hymn chanting with floral offerings.' },
      { title: 'Pushpanjali & Sattvic Prasad', detail: 'Concluding Aarti and blessing thread.' },
    ],
    samagri: [
      'Sesame oil brass lamp, red & marigold garlands',
      'Coconut, betel leaves, kumkum & akshat',
      'Incense, camphor & pure sattvic sweets prasad',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(3900, '1.5 – 2.5 Hours'),
    faqs: [
      {
        question: 'Are offerings in your arrangements strictly sattvic?',
        answer: 'Yes. All ceremonies facilitated through our platform use strictly sattvic floral, grain, lamp, and sweet offerings.',
      },
    ],
    reviews: [],
    relatedSlugs: ['rudrabhishek-puja', 'shani-dosh-puja', 'baglamukhi-puja'],
  },
  {
    id: 'puja-satyanarayan',
    slug: 'satyanarayan-puja',
    name: 'Satyanarayan Puja',
    sanskritName: 'सत्यनारायण व्रत कथा',
    category: 'daily-special-rituals',
    shortDescription:
      'Heartwarming family storytelling ceremony honoring Lord Vishnu with sacred katha, kalash puja, and panjamrit prasad.',
    intro:
      'Satyanarayan Puja celebrates truth, gratitude, and family togetherness through five beloved chapters of Puranic katha offered to Lord Vishnu.',
    image: IMAGES.pujaSamagri,
    imageAlt: 'Brass diya, copper kalash, saffron, and betel leaves prepared for Satyanarayan Puja',
    startingPrice: 2800,
    duration: '1.5 – 2 Hours',
    popularity: 90,
    location: 'Dedicated Family Puja Hall, Ujjain',
    recommendedDays: 'Purnima (Full Moon), Ekadashi, Thursdays & family milestones',
    muhuratNote: 'Morning or early evening hours are ideal so the entire family can sit comfortably together and listen to the katha.',
    about: [
      'One of India’s most welcoming household rituals, Shri Satyanarayan Vrat Katha emphasizes truthfulness, hospitality, and sharing gratitude with loved ones.',
      'During a Ujjain pilgrimage, hosting this puja offers children, parents, and elders an approachable, joyful ceremony full of warmth and prasad.',
    ],
    significance:
      'The word Satyanarayan literally reflects devotion to Eternal Truth. Listening to the katha gently reminds families to live with sincerity and thankfulness.',
    whyPerformed: [
      'To express gratitude on anniversaries, birthdays, or reunions',
      'On Purnima evenings or auspicious beginnings during a Ujjain visit',
    ],
    whoShouldConsider: [
      'Families traveling with children and grandparents',
      'Couples celebrating milestones in the sacred city of Ujjain',
    ],
    traditionalBenefits: [
      'Brings joy, warmth, and shared moral storytelling to the family',
      'Simple, welcoming ritual easy for every generation to follow',
    ],
    vidhiSteps: [
      { title: 'Ganesh & Navgraha Smaran', detail: 'Opening prayers and kalash consecration.' },
      { title: 'Vishnu Invocation & Shodashopchar', detail: 'Tulsi leaves, yellow flowers, and fruit offerings.' },
      { title: 'Five Chapters of Katha', detail: 'Calm narration of the Satyanarayan stories in Hindi or Sanskrit.' },
      { title: 'Aarti & Panjiri Prasad', detail: 'Joyful lamp ceremony and traditional prasad sharing.' },
    ],
    samagri: [
      'Tulsi leaves, yellow marigold flowers & seasonal fruits',
      'Banana leaves, copper kalash, coconut & betel leaves',
      'Wheat flour panjiri/sheera prasad ingredients & Panchamrit',
      'Brass diya, incense, camphor & sandalwood',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(2800, '1.5 – 2 Hours'),
    faqs: [
      {
        question: 'Can the katha be narrated in Hindi or English summary?',
        answer: 'Yes. Our pandits narrate the katha warmly in clear Hindi and can share concise English explanations for visiting NRI families.',
      },
    ],
    reviews: [],
    relatedSlugs: ['navgraha-shanti-puja', 'rudrabhishek-puja', 'mahakal-shringar-puja'],
  },
  {
    id: 'puja-baglamukhi',
    slug: 'baglamukhi-puja',
    name: 'Maa Baglamukhi Puja',
    sanskritName: 'माँ बगलामुखी अनुष्ठान',
    category: 'special-anushthan',
    shortDescription:
      'Focused Shakta Vedic ceremony dressed in auspicious yellow offerings seeking clarity, poise, and stillness of mind.',
    intro:
      'Maa Baglamukhi, revered among the Dasha Mahavidyas, represents quiet inner strength and the calming of turbulent thoughts. In Ujjain, devotees offer yellow-hued flowers and havan with deep reverence.',
    image: IMAGES.havanRitual,
    imageAlt: 'Sacred fire ritual adorned with marigold flowers and turmeric offerings',
    startingPrice: 6500,
    duration: '3 – 4 Hours',
    popularity: 83,
    location: 'Dedicated Shakti Pavilion, Ujjain',
    recommendedDays: 'Thursdays, Shukla Paksha Ashtami & Navratri',
    muhuratNote: 'Morning hours between 8:00 AM and 12:00 PM are customarily favored for yellow-themed Shakta prayers.',
    about: [
      'Known traditionally as Pitambara (draped in yellow), Maa Baglamukhi worship emphasizes discipline, truthful speech, and composure. Devotees commonly wear yellow attire and offer turmeric malas, yellow flowers, and mustard havan ahuti.',
    ],
    significance:
      'Ujjain’s ancient Shakta heritage—crowned by Harsiddhi Mata—gives deep resonance to disciplined Mahavidya prayers performed strictly within sattvic traditions.',
    whyPerformed: [
      'To cultivate poised speech, mental clarity, and inner steadiness',
      'As a focused traditional observance during demanding personal or professional decisions',
    ],
    whoShouldConsider: [
      'Devotees drawn to Shakta traditions and inner discipline',
      'Families seeking calm Navratri or Thursday anushthan in Ujjain',
    ],
    traditionalBenefits: [
      'Encourages calm speech, patience, and focused discernment',
      'Honors divine feminine grace in Ujjain’s Shakti tradition',
    ],
    vidhiSteps: [
      { title: 'Yellow Altar Preparation', detail: 'Consecration of the sacred space with turmeric and yellow marigolds.' },
      { title: 'Ganesh & Kalash Sthapan', detail: 'Opening prayers and formal sankalp.' },
      { title: 'Mantra Jaap & Stotra', detail: 'Disciplined chanting using turmeric mala.' },
      { title: 'Havan & Concluding Aarti', detail: 'Sattvic herbal offering and prasad distribution.' },
    ],
    samagri: [
      'Turmeric (haldi) powder & yellow cotton/silk vastra',
      'Fresh yellow marigold flowers & seasonal fruits',
      'Pure cow ghee, mustard havan offerings & brass diya',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(6500, '3 – 4 Hours'),
    faqs: [
      {
        question: 'Why is yellow color associated with this puja?',
        answer: 'Yellow (Pitambara) symbolizes wisdom, clarity, warmth, and sattvic purity in Maa Baglamukhi tradition.',
      },
    ],
    reviews: [],
    relatedSlugs: ['kaal-bhairav-puja', 'sarva-dosh-nivaran-puja', 'navgraha-shanti-puja'],
  },
  {
    id: 'puja-mahakal-shringar',
    slug: 'mahakal-shringar-puja',
    name: 'Shiva Shringar & Sankalp',
    sanskritName: 'शिव श्रृंगार एवं संकल्प पूजन',
    category: 'daily-special-rituals',
    shortDescription:
      'Graceful floral adornment, bilva arcana, and evening sandhya aarti honoring the serene beauty of Lord Shiva in Ujjain.',
    intro:
      'Designed for pilgrims who wish to celebrate Lord Shiva’s timeless presence with fragrant flowers, chandan artwork, and evening lamp hymns inside a peaceful Ujjain temple pavilion.',
    image: IMAGES.rudrabhishek,
    imageAlt: 'Garlanded black stone Shivalinga adorned with jasmine, marigolds, and bilva leaves',
    startingPrice: 2100,
    duration: '1 – 1.5 Hours',
    popularity: 88,
    location: 'Shiva Heritage Pavilion, Ujjain',
    recommendedDays: 'Daily, Mondays, Pradosh & festive evenings',
    muhuratNote: 'Evening Sandhya kala (5:00 PM – 7:30 PM) brings out the warm glow of brass lamps and floral fragrance.',
    about: [
      'Not every pilgrimage calls for a long havan. Shiva Shringar & Sankalp offers a joyful, approachable celebration of bhakti—featuring fresh jasmine, marigold, bilva leaves, sandalwood paste adornment, and collective Shiva Aarti.',
    ],
    significance:
      'Celebrating beauty through flowers and flickering oil lamps mirrors Ujjain’s ancient temple arts and daily evening devotion.',
    whyPerformed: [
      'As an uplifting thanksgiving ceremony during a weekend Ujjain darshan',
      'To mark birthdays, wedding anniversaries, or first family pilgrimages',
    ],
    whoShouldConsider: [
      'First-time visitors looking for an intimate, calm evening ritual',
      'Families with young children wishing for a shorter devotional experience',
    ],
    traditionalBenefits: [
      'Invites quiet joy, gratitude, and heartfelt connection to Ujjain',
      'Ideal introduction to traditional temple puja etiquette',
    ],
    vidhiSteps: [
      { title: 'Abhishek Snan', detail: 'Gentle cleansing with pure water and rose water.' },
      { title: 'Chandan & Floral Shringar', detail: 'Traditional tripundra and layered marigold-jasmine garlands.' },
      { title: 'Bilva Archana & Stotra', detail: 'Chanting of Shiva Ashtottara with bilva leaf offerings.' },
      { title: 'Sandhya Aarti', detail: 'Warm brass lamp aarti, pushpanjali, and prasad.' },
    ],
    samagri: [
      'Fresh marigold, jasmine & seasonal floral garlands',
      'Bilva leaves, sandalwood paste & rose water',
      'Brass diya, camphor, incense & sweet prasad',
    ],
    includedInBooking: DEFAULT_INCLUDED,
    packages: buildStandardPackages(2100, '1 – 1.5 Hours'),
    faqs: [
      {
        question: 'Is photography allowed during the floral shringar?',
        answer: 'Yes, quiet respectful remembrance photos before or after the main sankalp are welcome inside the private pavilion.',
      },
    ],
    reviews: [],
    relatedSlugs: ['rudrabhishek-puja', 'satyanarayan-puja', 'laghu-rudrabhishek'],
  },
];
