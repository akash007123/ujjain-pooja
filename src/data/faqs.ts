import type { FaqItem } from '../types';

export const FAQ_CATEGORIES: FaqItem['category'][] = [
  'General Questions',
  'Puja Information',
  'Booking',
  'Payment',
  'Cancellation',
  'Accommodation and Travel',
];

export const ALL_FAQS: FaqItem[] = [
  {
    id: 'faq-gen-1',
    category: 'General Questions',
    question: 'Is this website connected to the official Shri Mahakaleshwar Temple Trust?',
    answer:
      'No. Ujjain Puja is an independent demo booking platform designed to help devotees explore traditional Hindu rituals performed across Ujjain. Official Mahakaleshwar Jyotirlinga inner sanctum tickets and Bhasma Aarti reservations are handled solely by the Shri Mahakaleshwar Temple Management Committee.',
  },
  {
    id: 'faq-gen-2',
    category: 'General Questions',
    question: 'Do pujas guarantee marriage, wealth, health, or specific life outcomes?',
    answer:
      'No. Hindu Vedic rituals are deeply meaningful acts of devotion, gratitude, discipline, and ancestral tradition. We strictly refrain from guaranteeing cures, financial gain, marriage timelines, or specific worldly results.',
  },
  {
    id: 'faq-gen-3',
    category: 'General Questions',
    question: 'Is this a real live booking portal or a frontend demonstration?',
    answer:
      'This initial version is a frontend-only demonstration using structured sample data and browser localStorage to showcase the complete browsing and multi-step booking experience. No live reservation or real financial transaction is processed.',
  },
  {
    id: 'faq-puja-1',
    category: 'Puja Information',
    question: 'Are puja samagri and fresh flowers included in the packages?',
    answer:
      'Yes, all sample package tiers include freshly sourced puja samagri, flowers, kalash arrangements, pure ghee, and seasonal offerings so visiting devotees do not need to shop across crowded markets.',
  },
  {
    id: 'faq-puja-2',
    category: 'Puja Information',
    question: 'What traditional attire should we wear for rituals in Ujjain?',
    answer:
      'Traditional Indian attire is warmly recommended—dhoti-kurta or kurta-pajama for men, and saree or salwar suit for women. Auspicious shades such as saffron, yellow, red, or cream are commonly preferred depending on the ceremony.',
  },
  {
    id: 'faq-puja-3',
    category: 'Puja Information',
    question: 'Which languages can the Vedic pandits explain the rituals in?',
    answer:
      'Mantras are chanted in classical Sanskrit, accompanied by calm explanations in Hindi. Brief English summaries can also be requested in Step 4 of the booking form for international or non-Hindi-speaking families.',
  },
  {
    id: 'faq-book-1',
    category: 'Booking',
    question: 'How far in advance should a devotee reserve a puja date?',
    answer:
      'For auspicious days such as Tuesdays (Mangal Dosh), Shravan Mondays, Amavasya, or Purnima, reserving at least 7–14 days in advance is recommended in real-world operations so pandits and pavilions can be coordinated smoothly.',
  },
  {
    id: 'faq-book-2',
    category: 'Booking',
    question: 'Can we view our saved demo booking later?',
    answer:
      'Yes. When you complete the 6-step demo flow, your generated demo booking ID is saved in localStorage and can be reviewed anytime on the Book Puja page inside the Demo Bookings History section.',
  },
  {
    id: 'faq-pay-1',
    category: 'Payment',
    question: 'Will my card, UPI, or bank account be charged during this demo?',
    answer:
      'No. There is zero payment gateway integration in this frontend version. All amounts, taxes, and arrangement fees displayed in the booking summary are transparent illustrative placeholders.',
  },
  {
    id: 'faq-pay-2',
    category: 'Payment',
    question: 'Are the prices shown on individual puja pages fixed or sample estimates?',
    answer:
      'All prices are editable sample estimates in INR (₹) intended to demonstrate clear package comparisons and itemized breakdowns. Actual real-world dakshina and samagri pricing depends on ritual scope, pandit count, and temple schedule.',
  },
  {
    id: 'faq-cancel-1',
    category: 'Cancellation',
    question: 'How would rescheduling or cancellation work in a live booking?',
    answer:
      'Our policy page outlines a transparent devotee-friendly structure—allowing flexible rescheduling for travel delays or auspicious date changes. Please visit /cancellation-refund-policy for the full sample policy.',
  },
  {
    id: 'faq-travel-1',
    category: 'Accommodation and Travel',
    question: 'How do devotees travel to Ujjain from outside Madhya Pradesh?',
    answer:
      'Ujjain is well connected via Ujjain Junction railway station and is approximately 55 km (about 1.5 hours by road) from Devi Ahilya Bai Holkar Airport in Indore.',
  },
  {
    id: 'faq-travel-2',
    category: 'Accommodation and Travel',
    question: 'Are nearby temples easily reachable on the same day?',
    answer:
      'Yes. Shri Mahakaleshwar, Harsiddhi Mata, Ram Ghat (Shipra River), and Mahakal Lok are located close together in the central heritage zone. Mangalnath and Sandipani Ashram are a short 15–20 minute drive away.',
  },
];
