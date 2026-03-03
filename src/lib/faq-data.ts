import type { FaqCategory } from '@/types';

export const faqCategories: FaqCategory[] = [
  {
    name: 'General',
    items: [
      {
        question: 'What is The Pack?',
        answer: 'The Pack is a social travel app for backpackers aged 18-35. It helps you find travel buddies, join activities, chat with fellow travelers, and get AI-powered travel advice — all in one app.',
      },
      {
        question: 'How is The Pack different from other social apps?',
        answer: 'The Pack is purpose-built for backpackers and travelers. We connect people based on itinerary overlap, travel style, and shared interests — so you find companions who actually travel the way you do. Everything revolves around real-world activities and adventures, not endless scrolling.',
      },
      {
        question: 'Who is The Pack for?',
        answer: 'The Pack is designed for backpackers and budget travelers aged 18-35. Whether you\'re on a gap year, working remotely, or taking a short trip, if you want to meet fellow travelers and join activities, The Pack is for you.',
      },
      {
        question: 'Is The Pack available in my country?',
        answer: 'The Pack works worldwide wherever you have an internet connection. The app is most active in popular backpacker destinations across Southeast Asia, Europe, Central and South America, and Oceania.',
      },
    ],
  },
  {
    name: 'Account & Billing',
    items: [
      {
        question: 'Is The Pack free to use?',
        answer: 'Yes! The Pack is free to download and use with core features. You can browse activities, join events, and access limited chat and AI features. Pro and Premium plans unlock additional features like unlimited chat, more AI questions, and ride-sharing.',
      },
      {
        question: 'How do I upgrade my plan?',
        answer: 'Open The Pack app, go to your Profile, and tap "Upgrade Plan." You\'ll see the available options with a 7-day free trial for both Pro and Premium plans.',
      },
      {
        question: 'Can I cancel my subscription?',
        answer: 'Yes, cancel anytime through your App Store (iOS) or Google Play (Android) subscription settings. You\'ll keep your current plan until the end of your billing period.',
      },
      {
        question: 'Do you offer refunds?',
        answer: 'Refunds are handled by Apple or Google depending on your platform. Contact their support for refund requests. If you cancelled during the free trial period, you won\'t be charged.',
      },
    ],
  },
  {
    name: 'Features',
    items: [
      {
        question: 'What types of activities can I join?',
        answer: 'The Pack has five activity types: Tours (guided explorations), Drinks (bar sessions and pub crawls), Bites (food experiences), Rides (shared transport), and Meetups (casual hangouts). You can also create your own activities.',
      },
      {
        question: 'How does the AI Buddy work?',
        answer: 'Backpack Buddy is your AI travel assistant powered by GPT-4o-mini. Ask it about destinations, budgets, itineraries, local tips, or language help. Free users get 3 questions/day, Pro gets 50, and Premium gets unlimited.',
      },
      {
        question: 'How does ride-sharing work?',
        answer: 'Ride-sharing is a Premium feature that lets you post rides or join others\' journeys. Post your route, available seats, and cost split. Other travelers can request to join, and you coordinate in a dedicated group chat.',
      },
      {
        question: 'Can I use The Pack offline?',
        answer: 'The Pack requires an internet connection for most features. However, you can view your existing conversations and saved activities offline. They\'ll sync when you reconnect.',
      },
    ],
  },
  {
    name: 'Safety',
    items: [
      {
        question: 'How does The Pack keep me safe?',
        answer: 'We use email and phone verification, content moderation, and community reporting tools. All users can block and report inappropriate behavior. We also have community guidelines that all members agree to follow.',
      },
      {
        question: 'How do I report someone?',
        answer: 'Tap the three dots on any profile or message and select "Report." Choose a reason, add details if needed, and submit. Our team reviews reports within 24 hours.',
      },
      {
        question: 'What data do you collect?',
        answer: 'We collect the minimum data needed to run the service — profile information, activity data, and messages. We never sell your data to third parties. See our Privacy Policy for full details.',
      },
    ],
  },
];
