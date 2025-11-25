
import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo, AnimatePresence } from 'framer-motion';
import { UserProfile } from '../types';
import { MapPin, Briefcase, Ruler, Wine, Cigarette, Star, Heart, Info, X, Zap, Play, Music } from 'lucide-react';

interface SwipeCardProps {
  profile: UserProfile;
  onSwipe: (direction: 'left' | 'right' | 'up') => void;
  style?: React.CSSProperties;
}

const SwipeCard: React.FC<SwipeCardProps> = ({ profile, onSwipe, style }) => {
  const [showDetails, setShowDetails] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0); // Add Y tracking
  
  const rotate = useTransform(x, [-200, 200], [-8, 8]); 
  
  // Opacity fade based on X or Y
  const opacity = useTransform(
      [x, y], 
      ([latestX, latestY]: number[]) => {
          if (Math.abs(latestX) > 150) return 0;
          if (latestY < -150) return 0;
          return 1;
      }
  );

  // Visual cues for like/nope/super
  const likeOpacity = useTransform(x, [50, 150], [0, 1]);
  const nopeOpacity = useTransform(x, [-50, -150], [0, 1]);
  const superOpacity = useTransform(y, [-50, -150], [0, 1]); // Swipe UP

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 100;
    if (info.offset.x > swipeThreshold) {
      onSwipe('right');
    } else if (info.offset.x < -swipeThreshold) {
      onSwipe('left');
    } else if (info.offset.y < -swipeThreshold) {
      onSwipe('up');
    }
  };

  const images = profile.images || [];
  const prompts = profile.vibePrompts || [];

  return (
    <>
      <motion.div
        style={{ x, y, rotate, opacity, ...style }}
        drag={showDetails ? false : true} // Allow all directions but we mainly care about x/y
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.7}
        onDragEnd={handleDragEnd}
        className="absolute top-0 w-full h-full rounded-[36px] overflow-hidden bg-surface shadow-2xl cursor-grab active:cursor-grabbing border border-white/5"
      >
        {/* Dynamic Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: `url(${images[0]})` }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black pointer-events-none" />

        {/* Top Floating Badges */}
        <div className="absolute top-6 left-6 flex flex-col gap-2 items-start pointer-events-none z-10">
           {profile.relationshipGoal && (
               <div className="px-3 py-1.5 glass rounded-full flex items-center gap-1.5 text-xs font-bold text-white backdrop-blur-md shadow-lg">
                  <Heart size={12} className="text-accent fill-accent" />
                  {profile.relationshipGoal}
               </div>
           )}
           {profile.zodiac && (
               <div className="px-3 py-1.5 glass rounded-full flex items-center gap-1.5 text-xs font-bold text-white backdrop-blur-md shadow-lg">
                  <Star size={12} className="text-gold fill-gold" />
                  {profile.zodiac}
               </div>
           )}
           {profile.voiceIntro && (
               <div className="px-3 py-1.5 glass rounded-full flex items-center gap-1.5 text-xs font-bold text-white backdrop-blur-md shadow-lg border border-primary/30">
                  <Play size={12} className="text-white fill-white" />
                  Voice Intro
               </div>
           )}
        </div>

        {/* Stamps */}
        <motion.div style={{ opacity: likeOpacity }} className="absolute top-20 left-10 border-4 border-green-400 text-green-400 rounded-2xl px-6 py-2 text-5xl font-black uppercase -rotate-12 z-20 shadow-[0_0_30px_rgba(74,222,128,0.4)] backdrop-blur-sm pointer-events-none">
          YES
        </motion.div>
        <motion.div style={{ opacity: nopeOpacity }} className="absolute top-20 right-10 border-4 border-accent text-accent rounded-2xl px-6 py-2 text-5xl font-black uppercase rotate-12 z-20 shadow-[0_0_30px_rgba(244,63,94,0.4)] backdrop-blur-sm pointer-events-none">
          NOPE
        </motion.div>
        <motion.div style={{ opacity: superOpacity }} className="absolute bottom-40 self-center left-0 right-0 mx-auto w-max border-4 border-blue-500 text-blue-500 rounded-2xl px-6 py-2 text-4xl font-black uppercase -rotate-6 z-20 shadow-[0_0_30px_rgba(59,130,246,0.5)] backdrop-blur-sm pointer-events-none bg-black/20">
          SUPER LIKE
        </motion.div>

        {/* Card Content - Summary */}
        <div className="absolute bottom-0 w-full p-6 text-white z-10 flex flex-col justify-end h-full pointer-events-none">
          <div className="bg-gradient-to-t from-black via-black/90 to-transparent pt-24 -mx-6 px-6 pb-6">
              <div className="flex items-end justify-between mb-2">
                  <div className="flex items-baseline gap-2 pointer-events-auto">
                      <h2 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-md">
                        {profile.name}
                      </h2>
                      <span className="text-2xl font-medium text-gray-300">{profile.age}</span>
                  </div>
                  <button 
                    onClick={() => setShowDetails(true)}
                    className="pointer-events-auto p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors border border-white/10"
                  >
                    <Info size={24} className="text-white" />
                  </button>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-300 mb-3">
                {profile.jobTitle && (
                  <div className="flex items-center gap-1">
                    <Briefcase size={14} />
                    <span>{profile.jobTitle}</span>
                  </div>
                )}
                {profile.location && (
                   <>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{profile.distanceMiles}mi</span>
                    </div>
                   </>
                )}
              </div>

              <p className="text-gray-200 line-clamp-2 text-sm leading-relaxed opacity-90 mb-2">
                {profile.bio}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-3">
                {profile.interests.slice(0, 3).map(interest => (
                  <span key={interest} className="px-2 py-1 rounded-md bg-white/10 text-xs font-medium text-gray-300 border border-white/5">
                    {interest}
                  </span>
                ))}
              </div>
          </div>
        </div>
      </motion.div>

      {/* Expanded Details Modal (Story Mode) */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute inset-0 z-50 bg-background overflow-hidden flex flex-col"
          >
             {/* Header Image in Modal */}
             <div className="relative flex-1 overflow-y-auto no-scrollbar pb-32">
                 <div className="h-[65vh] w-full relative">
                    <img src={images[0]} className="w-full h-full object-cover" alt="Profile" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-background" />
                    
                    {/* Close Button */}
                    <button 
                      onClick={() => setShowDetails(false)}
                      className="absolute top-6 right-6 p-2 bg-black/40 rounded-full text-white backdrop-blur-md hover:bg-black/60 transition-colors z-50"
                    >
                      <X size={24} />
                    </button>

                    <div className="absolute bottom-0 w-full p-6 pb-12">
                         <h1 className="text-4xl font-extrabold text-white">{profile.name} <span className="font-light opacity-70">{profile.age}</span></h1>
                         <div className="flex items-center gap-2 text-gray-300 text-sm mt-1">
                            <MapPin size={14} /> {profile.location} ({profile.distanceMiles}mi)
                         </div>
                    </div>
                 </div>

                 <div className="px-6 space-y-8 -mt-6 relative z-10">
                    
                    {/* Voice Intro Player (Mock) */}
                    {profile.voiceIntro && (
                      <div className="bg-surface p-4 rounded-xl border border-white/10 flex items-center gap-4 shadow-lg">
                          <button className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/20 hover:scale-105 transition-transform">
                              <Play size={20} fill="currentColor" />
                          </button>
                          <div className="flex-1">
                              <div className="h-6 flex items-center gap-1 mb-1">
                                   {[...Array(15)].map((_, i) => (
                                       <div key={i} className={`w-1 rounded-full bg-primary/50`} style={{ height: `${Math.random() * 20 + 5}px` }} />
                                   ))}
                              </div>
                              <span className="text-xs text-gray-400 font-medium">0:14 • Voice Intro</span>
                          </div>
                      </div>
                    )}

                    {/* Bio */}
                    <p className="text-lg text-gray-200 leading-relaxed font-light">
                       {profile.bio}
                    </p>

                    {/* Prompt 1 */}
                    {prompts[0] && (
                      <div className="py-4 border-y border-white/10">
                          <p className="text-xs text-primary font-bold uppercase tracking-widest mb-2">{prompts[0].question}</p>
                          <p className="text-2xl font-serif italic text-white leading-tight">"{prompts[0].answer}"</p>
                      </div>
                    )}

                    {/* Spotify Anthem */}
                    {profile.spotifyAnthem && (
                      <div className="p-3 rounded-2xl bg-[#1DB954]/10 border border-[#1DB954]/20 flex items-center gap-4">
                          <img src={profile.spotifyAnthem.image} className="w-12 h-12 rounded-md" />
                          <div className="flex-1 min-w-0">
                             <p className="text-xs font-bold text-[#1DB954] uppercase mb-0.5">My Anthem</p>
                             <p className="text-white font-bold truncate">{profile.spotifyAnthem.track}</p>
                             <p className="text-gray-400 text-xs truncate">{profile.spotifyAnthem.artist}</p>
                          </div>
                      </div>
                    )}

                    {/* Image 2 */}
                    {images[1] && (
                        <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
                            <img src={images[1]} className="w-full h-full object-cover" />
                        </div>
                    )}

                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-2">
                       {profile.height && (
                         <div className="bg-surface p-3 rounded-xl border border-white/5 flex items-center gap-3">
                            <Ruler className="text-primary" size={20} />
                            <div>
                               <p className="text-[10px] text-gray-500 uppercase font-bold">Height</p>
                               <p className="text-sm font-medium text-white">{profile.height}</p>
                            </div>
                         </div>
                       )}
                       {profile.zodiac && (
                         <div className="bg-surface p-3 rounded-xl border border-white/5 flex items-center gap-3">
                            <Star className="text-gold" size={20} />
                            <div>
                               <p className="text-[10px] text-gray-500 uppercase font-bold">Sign</p>
                               <p className="text-sm font-medium text-white">{profile.zodiac}</p>
                            </div>
                         </div>
                       )}
                       {profile.drinking && (
                         <div className="bg-surface p-3 rounded-xl border border-white/5 flex items-center gap-3">
                            <Wine className="text-rose-400" size={20} />
                            <div>
                               <p className="text-[10px] text-gray-500 uppercase font-bold">Drinking</p>
                               <p className="text-sm font-medium text-white">{profile.drinking}</p>
                            </div>
                         </div>
                       )}
                       {profile.smoking && (
                         <div className="bg-surface p-3 rounded-xl border border-white/5 flex items-center gap-3">
                            <Cigarette className="text-gray-400" size={20} />
                            <div>
                               <p className="text-[10px] text-gray-500 uppercase font-bold">Smoking</p>
                               <p className="text-sm font-medium text-white">{profile.smoking}</p>
                            </div>
                         </div>
                       )}
                    </div>

                    {/* Prompt 2 */}
                    {prompts[1] && (
                      <div className="bg-surface p-6 rounded-3xl border border-white/5">
                          <p className="text-xs text-secondary font-bold uppercase tracking-widest mb-2">{prompts[1].question}</p>
                          <p className="text-xl font-serif italic text-white">"{prompts[1].answer}"</p>
                      </div>
                    )}

                    {/* Image Grid 3 & 4 */}
                    <div className="grid grid-cols-2 gap-2">
                      {images[2] && (
                          <div className={`rounded-2xl overflow-hidden shadow-lg ${!images[3] ? 'col-span-2 aspect-square' : 'aspect-[3/4]'}`}>
                              <img src={images[2]} className="w-full h-full object-cover" />
                          </div>
                      )}
                      {images[3] && (
                          <div className="rounded-2xl overflow-hidden aspect-[3/4] mt-8 shadow-lg">
                              <img src={images[3]} className="w-full h-full object-cover" />
                          </div>
                      )}
                    </div>
                    
                    {/* Remaining Images */}
                    {images.slice(4).map((img, i) => (
                        <div key={i} className="rounded-3xl overflow-hidden shadow-2xl">
                            <img src={img} className="w-full h-auto object-cover" />
                        </div>
                    ))}
                 </div>
             </div>

             {/* Sticky Action Footer */}
             <div className="absolute bottom-0 w-full px-6 pb-6 pt-12 bg-gradient-to-t from-black via-black/90 to-transparent flex justify-center gap-6 z-50 pointer-events-auto">
                 <button 
                   onClick={() => { setShowDetails(false); onSwipe('left'); }}
                   className="w-16 h-16 rounded-full flex items-center justify-center bg-surface border border-accent text-accent shadow-xl hover:bg-accent hover:text-white transition-all backdrop-blur-md"
                 >
                   <X size={32} />
                 </button>
                 <button 
                   onClick={() => { setShowDetails(false); onSwipe('up'); }}
                   className="w-12 h-12 rounded-full flex items-center justify-center bg-surface border border-blue-500 text-blue-500 shadow-xl hover:bg-blue-500 hover:text-white transition-all backdrop-blur-md"
                 >
                   <Zap size={24} fill="currentColor" />
                 </button>
                 <button 
                   onClick={() => { setShowDetails(false); onSwipe('right'); }}
                   className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-primary to-secondary text-white shadow-xl shadow-primary/30 hover:scale-105 transition-transform"
                 >
                   <Heart size={32} fill="currentColor" />
                 </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SwipeCard;
