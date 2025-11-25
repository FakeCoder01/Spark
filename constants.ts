
import { UserProfile, QuizQuestion } from './types';

export const INTERESTS_LIST = [
  "Hiking", "Photography", "Cooking", "Gaming", "Travel", 
  "Art", "Music", "Fitness", "Tech", "Foodie", 
  "Movies", "Yoga", "Reading", "Dancing", "Pets", "Astrology", 
  "Politics", "Cars", "Fashion", "Writing", "Spirituality",
  "Nightlife", "Tantra", "Poly", "Wine Tasting"
];

export const ZODIAC_SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", 
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

export const LOVE_LANGUAGES = [
  "Words of Affirmation", "Acts of Service", "Receiving Gifts", "Quality Time", "Physical Touch"
];

export const RELATIONSHIP_GOALS = [
    { key: 'Long-term', label: 'Long-term' },
    { key: 'Short-term', label: 'Short-term' },
    { key: 'Friends', label: 'Friends' },
    { key: 'Hookup', label: 'Hookup / ONS', isAdult: true },
    { key: 'Casual Sex', label: 'Casual Sex', isAdult: true },
    { key: 'Group Fun/Orgy', label: 'Group Fun / Orgy', isAdult: true },
    { key: 'Kink/BDSM', label: 'Kink / BDSM', isAdult: true },
    { key: 'Figuring it out', label: 'Figuring it out' }
];

export const PROFILE_PROMPTS = [
  "A non-negotiable for me is...",
  "My simple pleasure is...",
  "I'm overly competitive about...",
  "The way to win me over is...",
  "My most controversial opinion is...",
  "Two truths and a lie...",
  "I'll brag about you to my friends if...",
  "My golden rule is...",
  "Best travel story...",
  "I geek out on..."
];

export const VIBE_CHECK_QUESTIONS: QuizQuestion[] = [
  // Fun / Icebreakers
  {
    id: 'q1',
    category: 'Fun',
    question: "What's your ideal Sunday?",
    options: ["Brunch & Mimosas", "Hiking Nature Trail", "Netflix Binge", "Farmer's Market"]
  },
  {
    id: 'q2',
    category: 'Fun',
    question: "Pick a vacation vibe",
    options: ["Relaxing on a beach", "Exploring a city", "Party in Ibiza", "Cabin in the woods"]
  },
  // Deep / Values
  {
    id: 'q3',
    category: 'Deep',
    question: "What matters most in a partner?",
    options: ["Ambition", "Empathy", "Humor", "Loyalty"]
  },
  {
    id: 'q4',
    category: 'Deep',
    question: "How do you handle conflict?",
    options: ["Talk it out immediately", "Need space then talk", "Write a letter", "Pretend it didn't happen"]
  },
  // Date Night
  {
    id: 'q5',
    category: 'Date Night',
    question: "First date preference?",
    options: ["Coffee & Walk", "Fancy Dinner", "Interactive Activity", "Drinks at a Dive Bar"]
  },
  {
    id: 'q6',
    category: 'Date Night',
    question: "Who pays on the first date?",
    options: ["Split the bill", "Whoever asked", "The gentleman", "Rock paper scissors"]
  },
  // Spicy
  {
      id: 'q7',
      category: 'Spicy',
      question: "Lights on or off?",
      options: ["On", "Off", "Mood lighting", "Candlelight"]
  }
];

// Mock data to simulate the "Django/Postgres" backend
export const MOCK_PROFILES: UserProfile[] = [
  {
    id: '1',
    name: 'Sarah',
    age: 24,
    bio: 'Adventure seeker. If you can keep up properly on a hike, drinks are on me. Looking for someone kind.',
    images: [
        'https://picsum.photos/400/600?random=1', 
        'https://picsum.photos/400/600?random=101',
        'https://picsum.photos/400/600?random=201'
    ],
    interests: ['Hiking', 'Travel', 'Coffee', 'Astrology'],
    jobTitle: 'UX Designer',
    location: 'New York, NY',
    distanceMiles: 3,
    height: "5'6\"",
    zodiac: "Leo",
    drinking: "Socially",
    smoking: "No",
    religion: "Agnostic",
    relationshipGoal: "Long-term",
    loveLanguage: "Quality Time",
    personalityType: "Extrovert",
    communicationStyle: "FaceTime",
    spotifyAnthem: { track: "Heat Waves", artist: "Glass Animals", image: "https://picsum.photos/50/50?random=1" },
    vibePrompts: [
        { id: 'p1', question: "My simple pleasure is...", answer: "Iced coffee even in winter ❄️" },
        { id: 'p2', question: "I'm overly competitive about...", answer: "Mario Kart. I will destroy you." }
    ]
  },
  {
    id: '2',
    name: 'Jessica',
    age: 26,
    bio: 'Art lover. Looking for my muse or just someone to eat pasta with. I love deep convos.',
    images: [
        'https://picsum.photos/400/600?random=2', 
        'https://picsum.photos/400/600?random=102',
        'https://picsum.photos/400/600?random=202'
    ],
    interests: ['Art', 'Museums', 'Wine', 'Reading'],
    jobTitle: 'Architect',
    location: 'Brooklyn, NY',
    distanceMiles: 5,
    height: "5'8\"",
    zodiac: "Pisces",
    drinking: "Socially",
    smoking: "No",
    religion: "Spiritual",
    relationshipGoal: "Figuring it out",
    loveLanguage: "Words of Affirmation",
    personalityType: "Introvert",
    vibePrompts: [
        { id: 'p1', question: "The way to win me over is...", answer: "Cook me a meal I haven't tried before." }
    ]
  },
  {
    id: '3',
    name: 'Emily',
    age: 23,
    bio: 'Tech geek by day, gamer by night. I will beat you in Mario Kart.',
    images: ['https://picsum.photos/400/600?random=3', 'https://picsum.photos/400/600?random=103'],
    interests: ['Gaming', 'Tech', 'Anime'],
    jobTitle: 'Software Engineer',
    location: 'Jersey City, NJ',
    distanceMiles: 8,
    height: "5'4\"",
    zodiac: "Gemini",
    drinking: "Never",
    smoking: "No",
    relationshipGoal: "Long-term",
    loveLanguage: "Acts of Service",
    personalityType: "Ambivert"
  },
  {
    id: '4',
    name: 'Chloe',
    age: 25,
    bio: 'Yoga instructor living in the moment. Good vibes only. Swipe right if you have a dog.',
    images: ['https://picsum.photos/400/600?random=4', 'https://picsum.photos/400/600?random=104'],
    interests: ['Yoga', 'Wellness', 'Vegan', 'Pets'],
    jobTitle: 'Yoga Instructor',
    location: 'Manhattan, NY',
    distanceMiles: 2,
    height: "5'7\"",
    zodiac: "Libra",
    drinking: "Socially",
    smoking: "Sometimes",
    relationshipGoal: "Casual Sex",
    loveLanguage: "Physical Touch"
  },
  {
    id: '5',
    name: 'Maya',
    age: 27,
    bio: 'Looking for exciting nights and open minded people. Don\'t be boring.',
    images: ['https://picsum.photos/400/600?random=5', 'https://picsum.photos/400/600?random=105'],
    interests: ['Nightlife', 'Music', 'Tantra'],
    jobTitle: 'DJ',
    location: 'Queens, NY',
    distanceMiles: 12,
    height: "5'5\"",
    zodiac: "Scorpio",
    drinking: "Regularly",
    smoking: "No",
    relationshipGoal: "Group Fun/Orgy",
    loveLanguage: "Acts of Service"
  }
];

export const CURRENT_USER_ID = 'me';
