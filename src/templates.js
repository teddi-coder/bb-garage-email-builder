// BB Garage — Pre-load email templates
// Each template is a complete block sequence ready to load onto the canvas

export const TEMPLATES = [
  {
    id: 'monthly-service',
    name: 'Monthly Service Reminder',
    icon: 'fa-calendar-check',
    description: 'Seasonal reminder to book a routine service',
    blocks: [
      {
        type: 'header',
        content: {
          logoText: 'BB Garage',
          tagline: 'Professional Auto Services',
          phone: '(02) 0000 0000',
          bgColor: '#1a1a1a',
        },
      },
      {
        type: 'hero',
        content: {
          headline: "Time for your next service?",
          subline: "Don't let it go too long — a quick check-up now can prevent costly repairs down the track.",
          ctaText: 'Book Online',
          ctaUrl: 'https://bbgarage.com.au/book',
          bgColor: '#D32E2A',
        },
      },
      {
        type: 'text',
        content: {
          heading: 'Stay on top of your car\'s health',
          body: 'Regular servicing keeps your vehicle running safely and efficiently. Our team will check all the essentials — oil, filters, brakes, tyres, and more — and give you an honest report on what needs attention.',
          bgColor: '#FFFFFF',
        },
      },
      {
        type: 'twoCol',
        content: {
          left: { icon: '🔧', title: 'Log Book Service', body: 'Keep your manufacturer warranty intact with our comprehensive log book servicing, completed to factory specs.' },
          right: { icon: '🛞', title: 'Tyre Check', body: 'We\'ll inspect tread depth, pressure, and condition on all four tyres — free with any service booking.' },
          bgColor: '#FFFFFF',
        },
      },
      {
        type: 'divider',
        content: { style: 'line', spacer: '16', color: '#E0E0E0', bgColor: '#FFFFFF' },
      },
      {
        type: 'cta',
        content: {
          text: 'Book Your Service',
          url: 'https://bbgarage.com.au/book',
          bgColor: '#D32E2A',
          textColor: '#FFFFFF',
        },
      },
      {
        type: 'footer',
        content: {
          address: '123 Auto Street, Suburb NSW 2000',
          phone: '(02) 0000 0000',
          email: 'info@bbgarage.com.au',
          unsubUrl: '*|UNSUB|*',
          bgColor: '#1a1a1a',
        },
      },
    ],
  },

  {
    id: 'seasonal-offer',
    name: 'Seasonal Offer',
    icon: 'fa-tag',
    description: 'Promotional email for a special deal',
    blocks: [
      {
        type: 'header',
        content: {
          logoText: 'BB Garage',
          tagline: 'Professional Auto Services',
          phone: '(02) 0000 0000',
          bgColor: '#1a1a1a',
        },
      },
      {
        type: 'hero',
        content: {
          headline: 'Winter Ready Special',
          subline: 'Get your car sorted before the cold sets in. Limited spots available.',
          ctaText: 'See the Offer',
          ctaUrl: 'https://bbgarage.com.au/book',
          bgColor: '#8B1E1B',
        },
      },
      {
        type: 'offer',
        content: {
          badge: 'LIMITED TIME',
          headline: '$39 Winter Safety Check',
          detail: 'Includes battery test, tyre pressure, brake inspection, and fluid top-up. Book before 31 July to lock in this price.',
          ctaText: 'Claim This Offer',
          ctaUrl: 'https://bbgarage.com.au/book',
          bgColor: '#D32E2A',
        },
      },
      {
        type: 'text',
        content: {
          heading: 'Why a winter check matters',
          body: 'Cold weather puts extra strain on batteries, tyres, and brakes. A quick inspection now means you\'re not left stranded when temperatures drop. Our winter check covers everything your car needs to perform reliably through the cooler months.',
          bgColor: '#FFFFFF',
        },
      },
      {
        type: 'testimonial',
        content: {
          quote: 'Booked in for the winter special and they found my battery was on its last legs. Sorted it on the spot — couldn\'t be happier.',
          author: 'Michael T.',
          stars: 5,
          bgColor: '#F4F4F4',
        },
      },
      {
        type: 'cta',
        content: {
          text: 'Book Before 31 July',
          url: 'https://bbgarage.com.au/book',
          bgColor: '#D32E2A',
          textColor: '#FFFFFF',
        },
      },
      {
        type: 'footer',
        content: {
          address: '123 Auto Street, Suburb NSW 2000',
          phone: '(02) 0000 0000',
          email: 'info@bbgarage.com.au',
          unsubUrl: '*|UNSUB|*',
          bgColor: '#1a1a1a',
        },
      },
    ],
  },

  {
    id: 'new-customer',
    name: 'New Customer Welcome',
    icon: 'fa-handshake',
    description: 'Onboarding email for first-time customers',
    blocks: [
      {
        type: 'header',
        content: {
          logoText: 'BB Garage',
          tagline: 'Professional Auto Services',
          phone: '(02) 0000 0000',
          bgColor: '#1a1a1a',
        },
      },
      {
        type: 'hero',
        content: {
          headline: 'Welcome to BB Garage',
          subline: 'We\'re glad you\'re here. Here\'s everything you need to know about getting your car looked after with us.',
          ctaText: 'Book Your First Service',
          ctaUrl: 'https://bbgarage.com.au/book',
          bgColor: '#D32E2A',
        },
      },
      {
        type: 'text',
        content: {
          heading: 'Honest service, every time',
          body: 'At BB Garage, we don\'t do unnecessary upsells. We\'ll tell you exactly what your car needs, show you why, and give you a clear price before we start any work. No surprises on the invoice.',
          bgColor: '#FFFFFF',
        },
      },
      {
        type: 'service',
        content: {
          icon: '🔧',
          title: 'Log Book Servicing',
          description: 'Keep your new car warranty intact. We service all makes and models to manufacturer specifications using quality parts.',
          bgColor: '#FFFFFF',
        },
      },
      {
        type: 'service',
        content: {
          icon: '🔩',
          title: 'Mechanical Repairs',
          description: 'Brakes, suspension, steering, clutch, engine — our team handles it all with honest pricing and a detailed job card.',
          bgColor: '#F4F4F4',
        },
      },
      {
        type: 'service',
        content: {
          icon: '🔍',
          title: 'Pre-Purchase Inspections',
          description: 'Buying a used car? We\'ll give it a thorough once-over and give you a written report so you can buy with confidence.',
          bgColor: '#FFFFFF',
        },
      },
      {
        type: 'testimonial',
        content: {
          quote: 'BB Garage always looks after my car properly. Honest, reliable, and reasonably priced — I wouldn\'t go anywhere else.',
          author: 'Sarah M.',
          stars: 5,
          bgColor: '#F4F4F4',
        },
      },
      {
        type: 'cta',
        content: {
          text: 'Book Your First Appointment',
          url: 'https://bbgarage.com.au/book',
          bgColor: '#D32E2A',
          textColor: '#FFFFFF',
        },
      },
      {
        type: 'footer',
        content: {
          address: '123 Auto Street, Suburb NSW 2000',
          phone: '(02) 0000 0000',
          email: 'info@bbgarage.com.au',
          unsubUrl: '*|UNSUB|*',
          bgColor: '#1a1a1a',
        },
      },
    ],
  },

  {
    id: 'review-request',
    name: 'Review Request',
    icon: 'fa-star',
    description: 'Post-service follow-up asking for a Google review',
    blocks: [
      {
        type: 'header',
        content: {
          logoText: 'BB Garage',
          tagline: 'Professional Auto Services',
          phone: '(02) 0000 0000',
          bgColor: '#1a1a1a',
        },
      },
      {
        type: 'text',
        content: {
          heading: 'How did we do?',
          body: 'Thanks for bringing your car in to BB Garage. We hope everything\'s running smoothly — and we\'d love to know how your experience was.',
          bgColor: '#FFFFFF',
        },
      },
      {
        type: 'offer',
        content: {
          badge: 'QUICK FAVOUR',
          headline: 'Leave us a Google review',
          detail: 'It only takes a minute and it helps other drivers in the area find honest, reliable mechanics. We\'d really appreciate it.',
          ctaText: 'Leave a Review',
          ctaUrl: 'https://g.page/bbgarage/review',
          bgColor: '#D32E2A',
        },
      },
      {
        type: 'text',
        content: {
          heading: 'Need anything else?',
          body: 'If you have any questions about the work we did, or something doesn\'t feel right, give us a call. We\'re always happy to help.',
          bgColor: '#F4F4F4',
        },
      },
      {
        type: 'cta',
        content: {
          text: 'Call Us',
          url: 'tel:0200000000',
          bgColor: '#1a1a1a',
          textColor: '#FFFFFF',
        },
      },
      {
        type: 'footer',
        content: {
          address: '123 Auto Street, Suburb NSW 2000',
          phone: '(02) 0000 0000',
          email: 'info@bbgarage.com.au',
          unsubUrl: '*|UNSUB|*',
          bgColor: '#1a1a1a',
        },
      },
    ],
  },
]
