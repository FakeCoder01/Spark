
import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, VibePrompt, Language } from '../types';
import { translations } from '../translations';
import { PROFILE_PROMPTS } from '../constants';
import { getUserProfile, saveUserProfile } from '../services/mockBackend';
import { MapPin, Briefcase, Ruler, Wine, Cigarette, SlidersHorizontal, Save, X, Music, ImagePlus, Trash2, Star, BookHeart, Play, Settings, Ghost, Bell, Mic, Square, Flame, Globe, Crown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProfileViewProps {
  onLogout: () => void;
  lang: Language;
  setLang: (l: Language) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onLogout, lang, setLang }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<Partial<UserProfile>>({});
  
  // Editor State for Prompts
  const [selectedPrompt, setSelectedPrompt] = useState(PROFILE_PROMPTS[0]);
  const [promptAnswer, setPromptAnswer] = useState('');
  
  // Voice Recorder State
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const recordingInterval = useRef<number | null>(null);

  // Settings Mock
  const [ghostMode, setGhostMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const t = translations[lang];

  useEffect(() => {
    const p = getUserProfile();
    setProfile(p);
  }, []);

  const handleSave = () => {
    saveUserProfile(profile);
    setIsEditing(false);
    // Refresh local state to ensure consistency
    setProfile(getUserProfile());
  };

  const updateField = (key: keyof UserProfile, value: any) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if(files && files[0]) {
          const url = URL.createObjectURL(files[0]);
          const currentImages = profile.images ? [...profile.images] : [];
          if(currentImages.length < 8) {
              const newImages = [...currentImages, url];
              updateField('images', newImages);
          }
      }
  };

  const removeImage = (index: number) => {
      const currentImages = profile.images ? [...profile.images] : [];
      if (currentImages.length > 0) {
          const newImages = [...currentImages];
          newImages.splice(index, 1);
          updateField('images', newImages);
      }
  };

  const addPrompt = () => {
      if (!promptAnswer.trim()) return;
      const newPrompt: VibePrompt = {
          id: `p_${Date.now()}`,
          question: selectedPrompt,
          answer: promptAnswer
      };
      const current = profile.vibePrompts || [];
      if (current.length < 3) {
          updateField('vibePrompts', [...current, newPrompt]);
          setPromptAnswer('');
      }
  };

  const removePrompt = (id: string) => {
      const current = profile.vibePrompts || [];
      updateField('vibePrompts', current.filter(p => p.id !== id));
  };

  // Voice Recording Logic (Simulated)
  const toggleRecording = () => {
    if (isRecording) {
        // Stop
        if (recordingInterval.current) clearInterval(recordingInterval.current);
        setIsRecording(false);
        // Save mock recording
        updateField('voiceIntro', { duration: recordingTime, url: 'mock_audio.mp3' });
        setShowVoiceRecorder(false);
        setRecordingTime(0);
    } else {
        // Start
        setIsRecording(true);
        setRecordingTime(0);
        recordingInterval.current = window.setInterval(() => {
            setRecordingTime(t => {
                if (t >= 30) { // Max 30s
                    toggleRecording();
                    return t;
                }
                return t + 1;
            });
        }, 1000);
    }
  };

  // --- EDITOR VIEW ---
  if (isEditing) {
    return (
      <div className="h-full overflow-y-auto bg-background p-6 pb-24 no-scrollbar">
         <div className="flex items-center justify-between mb-8 sticky top-0 bg-background/95 backdrop-blur-md z-20 py-4 border-b border-white/5">
            <button onClick={() => setIsEditing(false)} className="p-2 bg-white/5 rounded-full hover:bg-white/10"><X size={20}/></button>
            <h2 className="text-xl font-bold">{t.editProfile}</h2>
            <button onClick={handleSave} className="p-2 bg-primary rounded-full text-white shadow-lg shadow-primary/20"><Save size={20}/></button>
         </div>

         <div className="space-y-8">
             {/* Photo Grid Editor */}
             <div>
                 <label className="text-xs font-bold text-gray-500 uppercase mb-3 flex justify-between">
                    <span>Photos</span>
                    <span>{profile.images?.length || 0}/8</span>
                 </label>
                 <div className="grid grid-cols-3 gap-3">
                     {profile.images?.map((img, idx) => (
                         <div key={idx} className="relative aspect-[3/4] rounded-xl overflow-hidden group border border-white/10 bg-surface">
                             <img src={img} className="w-full h-full object-cover" />
                             <button 
                                 onClick={() => removeImage(idx)}
                                 className="absolute top-1 right-1 p-1.5 bg-red-500 rounded-full text-white shadow-lg"
                             >
                                 <Trash2 size={12} />
                             </button>
                             {idx === 0 && <div className="absolute bottom-0 w-full bg-black/60 text-center text-[10px] font-bold py-1 backdrop-blur-sm">COVER</div>}
                         </div>
                     ))}
                     {(profile.images?.length || 0) < 8 && (
                        <label className="aspect-[3/4] rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 hover:bg-white/5 transition-all bg-surface/50">
                            <ImagePlus className="text-gray-500 mb-2" />
                            <span className="text-xs text-gray-500 font-bold">ADD</span>
                            <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                        </label>
                     )}
                 </div>
             </div>

             {/* Voice Intro Editor */}
             <div>
                 <label className="text-xs font-bold text-gray-500 uppercase mb-3 block">Voice Intro</label>
                 {profile.voiceIntro ? (
                     <div className="bg-surface p-4 rounded-xl border border-white/10 flex items-center justify-between">
                         <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                 <Play size={16} fill="currentColor"/>
                             </div>
                             <div>
                                 <p className="font-bold text-sm text-white">My Intro</p>
                                 <p className="text-xs text-gray-400">{profile.voiceIntro.duration}s</p>
                             </div>
                         </div>
                         <button onClick={() => updateField('voiceIntro', undefined)} className="text-red-400 text-xs font-bold hover:underline">DELETE</button>
                     </div>
                 ) : (
                     <button 
                        onClick={() => setShowVoiceRecorder(true)}
                        className="w-full py-4 rounded-xl border-2 border-dashed border-white/20 flex items-center justify-center gap-2 text-gray-400 hover:border-primary/50 hover:text-white transition-all"
                     >
                         <Mic size={20} />
                         <span className="font-bold text-sm">Record Voice Intro</span>
                     </button>
                 )}
             </div>

             {/* Story Prompts Editor */}
             <div>
                 <label className="text-xs font-bold text-gray-500 uppercase mb-3 block">Story Prompts</label>
                 <div className="space-y-3 mb-4">
                     {profile.vibePrompts?.map(p => (
                         <div key={p.id} className="bg-surface p-4 rounded-xl border-l-4 border-secondary relative">
                             <p className="text-xs text-secondary font-bold uppercase mb-1">{p.question}</p>
                             <p className="text-sm font-medium text-white">"{p.answer}"</p>
                             <button onClick={() => removePrompt(p.id)} className="absolute top-2 right-2 text-gray-500 hover:text-red-400">
                                 <X size={16} />
                             </button>
                         </div>
                     ))}
                 </div>
                 
                 {(profile.vibePrompts?.length || 0) < 3 && (
                     <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                         <div className="flex gap-2 mb-2">
                             <select 
                                 className="flex-1 bg-black/30 p-2 rounded-lg text-xs outline-none border border-white/5 text-gray-200"
                                 value={selectedPrompt}
                                 onChange={(e) => setSelectedPrompt(e.target.value)}
                             >
                                 {PROFILE_PROMPTS.map(p => <option key={p} value={p}>{p}</option>)}
                             </select>
                         </div>
                         <textarea 
                             className="w-full bg-black/30 p-2 rounded-lg text-sm mb-2 outline-none border border-white/5 h-16 text-white"
                             placeholder="Write your answer..."
                             value={promptAnswer}
                             onChange={(e) => setPromptAnswer(e.target.value)}
                         />
                         <button 
                            onClick={addPrompt}
                            disabled={!promptAnswer.trim()}
                            className="w-full py-2 bg-secondary/20 text-secondary font-bold text-xs rounded-lg border border-secondary/20 hover:bg-secondary/30 disabled:opacity-50"
                         >
                             Add Prompt
                         </button>
                     </div>
                 )}
             </div>

             {/* Bio */}
             <div>
                 <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Bio</label>
                 <textarea 
                    value={profile.bio || ''}
                    onChange={e => updateField('bio', e.target.value)}
                    className="w-full bg-surface p-4 rounded-xl text-white outline-none border border-white/10 h-32"
                 />
             </div>
         </div>

         {/* Voice Recorder Modal */}
         <AnimatePresence>
            {showVoiceRecorder && (
                <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6"
                >
                    <div className="w-full max-w-sm text-center">
                        <h3 className="text-2xl font-bold text-white mb-2">Record Intro</h3>
                        <p className="text-gray-400 mb-8">Say hello! 30 seconds max.</p>
                        
                        <div className="h-24 flex items-center justify-center gap-1 mb-10">
                            {[...Array(20)].map((_, i) => (
                                <motion.div 
                                    key={i} 
                                    animate={isRecording ? { height: [10, 40, 10] } : { height: 5 }}
                                    transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                                    className={`w-2 bg-gradient-to-t from-primary to-secondary rounded-full ${isRecording ? 'opacity-100' : 'opacity-30'}`}
                                />
                            ))}
                        </div>

                        <div className="text-4xl font-mono font-bold text-white mb-10">00:{recordingTime < 10 ? `0${recordingTime}` : recordingTime}</div>

                        <button 
                            onClick={toggleRecording}
                            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${isRecording ? 'bg-red-500 scale-110 shadow-[0_0_30px_rgba(239,68,68,0.5)]' : 'bg-primary hover:bg-primary/80'}`}
                        >
                            {isRecording ? <Square fill="white" className="text-white" /> : <Mic fill="white" className="text-white" />}
                        </button>

                        <button onClick={() => setShowVoiceRecorder(false)} className="mt-8 text-gray-500 hover:text-white">Cancel</button>
                    </div>
                </motion.div>
            )}
         </AnimatePresence>
      </div>
    );
  }

  // --- STORY MODE DISPLAY ---
  const images = profile.images || [];
  const prompts = profile.vibePrompts || [];

  return (
      <div className="h-full overflow-y-auto bg-background text-white pb-24 relative no-scrollbar">
          {/* Edit FAB */}
          <button 
            onClick={() => setIsEditing(true)}
            className="fixed top-24 right-6 z-30 p-3 bg-black/50 backdrop-blur-md rounded-full border border-white/20 text-white shadow-lg hover:bg-black/70 transition-all"
          >
              <SlidersHorizontal size={20} />
          </button>

          {/* HERO SECTION */}
          <div className="relative h-[80vh] w-full">
              <img src={images[0]} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
              
              <div className="absolute bottom-0 w-full p-6">
                  <div className="flex items-center gap-2 mb-2">
                       <h1 className="text-5xl font-extrabold drop-shadow-lg">{profile.name} <span className="text-3xl font-normal opacity-80">{profile.age}</span></h1>
                       {profile.isPremium && <Crown size={24} className="text-yellow-400 fill-yellow-400 drop-shadow-md" />}
                  </div>
                  <div className="flex items-center gap-2 text-gray-200 text-sm font-medium mb-4 drop-shadow-md">
                      {profile.jobTitle && <span className="flex items-center gap-1"><Briefcase size={14}/> {profile.jobTitle}</span>}
                      {profile.location && <span className="flex items-center gap-1"><MapPin size={14}/> {profile.distanceMiles}mi</span>}
                  </div>
              </div>
          </div>

          <div className="px-6 space-y-8 -mt-4 relative z-10">
              
              {/* Voice Intro Player */}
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
                          <span className="text-xs text-gray-400 font-medium">0:{profile.voiceIntro.duration} • Voice Intro</span>
                      </div>
                  </div>
              )}

              {/* BIO */}
              <div>
                  <p className="text-xl leading-relaxed text-gray-200 font-light">
                      {profile.bio}
                  </p>
              </div>

              {/* LIFESTYLE BADGES */}
              <div className="flex flex-wrap gap-2">
                  {profile.height && <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm flex items-center gap-1"><Ruler size={14} className="text-secondary"/> {profile.height}</span>}
                  {profile.zodiac && <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm flex items-center gap-1"><Star size={14} className="text-gold"/> {profile.zodiac}</span>}
                  {profile.relationshipGoal && <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm flex items-center gap-1"><Flame size={14} className="text-accent"/> {profile.relationshipGoal}</span>}
              </div>

              {/* ANTHEM */}
              {profile.spotifyAnthem && (
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-[#1DB954]/20 to-black border border-[#1DB954]/30 flex items-center gap-4 shadow-lg shadow-green-900/10">
                      <div className="w-12 h-12 bg-black rounded-lg overflow-hidden flex-shrink-0 relative">
                         {profile.spotifyAnthem.image && <img src={profile.spotifyAnthem.image} className="w-full h-full object-cover" />}
                         <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                            <Music size={20} className="text-[#1DB954]" />
                         </div>
                      </div>
                      <div className="flex-1 min-w-0">
                         <p className="text-xs font-bold text-[#1DB954] uppercase tracking-wider mb-0.5">My Anthem</p>
                         <p className="text-white font-bold truncate">{profile.spotifyAnthem.track}</p>
                         <p className="text-gray-400 text-xs truncate">{profile.spotifyAnthem.artist}</p>
                      </div>
                  </div>
              )}

              {/* REMAINING IMAGES & PROMPTS GRID */}
              <div className="grid grid-cols-2 gap-2">
                  {images[1] && (
                      <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                          <img src={images[1]} className="w-full h-full object-cover" />
                      </div>
                  )}
                   {prompts[0] && (
                      <div className="bg-surface p-4 rounded-2xl border border-white/5 flex items-center justify-center text-center">
                          <div>
                            <p className="text-[10px] text-secondary font-bold uppercase tracking-widest mb-2">{prompts[0].question}</p>
                            <p className="text-lg font-serif italic text-white">"{prompts[0].answer}"</p>
                          </div>
                      </div>
                  )}
                  {images[2] && (
                      <div className="col-span-2 rounded-2xl overflow-hidden aspect-video mt-2">
                          <img src={images[2]} className="w-full h-full object-cover" />
                      </div>
                  )}
              </div>

              {/* SETTINGS SECTION */}
              <div className="mt-8 pt-8 border-t border-white/10">
                 <div className="flex items-center gap-2 mb-4">
                     <Settings size={20} className="text-gray-400"/>
                     <h3 className="text-lg font-bold text-white">{t.settings}</h3>
                 </div>

                 <div className="space-y-3">
                     {/* Language */}
                     <div className="bg-surface p-4 rounded-xl flex items-center justify-between border border-white/5">
                         <div className="flex items-center gap-3">
                             <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Globe size={18} /></div>
                             <div>
                                 <p className="font-bold text-sm">{t.language}</p>
                                 <p className="text-xs text-gray-400">{lang === 'en' ? 'English' : 'Русский'}</p>
                             </div>
                         </div>
                         <button 
                             onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}
                             className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold"
                         >
                             {lang === 'en' ? 'Switch to RU' : 'Переключить на EN'}
                         </button>
                     </div>

                     {/* Premium Upgrade */}
                     <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 p-4 rounded-xl flex items-center justify-between border border-yellow-500/30">
                         <div className="flex items-center gap-3">
                             <div className="p-2 bg-yellow-500/20 rounded-lg text-yellow-400"><Crown size={18} /></div>
                             <div>
                                 <p className="font-bold text-sm text-yellow-100">{t.premium}</p>
                                 <p className="text-xs text-yellow-500/70">{t.premiumDesc}</p>
                             </div>
                         </div>
                         <button 
                             onClick={() => updateField('isPremium', !profile.isPremium)}
                             className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${profile.isPremium ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500 text-black'}`}
                         >
                             {profile.isPremium ? 'Active' : t.getPremium}
                         </button>
                     </div>

                     <div className="bg-surface p-4 rounded-xl flex items-center justify-between border border-white/5">
                         <div className="flex items-center gap-3">
                             <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400"><Ghost size={18} /></div>
                             <div>
                                 <p className="font-bold text-sm">{t.ghostMode}</p>
                                 <p className="text-xs text-gray-400">Hide your profile</p>
                             </div>
                         </div>
                         <button 
                             onClick={() => setGhostMode(!ghostMode)}
                             className={`w-12 h-6 rounded-full p-1 transition-colors ${ghostMode ? 'bg-primary' : 'bg-gray-700'}`}
                         >
                             <div className={`w-4 h-4 bg-white rounded-full transition-transform ${ghostMode ? 'translate-x-6' : ''}`} />
                         </button>
                     </div>

                     <div className="bg-surface p-4 rounded-xl flex items-center justify-between border border-white/5">
                         <div className="flex items-center gap-3">
                             <div className="p-2 bg-orange-500/20 rounded-lg text-orange-400"><Bell size={18} /></div>
                             <div>
                                 <p className="font-bold text-sm">{t.notifications}</p>
                                 <p className="text-xs text-gray-400">New matches & messages</p>
                             </div>
                         </div>
                         <button 
                             onClick={() => setNotifications(!notifications)}
                             className={`w-12 h-6 rounded-full p-1 transition-colors ${notifications ? 'bg-primary' : 'bg-gray-700'}`}
                         >
                             <div className={`w-4 h-4 bg-white rounded-full transition-transform ${notifications ? 'translate-x-6' : ''}`} />
                         </button>
                     </div>
                 </div>
              </div>

              <div className="pb-8">
                  <button 
                    onClick={onLogout}
                    className="w-full py-4 text-red-400 bg-red-500/5 border border-red-500/10 rounded-2xl font-medium hover:bg-red-500/10 transition-colors"
                  >
                    {t.logOut}
                  </button>
              </div>
          </div>
      </div>
  );
};

export default ProfileView;
