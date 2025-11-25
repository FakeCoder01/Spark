
import { UserProfile, Match, Message, FilterCriteria } from '../types';
import { MOCK_PROFILES, CURRENT_USER_ID } from '../constants';

// In-memory storage simulation
let matches: Match[] = [];
let messagesStore: Record<string, Message[]> = {};
let likedProfiles: Set<string> = new Set();
let passedProfiles: Set<string> = new Set();
let userProfile: Partial<UserProfile> = {
  id: CURRENT_USER_ID,
  name: '',
  age: 18,
  bio: '',
  images: [],
  interests: [],
  drinking: 'Socially',
  smoking: 'No',
  relationshipGoal: 'Long-term'
};

// --- User Service ---
export const saveUserProfile = (profileData: Partial<UserProfile>) => {
  userProfile = { ...userProfile, ...profileData };
  return userProfile as UserProfile;
};

export const getUserProfile = () => userProfile;

// --- Feed Service ---
export const getRecommendations = (filters?: FilterCriteria): UserProfile[] => {
  // 1. Filter out seen profiles
  let recs = MOCK_PROFILES.filter(p => !likedProfiles.has(p.id) && !passedProfiles.has(p.id));

  // 2. Apply Filters if they exist
  if (filters) {
    recs = recs.filter(p => {
      if (p.age < filters.minAge || p.age > filters.maxAge) return false;
      if (p.distanceMiles > filters.maxDistance) return false;
      if (filters.relationshipGoal && filters.relationshipGoal !== 'Any' && p.relationshipGoal !== filters.relationshipGoal) return false;
      return true;
    });
  }

  return recs;
};

// --- Match Service ---
export const swipeProfile = (targetId: string, direction: 'left' | 'right' | 'up'): { isMatch: boolean; match?: Match } => {
  if (direction === 'left') {
    passedProfiles.add(targetId);
    return { isMatch: false };
  } else {
    likedProfiles.add(targetId);
    
    // MOCK ALGORITHM: 
    // Swipe Right = 40% chance. Swipe Up (Super Like) = 80% chance.
    const matchChance = direction === 'up' ? 0.8 : 0.4;
    const isMatch = Math.random() < matchChance; 

    if (isMatch) {
      const targetUser = MOCK_PROFILES.find(p => p.id === targetId);
      if (targetUser) {
        const newMatch: Match = {
          id: `match_${Date.now()}`,
          userId: targetUser.id,
          userProfile: targetUser,
          timestamp: Date.now(),
          messages: []
        };
        matches = [newMatch, ...matches];
        messagesStore[newMatch.id] = [];
        return { isMatch: true, match: newMatch };
      }
    }
    return { isMatch: false };
  }
};

export const getMatches = () => matches;

// --- Chat Service ---
export const getMessages = (matchId: string) => messagesStore[matchId] || [];

export const sendMessage = (
  matchId: string, 
  content: string, 
  type: 'text' | 'image' | 'video' = 'text',
  isSender: boolean = true
) => {
  const msg: Message = {
    id: `msg_${Date.now()}_${Math.random()}`,
    senderId: isSender ? CURRENT_USER_ID : 'them',
    timestamp: Date.now(),
    type: type,
  };

  if (type === 'text') {
    msg.text = content;
  } else {
    msg.mediaUrl = content; // content is URL here
    msg.text = type === 'image' ? 'Sent a photo' : 'Sent a video';
  }
  
  if (!messagesStore[matchId]) messagesStore[matchId] = [];
  messagesStore[matchId].push(msg);
  
  // Update last message
  const matchIndex = matches.findIndex(m => m.id === matchId);
  if (matchIndex > -1) {
    matches[matchIndex].lastMessage = msg.text;
    const match = matches.splice(matchIndex, 1)[0];
    matches.unshift(match);
  }

  return msg;
};

export const simulateReply = (matchId: string, callback: (msg: Message) => void) => {
    setTimeout(() => {
        const replies = [
            "Haha, that's hilarious!",
            "I was just thinking the same thing.",
            "Tell me more about that.",
            "Are you free this weekend?",
            "Lol 😂"
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        const msg = sendMessage(matchId, randomReply, 'text', false);
        callback(msg);
    }, 3000);
}