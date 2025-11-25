
import React, { useState, useEffect } from 'react';
import { UserProfile, AppView, Match, FilterCriteria, Language } from './types';
import { MOCK_PROFILES } from './constants';
import { swipeProfile, getMatches, getRecommendations, saveUserProfile } from './services/mockBackend';
import SwipeCard from './components/SwipeCard';
import MatchOverlay from './components/MatchOverlay';
import FilterModal from './components/FilterModal';
import Onboarding from './views/Onboarding';
import ChatView from './views/ChatView';
import ProfileView from './views/ProfileView';
import AuthView from './views/AuthView';
import { Flame, MessageCircle, User, SlidersHorizontal, MapPin, Search, ArrowLeft, ThumbsUp, ThumbsDown } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { AnimatePresence, motion } from 'framer-motion';

// Helper for classes
function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const pageVariants = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.02, transition: { duration: 0.2 } }
};

export default function App() {
  const [view, setView] = useState<AppView>(AppView.AUTH);
  const [lang, setLang] = useState<Language>('en'); // Default Language
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [currentMatch, setCurrentMatch] = useState<UserProfile | null>(null);
  const [activeChatMatch, setActiveChatMatch] = useState<Match | null>(null);
  const [matchesList, setMatchesList] = useState<Match[]>([]);
  
  // Filtering State
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterCriteria>({
    minAge: 18,
    maxAge: 35,
    maxDistance: 20
  });

  // Hot Takes State
  const [hotTakeIndex, setHotTakeIndex] = useState(0);
  const hotTakes = [
      "Pineapple belongs on pizza",
      "Texting is better than calling",
      "Cats are better than dogs",
      "Summer is the best season",
      "Star Wars > Star Trek"
  ];
  
  // Initialize
  useEffect(() => {
    // In a real app, check auth token here
  }, []);

  const handleLoginSuccess = () => {
      // Mock check if user needs onboarding or goes straight to app
      setView(AppView.ONBOARDING);
  }

  const handleOnboardingComplete = (data: Partial<UserProfile>) => {
    saveUserProfile(data);
    setProfiles(getRecommendations(filters));
    setView(AppView.SWIPE);
  };

  const handleSwipe = (direction: 'left' | 'right' | 'up') => {
    if (profiles.length === 0) return;
    
    const targetProfile = profiles[0];
    const { isMatch, match } = swipeProfile(targetProfile.id, direction);

    setProfiles(prev => prev.slice(1));

    if (isMatch && match) {
      setCurrentMatch(targetProfile);
      setMatchesList(getMatches());
    }
  };

  const openChat = (match: Match) => {
    setActiveChatMatch(match);
    setView(AppView.CHAT);
  };

  const applyFilters = (newFilters: FilterCriteria) => {
    setFilters(newFilters);
    setShowFilters(false);
    setProfiles(getRecommendations(newFilters));
  };

  const handleHotTake = (vote: boolean) => {
      // Logic to find matches who voted same
      if (hotTakeIndex < hotTakes.length - 1) {
          setHotTakeIndex(prev => prev + 1);
      } else {
          // Finish
          setView(AppView.SWIPE);
          setHotTakeIndex(0);
      }
  };

  // --- Views ---

  const renderSwipeDeck = () => {
    if (profiles.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
           <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mb-6 animate-pulse-slow border border-white/5">
             <Search className="text-gray-500" size={40} />
           </div>
           <h2 className="text-2xl font-bold text-white mb-2">That's everyone</h2>
           <p className="text-gray-400 max-w-xs mb-6">No more profiles match your current criteria.</p>
           <button 
             onClick={() => setShowFilters(true)}
             className="px-6 py-2 bg-white/10 border border-white/20 rounded-full font-bold hover:bg-white/20 transition-colors"
           >
             Adjust Filters
           </button>
           <button 
             onClick={() => setProfiles(getRecommendations(filters))} 
             className="mt-4 text-sm text-primary hover:underline"
           >
             Refresh List
           </button>
        </div>
      );
    }

    return (
      <div className="relative w-full max-w-md h-[70vh] mx-auto mt-4 px-4">
        {profiles.map((profile, index) => (
          <SwipeCard
            key={profile.id}
            profile={profile}
            onSwipe={handleSwipe}
            style={{ zIndex: profiles.length - index }}
          />
        )).reverse()} 
      </div>
    );
  };

  const renderMatchesList = () => {
    const list = getMatches();
    return (
      <div className="p-6 h-full overflow-y-auto bg-background no-scrollbar">
        <h1 className="text-3xl font-extrabold mb-6 text-white tracking-tight">Messages</h1>
        
        {/* Hot Takes Teaser */}
        <div 
            onClick={() => setView(AppView.HOT_TAKES)}
            className="mb-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-4 cursor-pointer hover:scale-[1.02] transition-transform shadow-lg relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 p-4 opacity-20"><Flame size={64} /></div>
            <div className="relative z-10">
                <h3 className="text-white font-bold text-lg mb-1">Play Hot Takes 🔥</h3>
                <p className="text-white/80 text-xs">Swipe on opinions to find your soulmate.</p>
            </div>
        </div>
        
        {/* New Matches Row */}
        <div className="mb-8">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">New Sparks</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {list.length === 0 && <p className="text-gray-500 text-sm">No new matches yet.</p>}
                {list.map(m => (
                    <div key={m.id} className="flex flex-col items-center min-w-[70px] cursor-pointer" onClick={() => openChat(m)}>
                         <div className="w-16 h-16 rounded-full border-2 border-primary p-0.5 hover:scale-105 transition-transform">
                             <img src={m.userProfile.images[0]} className="w-full h-full rounded-full object-cover" alt="" />
                         </div>
                         <span className="text-white text-xs font-medium mt-2 truncate w-full text-center">{m.userProfile.name}</span>
                    </div>
                ))}
            </div>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {list.length === 0 ? (
            <div className="text-center mt-10">
                <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="text-gray-600"/>
                </div>
                <p className="text-gray-400">Start swiping to connect!</p>
            </div>
          ) : (
            list.map(m => (
              <div 
                key={m.id} 
                onClick={() => openChat(m)}
                className="flex items-center gap-4 p-4 bg-surface rounded-2xl border border-white/5 cursor-pointer hover:bg-white/5 transition-colors"
              >
                <div className="relative">
                    <img src={m.userProfile.images[0]} className="w-14 h-14 rounded-full object-cover" alt={m.userProfile.name} />
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-surface rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-lg text-white truncate">{m.userProfile.name}</h3>
                    <span className="text-xs text-gray-500 whitespace-nowrap">
                       {m.lastMessage ? 'Now' : 'New'}
                    </span>
                  </div>
                  <p className={cn("text-sm truncate", m.lastMessage ? "text-gray-400" : "text-primary italic")}>
                    {m.lastMessage || "It's a match! Say hello."}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  // --- HOT TAKES VIEW ---
  const renderHotTakes = () => {
      return (
          <div className="h-full flex flex-col items-center justify-center p-6 relative bg-gradient-to-b from-orange-900/40 to-background">
              <button 
                onClick={() => setView(AppView.MATCHES)} 
                className="absolute top-6 left-6 p-2 bg-white/10 rounded-full"
              >
                  <ArrowLeft className="text-white"/>
              </button>
              
              <div className="text-center mb-10">
                  <div className="inline-block p-3 rounded-full bg-orange-500/20 text-orange-500 mb-4 animate-bounce">
                      <Flame size={32} fill="currentColor" />
                  </div>
                  <h2 className="text-3xl font-black italic text-white uppercase tracking-tighter">Hot Takes</h2>
                  <p className="text-gray-400">Agree or Disagree?</p>
              </div>

              <motion.div 
                 key={hotTakeIndex}
                 initial={{ scale: 0.8, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 transition={{ type: "spring" }}
                 className="w-full max-w-xs bg-surface border border-white/10 rounded-3xl p-8 text-center shadow-2xl min-h-[300px] flex flex-col justify-center items-center"
              >
                  <p className="text-2xl font-bold text-white leading-tight">"{hotTakes[hotTakeIndex]}"</p>
              </motion.div>

              <div className="flex gap-8 mt-10">
                  <button 
                     onClick={() => handleHotTake(false)}
                     className="w-20 h-20 rounded-full bg-surface border-2 border-red-500 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                  >
                      <ThumbsDown size={32} />
                  </button>
                  <button 
                     onClick={() => handleHotTake(true)}
                     className="w-20 h-20 rounded-full bg-surface border-2 border-green-500 text-green-500 flex items-center justify-center hover:bg-green-500 hover:text-white transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                  >
                      <ThumbsUp size={32} />
                  </button>
              </div>
          </div>
      )
  };

  // --- Main Layout ---

  if (view === AppView.AUTH) {
      return <AuthView onLogin={handleLoginSuccess} lang={lang} setLang={setLang} />
  }

  if (view === AppView.ONBOARDING) {
    return <Onboarding onComplete={handleOnboardingComplete} lang={lang} />;
  }

  if (view === AppView.CHAT && activeChatMatch) {
    return (
      <div className="h-screen w-full max-w-md mx-auto bg-background shadow-2xl overflow-hidden flex flex-col">
        <ChatView match={activeChatMatch} onBack={() => setView(AppView.MATCHES)} />
      </div>
    );
  }
  
  if (view === AppView.HOT_TAKES) {
      return (
        <div className="h-screen w-full max-w-md mx-auto bg-background shadow-2xl overflow-hidden flex flex-col">
            {renderHotTakes()}
        </div>
      );
  }

  return (
    <div className="h-screen w-full flex items-center justify-center bg-transparent backdrop-blur-sm">
      <div className="w-full h-full max-w-md bg-background/90 backdrop-blur-3xl shadow-2xl overflow-hidden flex flex-col relative border-x border-white/5">
        
        {/* View Content */}
        <div className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {view === AppView.SWIPE && (
               <motion.div key="swipe" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="h-full flex flex-col">
                 <div className="flex items-center justify-between px-6 pt-6 pb-2 z-50 relative">
                   <h1 className="text-3xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary flex items-center gap-2 tracking-tighter">
                      <Flame className="text-secondary fill-secondary" /> SPARK
                   </h1>
                   <button 
                      onClick={() => setShowFilters(true)}
                      className="p-3 glass rounded-full text-white hover:bg-white/10 transition-colors"
                   >
                       <SlidersHorizontal size={18}/>
                   </button>
                 </div>
                 {renderSwipeDeck()}
               </motion.div>
            )}
            
            {view === AppView.MATCHES && (
                <motion.div key="matches" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="h-full">
                    {renderMatchesList()}
                </motion.div>
            )}

            {view === AppView.PROFILE && (
                <motion.div key="profile" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="h-full">
                    <ProfileView onLogout={() => setView(AppView.AUTH)} lang={lang} setLang={setLang} />
                </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-6 left-6 right-6 h-16 glass rounded-2xl flex justify-around items-center px-2 z-40 shadow-2xl shadow-black/50 border border-white/10">
           <button 
             onClick={() => setView(AppView.SWIPE)}
             className={cn("p-3 rounded-xl transition-all duration-300 relative", view === AppView.SWIPE ? "text-secondary scale-110" : "text-gray-400 hover:text-white")}
            >
             <Flame size={28} fill={view === AppView.SWIPE ? "currentColor" : "none"} />
             {view === AppView.SWIPE && <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-1/2 w-1 h-1 bg-secondary rounded-full -translate-x-1/2" />}
           </button>
           
           <button 
             onClick={() => { setMatchesList(getMatches()); setView(AppView.MATCHES); }}
             className={cn("p-3 rounded-xl transition-all duration-300 relative", view === AppView.MATCHES ? "text-secondary scale-110" : "text-gray-400 hover:text-white")}
            >
             <MessageCircle size={28} fill={view === AppView.MATCHES ? "currentColor" : "none"} />
             {view === AppView.MATCHES && <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-1/2 w-1 h-1 bg-secondary rounded-full -translate-x-1/2" />}
           </button>

           <button 
             onClick={() => setView(AppView.PROFILE)}
             className={cn("p-3 rounded-xl transition-all duration-300 relative", view === AppView.PROFILE ? "text-secondary scale-110" : "text-gray-400 hover:text-white")}
            >
             <User size={28} fill={view === AppView.PROFILE ? "currentColor" : "none"} />
             {view === AppView.PROFILE && <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-1/2 w-1 h-1 bg-secondary rounded-full -translate-x-1/2" />}
           </button>
        </div>

        {/* Overlays */}
        <AnimatePresence>
            {showFilters && (
                <FilterModal 
                    currentFilters={filters} 
                    onApply={applyFilters} 
                    onClose={() => setShowFilters(false)} 
                />
            )}
        </AnimatePresence>

        {currentMatch && (
          <MatchOverlay 
            matchedProfile={currentMatch} 
            onClose={() => setCurrentMatch(null)} 
            onChat={() => {
                const matches = getMatches();
                const m = matches.find(x => x.userId === currentMatch.id);
                if(m) {
                    setCurrentMatch(null);
                    openChat(m);
                } else {
                    setCurrentMatch(null);
                }
            }}
          />
        )}
      </div>
    </div>
  );
}
