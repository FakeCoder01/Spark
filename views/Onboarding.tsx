
import React, { useState } from 'react';
import { UserProfile, VibePrompt, Language } from '../types';
import { translations } from '../translations';
import { INTERESTS_LIST, ZODIAC_SIGNS, LOVE_LANGUAGES, PROFILE_PROMPTS, RELATIONSHIP_GOALS } from '../constants';
import { generateBio } from '../services/geminiService';
import { ChevronRight, Sparkles, Wand2, Wine, Cigarette, Ruler, Heart, Star, User as UserIcon, BookHeart, Music, ShieldCheck, ImagePlus, X, PenTool, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface OnboardingProps {
  onComplete: (profile: Partial<UserProfile>) => void;
  lang: Language;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, lang }) => {
  const [step, setStep] = useState(1);
  const totalSteps = 9;
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    name: '',
    age: 18,
    interests: [],
    images: [],
    vibePrompts: [],
    bio: '',
    height: '',
    relationshipGoal: 'Long-term',
    drinking: 'Socially',
    smoking: 'No',
    zodiac: 'Aries',
    loveLanguage: 'Quality Time',
    personalityType: 'Ambivert',
    communicationStyle: 'Texting',
    spotifyAnthem: { track: "Flowers", artist: "Miley Cyrus", image: "https://picsum.photos/50/50?random=99" },
    isPremium: false
  });
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState(PROFILE_PROMPTS[0]);
  const [promptAnswer, setPromptAnswer] = useState('');

  const t = translations[lang];

  const updateField = (key: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
    else onComplete(formData);
  };

  const toggleInterest = (interest: string) => {
    const current = formData.interests || [];
    if (current.includes(interest)) {
      updateField('interests', current.filter(i => i !== interest));
    } else {
      if (current.length < 5) updateField('interests', [...current, interest]);
    }
  };

  const handleAiBio = async () => {
    setIsGeneratingBio(true);
    const vibe = `${formData.zodiac} ${formData.personalityType} looking for ${formData.relationshipGoal}`;
    const generated = await generateBio(formData.name || 'User', formData.interests || [], vibe);
    updateField('bio', generated);
    setIsGeneratingBio(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if(files && files[0]) {
          const url = URL.createObjectURL(files[0]);
          const currentImages = formData.images || [];
          if(currentImages.length < 8) {
              updateField('images', [...currentImages, url]);
          }
      }
  };

  const removeImage = (index: number) => {
      const currentImages = formData.images || [];
      const newImages = [...currentImages];
      newImages.splice(index, 1);
      updateField('images', newImages);
  };

  const addPrompt = () => {
      if (!promptAnswer.trim()) return;
      const newPrompt: VibePrompt = {
          id: `p_${Date.now()}`,
          question: selectedPrompt,
          answer: promptAnswer
      };
      const current = formData.vibePrompts || [];
      if (current.length < 3) {
          updateField('vibePrompts', [...current, newPrompt]);
          setPromptAnswer('');
      }
  };

  const removePrompt = (id: string) => {
      const current = formData.vibePrompts || [];
      updateField('vibePrompts', current.filter(p => p.id !== id));
  };

  // Animation variants
  const slideVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { x: -50, opacity: 0, transition: { duration: 0.2 } }
  };

  return (
    <div className="flex flex-col h-full bg-background text-white p-8 overflow-y-auto relative">
      {/* Progress */}
      <div className="flex justify-between items-center mb-6">
         <button onClick={() => step > 1 && setStep(step - 1)} className={`text-gray-400 ${step === 1 ? 'opacity-0 pointer-events-none' : ''}`}>Back</button>
         <div className="flex gap-1">
             {Array.from({length: totalSteps}).map((_, i) => (
                 <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i + 1 <= step ? 'w-4 bg-primary' : 'w-2 bg-gray-700'}`} />
             ))}
         </div>
         <span className="text-gray-400 text-sm font-mono">{step}/{totalSteps}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
            key={step}
            variants={slideVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex-1"
        >
        {step === 1 && (
          <div>
            <h1 className="text-4xl font-extrabold gradient-text mb-2">{t.basics}</h1>
            <p className="text-gray-400 mb-8">{t.whoAreYou}</p>
            
            <div className="space-y-6">
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">{t.name}</label>
                    <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="w-full text-2xl bg-transparent border-b border-gray-700 py-3 focus:border-primary focus:outline-none transition-colors text-white placeholder-gray-700"
                    placeholder="e.g. Sarah"
                    />
                </div>
                
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">{t.age}</label>
                    <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => updateField('age', parseInt(e.target.value))}
                    className="w-full text-2xl bg-transparent border-b border-gray-700 py-3 focus:border-primary focus:outline-none transition-colors text-white placeholder-gray-700"
                    placeholder="24"
                    />
                </div>

                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">{t.gender}</label>
                    <select className="w-full bg-surface p-4 rounded-2xl text-white outline-none border border-white/5 appearance-none">
                        <option>{t.woman}</option>
                        <option>{t.man}</option>
                        <option>{t.nonBinary}</option>
                    </select>
                </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className="text-4xl font-extrabold gradient-text mb-2">{t.lifestyle}</h1>
            <p className="text-gray-400 mb-8">{t.habits}</p>

            <div className="space-y-6">
                 <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                         <Ruler size={14} className="text-primary"/> {t.height}
                    </label>
                    <input
                        type="text"
                        placeholder="e.g. 5'7"
                        value={formData.height}
                        onChange={(e) => updateField('height', e.target.value)}
                        className="w-full bg-surface p-4 rounded-2xl text-white outline-none border border-white/5 focus:border-primary/50 transition-colors"
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                             <Wine size={14} className="text-secondary"/> {t.drinking}
                        </label>
                        <select 
                            className="w-full bg-surface p-4 rounded-2xl text-sm text-white outline-none border border-white/5"
                            value={formData.drinking}
                            onChange={(e) => updateField('drinking', e.target.value)}
                        >
                            <option value="Socially">Socially</option>
                            <option value="Regularly">Regularly</option>
                            <option value="Never">Never</option>
                        </select>
                     </div>
                     <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                             <Cigarette size={14} className="text-accent"/> {t.smoking}
                        </label>
                        <select 
                             className="w-full bg-surface p-4 rounded-2xl text-sm text-white outline-none border border-white/5"
                             value={formData.smoking}
                             onChange={(e) => updateField('smoking', e.target.value)}
                        >
                            <option value="No">No</option>
                            <option value="Sometimes">Sometimes</option>
                            <option value="Yes">Yes</option>
                        </select>
                     </div>
                 </div>
            </div>
          </div>
        )}

        {step === 3 && (
            <div>
                 <h1 className="text-4xl font-extrabold gradient-text mb-2">Written in the Stars</h1>
                 <p className="text-gray-400 mb-8">What's your cosmic vibe?</p>
                 
                 <div className="space-y-6">
                    <div>
                         <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                             <Star size={14} className="text-gold"/> Zodiac Sign
                         </label>
                         <div className="grid grid-cols-3 gap-2">
                             {ZODIAC_SIGNS.map(sign => (
                                 <button
                                     key={sign}
                                     onClick={() => updateField('zodiac', sign)}
                                     className={`p-2 rounded-xl text-xs font-medium border transition-all ${
                                         formData.zodiac === sign
                                         ? 'bg-primary/20 border-primary text-primary' 
                                         : 'bg-surface border-transparent text-gray-400 hover:bg-white/5'
                                     }`}
                                 >
                                     {sign}
                                 </button>
                             ))}
                         </div>
                    </div>
                 </div>
            </div>
        )}

        {step === 4 && (
            <div>
                <h1 className="text-4xl font-extrabold gradient-text mb-2">{t.relationshipGoal}</h1>
                <p className="text-gray-400 mb-8">Be honest. No judgment here.</p>

                <div className="space-y-6">
                     <div>
                        <div className="grid grid-cols-1 gap-3 max-h-[50vh] overflow-y-auto no-scrollbar pb-10">
                            {RELATIONSHIP_GOALS.map(goal => {
                                const isSelected = formData.relationshipGoal === goal.key;
                                return (
                                <button
                                    key={goal.key}
                                    onClick={() => updateField('relationshipGoal', goal.key)}
                                    className={`p-4 rounded-2xl text-left text-sm font-medium transition-all border flex items-center justify-between ${
                                        isSelected
                                        ? 'bg-primary/10 border-primary text-primary' 
                                        : 'bg-surface border-white/5 text-gray-400 hover:bg-surface/80'
                                    }`}
                                >
                                    <span>{goal.key}</span>
                                    {goal.isAdult && <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-[10px] font-bold">18+</span>}
                                </button>
                                )
                            })}
                        </div>
                     </div>
                </div>
            </div>
        )}

        {step === 5 && (
          <div>
            <h1 className="text-4xl font-extrabold gradient-text mb-2">{t.passions}</h1>
            <p className="text-gray-400 mb-6">{t.selectPassions}</p>
            
            <div className="flex flex-wrap gap-3 max-h-[50vh] overflow-y-auto no-scrollbar">
              {INTERESTS_LIST.map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all ${
                    formData.interests?.includes(interest)
                      ? 'bg-white text-black border-white shadow-lg transform scale-105'
                      : 'bg-surface border-white/10 text-gray-400 hover:bg-surface/80'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 6 && (
          <div>
             <h1 className="text-4xl font-extrabold gradient-text mb-2">{t.photos}</h1>
             <p className="text-gray-400 mb-6">{t.addPhotos}</p>

             <div className="grid grid-cols-3 gap-3">
                 {/* Existing Images */}
                 {formData.images?.map((img, idx) => (
                     <div key={idx} className="relative aspect-[3/4] rounded-xl overflow-hidden group">
                         <img src={img} className="w-full h-full object-cover" />
                         <button 
                             onClick={() => removeImage(idx)}
                             className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                         >
                             <X size={14} />
                         </button>
                         {idx === 0 && (
                             <div className="absolute bottom-0 w-full bg-black/50 text-center text-[10px] font-bold py-1">MAIN</div>
                         )}
                     </div>
                 ))}

                 {/* Add Button */}
                 {(formData.images?.length || 0) < 8 && (
                    <label className="aspect-[3/4] rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 hover:bg-white/5 transition-all">
                        <ImagePlus className="text-gray-500 mb-2" />
                        <span className="text-xs text-gray-500 font-bold">ADD PHOTO</span>
                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </label>
                 )}
             </div>
          </div>
        )}

        {step === 7 && (
            <div>
                 <h1 className="text-4xl font-extrabold gradient-text mb-2">Tell Your Story</h1>
                 <p className="text-gray-400 mb-6">Pick a prompt and complete the sentence.</p>

                 {/* Active Prompts */}
                 <div className="space-y-4 mb-8">
                     {formData.vibePrompts?.map(p => (
                         <div key={p.id} className="relative bg-surface p-4 rounded-xl border-l-4 border-primary">
                             <p className="text-xs text-primary font-bold uppercase mb-1">{p.question}</p>
                             <p className="text-lg font-medium text-white font-serif italic">"{p.answer}"</p>
                             <button 
                                onClick={() => removePrompt(p.id)}
                                className="absolute top-2 right-2 text-gray-500 hover:text-white"
                             >
                                 <X size={16} />
                             </button>
                         </div>
                     ))}
                 </div>

                 {/* Prompt Selector */}
                 {(formData.vibePrompts?.length || 0) < 3 && (
                     <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                         <div className="flex items-center gap-2 mb-3">
                             <PenTool size={16} className="text-secondary" />
                             <span className="font-bold text-sm">Add a Prompt</span>
                         </div>
                         
                         <select 
                             className="w-full bg-black/30 p-3 rounded-xl text-sm mb-3 outline-none border border-white/5"
                             value={selectedPrompt}
                             onChange={(e) => setSelectedPrompt(e.target.value)}
                         >
                             {PROFILE_PROMPTS.map(p => (
                                 <option key={p} value={p}>{p}</option>
                             ))}
                         </select>

                         <textarea 
                             className="w-full bg-black/30 p-3 rounded-xl text-sm mb-3 outline-none border border-white/5 h-20"
                             placeholder="Your answer..."
                             value={promptAnswer}
                             onChange={(e) => setPromptAnswer(e.target.value)}
                         />

                         <button 
                            onClick={addPrompt}
                            disabled={!promptAnswer.trim()}
                            className="w-full py-2 bg-secondary/20 text-secondary font-bold rounded-xl border border-secondary/20 hover:bg-secondary/30 disabled:opacity-50"
                         >
                             Add to Profile
                         </button>
                     </div>
                 )}
            </div>
        )}

        {step === 8 && (
          <div>
            <h1 className="text-4xl font-extrabold gradient-text mb-2">{t.bio}</h1>
            <p className="text-gray-400 mb-6">Your bio is your elevator pitch. Make it count.</p>
            
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <textarea
                value={formData.bio}
                onChange={(e) => updateField('bio', e.target.value)}
                placeholder={t.bioPlaceholder}
                className="relative w-full h-40 p-5 rounded-2xl bg-surface text-white placeholder-gray-500 focus:outline-none resize-none"
              />
              <button
                onClick={handleAiBio}
                disabled={isGeneratingBio}
                className="absolute bottom-4 right-4 text-xs flex items-center gap-1 bg-white/10 backdrop-blur-md text-white px-3 py-1.5 rounded-full border border-white/10 hover:bg-white/20 transition-all disabled:opacity-50"
              >
                {isGeneratingBio ? <Sparkles className="animate-spin text-yellow-400" size={12}/> : <Wand2 size={12} className="text-primary"/>}
                {isGeneratingBio ? 'Thinking...' : 'AI Assist'}
              </button>
            </div>
          </div>
        )}

        {step === 9 && (
            <div>
                 <h1 className="text-4xl font-extrabold gradient-text mb-2">Final Touches</h1>
                 <p className="text-gray-400 mb-6">Safety pledge & Premium check.</p>

                 {/* Premium Upgrade Option */}
                 <div className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 cursor-pointer hover:scale-[1.02] transition-transform" onClick={() => updateField('isPremium', !formData.isPremium)}>
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <Flame className="text-yellow-500" fill="currentColor"/>
                            <h3 className="font-bold text-white">Enable Premium</h3>
                        </div>
                        <div className={`w-6 h-6 rounded-md border flex items-center justify-center ${formData.isPremium ? 'bg-yellow-500 border-yellow-500' : 'border-white/20'}`}>
                            {formData.isPremium && <Sparkles size={14} className="text-black" />}
                        </div>
                    </div>
                    <p className="text-xs text-gray-300">Unlocks "Casual Sex", "Hookups" and "Kink" preferences and unlimited swipes.</p>
                 </div>

                 {/* Pledge */}
                 <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-5">
                     <div className="flex items-center gap-3 mb-3">
                         <ShieldCheck className="text-primary" size={24} />
                         <h3 className="font-bold text-white">The Spark Pledge</h3>
                     </div>
                     <p className="text-sm text-gray-300 mb-4 leading-relaxed">
                         I agree to be kind, respectful, and genuine. I understand that harassment, hate speech, and fake profiles are not tolerated.
                     </p>
                     <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary flex items-center justify-center">
                            <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>
                        </div>
                        <span className="text-sm font-medium">I agree</span>
                     </div>
                 </div>
            </div>
        )}
        </motion.div>
      </AnimatePresence>

      <button
        onClick={handleNext}
        disabled={
          (step === 1 && (!formData.name || !formData.age)) ||
          (step === 5 && (formData.interests?.length || 0) === 0) ||
          (step === 6 && (formData.images?.length || 0) === 0)
        }
        className="w-full bg-gradient-to-r from-primary to-accent text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:grayscale mt-6 z-20"
      >
        {step === totalSteps ? t.enterApp : t.continue}
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default Onboarding;
