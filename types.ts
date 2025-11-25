
export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  images: string[]; // Max 8
  interests: string[];
  jobTitle: string;
  location: string;
  distanceMiles: number;
  // Extended Details
  height?: string; // e.g. "5'10""
  zodiac?: string;
  drinking?: 'Socially' | 'Never' | 'Regularly';
  smoking?: 'No' | 'Yes' | 'Sometimes';
  religion?: string;
  education?: string;
  relationshipGoal?: 'Long-term' | 'Short-term' | 'Figuring it out' | 'Friends' | 'Hookup' | 'Casual Sex' | 'Group Fun/Orgy' | 'Kink/BDSM';
  loveLanguage?: string;
  communicationStyle?: 'Texting' | 'Calling' | 'FaceTime' | 'In Person';
  personalityType?: 'Introvert' | 'Extrovert' | 'Ambivert';
  spotifyAnthem?: {
    track: string;
    artist: string;
    image: string;
  };
  voiceIntro?: {
    duration: number; // seconds
    url: string; // mock url
  };
  vibePrompts?: VibePrompt[];
  isPremium?: boolean; // New Premium Flag
}

export interface VibePrompt {
  id: string;
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: string;
  category: 'Fun' | 'Deep' | 'Spicy' | 'Date Night';
  question: string;
  options: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text?: string;
  timestamp: number;
  isAiGenerated?: boolean;
  type?: 'text' | 'quiz_invite' | 'quiz_result' | 'image' | 'video';
  mediaUrl?: string; // For images/videos
  quizData?: {
    category?: string;
    question: string;
    options: string[];
    correctAnswer?: string;
    selectedAnswer?: string;
  };
}

export interface Match {
  id: string;
  userId: string;
  userProfile: UserProfile;
  timestamp: number;
  messages: Message[];
  lastMessage?: string;
  compatibilityScore?: number;
  isBlindDate?: boolean;
}

export interface FilterCriteria {
  minAge: number;
  maxAge: number;
  maxDistance: number; // miles
  relationshipGoal?: string;
}

export enum AppView {
  AUTH = 'AUTH',
  ONBOARDING = 'ONBOARDING',
  SWIPE = 'SWIPE',
  MATCHES = 'MATCHES',
  CHAT = 'CHAT',
  PROFILE = 'PROFILE',
  HOT_TAKES = 'HOT_TAKES',
}

export enum AuthStep {
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  FORGOT_PASSWORD = 'FORGOT_PASSWORD',
  OTP_VERIFY = 'OTP_VERIFY',
  RESET_PASSWORD = 'RESET_PASSWORD'
}

export type SwipeDirection = 'left' | 'right' | 'up';

export type Language = 'en' | 'ru';
