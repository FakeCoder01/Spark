
import React, { useState, useEffect, useRef } from 'react';
import { Message, Match, UserProfile } from '../types';
import { sendMessage, getMessages, simulateReply, getUserProfile } from '../services/mockBackend';
import { generateIcebreaker, generateDateIdeas } from '../services/geminiService';
import { VIBE_CHECK_QUESTIONS } from '../constants';
import { ArrowLeft, Send, Sparkles, MoreVertical, ShieldAlert, UserX, Gamepad2, CheckCircle2, Image as ImageIcon, Video, Plus, CalendarHeart, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatViewProps {
  match: Match;
  onBack: () => void;
}

const ChatView: React.FC<ChatViewProps> = ({ match, onBack }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showOptions, setShowOptions] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Blind Date Feature Logic
  const [isBlind, setIsBlind] = useState(match.isBlindDate || false);
  const messageCount = messages.length;
  const blurAmount = isBlind ? Math.max(0, 20 - (messageCount * 2)) : 0; // Starts at 20px blur, reduces by 2px per message

  useEffect(() => {
    setMessages(getMessages(match.id));
    
    const init = async () => {
       const msgs = getMessages(match.id);
       if (msgs.length === 0) {
         setLoadingAi(true);
         const userProfile = getUserProfile() as UserProfile;
         const suggestion = await generateIcebreaker(
            userProfile.interests || [],
            match.userProfile.interests,
            match.userProfile.name
         );
         setAiSuggestion(suggestion);
         setLoadingAi(false);
       }
    };
    init();
  }, [match.id, match.userProfile]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    const newMsg = sendMessage(match.id, text, 'text');
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setAiSuggestion(null);

    simulateReply(match.id, (replyMsg) => {
       setMessages(prev => [...prev, replyMsg]);
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const type = file.type.startsWith('image/') ? 'image' : 'video';
    const fakeUrl = URL.createObjectURL(file); // Create local blob for demo

    const newMsg = sendMessage(match.id, fakeUrl, type);
    setMessages(prev => [...prev, newMsg]);
    setShowAttachMenu(false);
  };

  const sendQuiz = (questionIndex: number, answer: string) => {
      const q = VIBE_CHECK_QUESTIONS[questionIndex];
      const msg: Message = {
          id: `quiz_${Date.now()}`,
          senderId: 'me',
          text: "I sent a vibe check!",
          timestamp: Date.now(),
          type: 'quiz_invite',
          quizData: {
              question: q.question,
              options: q.options,
              selectedAnswer: answer
          }
      };
      setMessages(prev => [...prev, msg]);
      setShowQuizModal(false);
      
      setTimeout(() => {
          const replyMsg: Message = {
              id: `quiz_reply_${Date.now()}`,
              senderId: 'them',
              text: "Vibe check passed!",
              timestamp: Date.now(),
              type: 'quiz_result',
              quizData: {
                  question: q.question,
                  options: q.options,
                  correctAnswer: answer,
                  selectedAnswer: q.options[Math.floor(Math.random() * q.options.length)] 
              }
          };
           setMessages(prev => [...prev, replyMsg]);
      }, 4000);
  };

  const handleDatePlanner = async () => {
    setShowAttachMenu(false);
    const userProfile = getUserProfile() as UserProfile;
    const location = userProfile.location || "the city";
    const ideas = await generateDateIdeas(location, userProfile.interests, match.userProfile.interests);
    
    // Send as a structured text message for now
    const text = `I asked the AI for date ideas! What do you think?\n\n${ideas}`;
    handleSend(text);
  };

  const renderMessageContent = (msg: Message, isMe: boolean) => {
    if (msg.type === 'image') {
      return (
        <div className="rounded-xl overflow-hidden max-w-[200px] border border-white/10">
          <img src={msg.mediaUrl} alt="Sent attachment" className="w-full h-auto" />
        </div>
      );
    }
    if (msg.type === 'video') {
      return (
        <div className="rounded-xl overflow-hidden max-w-[200px] border border-white/10">
          <video src={msg.mediaUrl} controls className="w-full h-auto" />
        </div>
      );
    }
    if (msg.type === 'quiz_invite' || msg.type === 'quiz_result') {
      const data = msg.quizData!;
      const isResult = msg.type === 'quiz_result';
      const matchSuccess = isResult && data.correctAnswer === data.selectedAnswer;

      return (
          <div className={`w-64 rounded-2xl overflow-hidden border ${isMe ? 'border-primary/50 bg-primary/10' : 'border-white/10 bg-surface'}`}>
              <div className="bg-gradient-to-r from-primary to-secondary p-3 text-white flex items-center gap-2">
                  <Gamepad2 size={16} />
                  <span className="font-bold text-sm">Vibe Check</span>
              </div>
              <div className="p-4">
                  <p className="font-bold text-white mb-3 text-sm">{data.question}</p>
                  <div className="space-y-2">
                      {data.options.map(opt => {
                          let btnClass = "w-full text-left p-2 rounded-lg text-xs border border-white/5 bg-black/20 text-gray-400";
                          if (isResult) {
                              if (opt === data.correctAnswer) btnClass = "w-full text-left p-2 rounded-lg text-xs bg-green-500/20 text-green-400 border border-green-500/50 font-bold";
                              else if (opt === data.selectedAnswer) btnClass = "w-full text-left p-2 rounded-lg text-xs bg-red-500/20 text-red-400 border border-red-500/50";
                          } else if (opt === data.selectedAnswer) {
                              btnClass = "w-full text-left p-2 rounded-lg text-xs bg-primary/20 text-white border border-primary";
                          }
                          return <div key={opt} className={btnClass}>{opt}</div>;
                      })}
                  </div>
                  {isResult && matchSuccess && (
                      <div className="mt-3 text-center text-green-400 font-bold text-xs flex items-center justify-center gap-1">
                          <CheckCircle2 size={14} /> It's a match!
                      </div>
                  )}
              </div>
          </div>
      )
    }

    return (
      <div 
        className={`p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
          isMe 
            ? 'bg-primary text-white rounded-br-none' 
            : 'bg-surface text-gray-200 rounded-bl-none'
        }`}
      >
        {msg.text}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-background relative text-white">
      {/* Hidden File Input */}
      <input 
        type="file" 
        accept="image/*,video/*" 
        className="hidden" 
        ref={fileInputRef}
        onChange={handleFileUpload}
      />

      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/5 z-10 bg-background/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="text-gray-300" />
          </button>
          <div className="relative">
            <img 
              src={match.userProfile.images[0]} 
              className="w-10 h-10 rounded-full object-cover border-2 border-primary transition-all duration-700"
              style={{ filter: `blur(${blurAmount}px)` }}
              alt="Avatar"
            />
            {isBlind && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <EyeOff size={12} className="text-white drop-shadow-md" />
                </div>
            )}
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></div>
          </div>
          <div>
            <h3 className="font-bold text-white leading-tight">
                {isBlind && blurAmount > 5 ? 'Mystery Match' : match.userProfile.name}
            </h3>
            <p className="text-[10px] uppercase tracking-wider text-primary font-bold">Online</p>
          </div>
        </div>
        
        <div className="relative">
          <button onClick={() => setShowOptions(!showOptions)} className="p-2 hover:bg-white/10 rounded-full">
            <MoreVertical className="text-gray-400" size={20} />
          </button>
          {showOptions && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-surface shadow-2xl rounded-xl border border-white/10 py-2 z-50 overflow-hidden">
               <button onClick={() => setIsBlind(!isBlind)} className="w-full text-left px-4 py-3 text-sm hover:bg-white/5 text-gray-300 flex items-center gap-2">
                 {isBlind ? <Eye size={16} /> : <EyeOff size={16} />} 
                 {isBlind ? 'Disable Blur' : 'Enable Blind Mode'}
              </button>
              <button className="w-full text-left px-4 py-3 text-sm hover:bg-white/5 text-gray-300 flex items-center gap-2">
                 <UserX size={16} /> Unmatch
              </button>
              <button className="w-full text-left px-4 py-3 text-sm hover:bg-red-500/10 text-red-400 flex items-center gap-2">
                 <ShieldAlert size={16} /> Report
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {isBlind && blurAmount > 0 && (
            <div className="text-center bg-surface/50 p-3 rounded-xl border border-white/5 mb-4 animate-pulse">
                <p className="text-xs text-primary font-bold uppercase tracking-wider">Blind Mode Active</p>
                <p className="text-xs text-gray-400">Profile unblurs as you chat!</p>
            </div>
        )}

        {messages.length === 0 && !loadingAi && !aiSuggestion && (
           <div className="text-center text-gray-500 mt-20 flex flex-col items-center">
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mb-4 animate-bounce">
                  <Sparkles className="text-primary" />
              </div>
              <p className="font-medium">It's a match!</p>
              <p className="text-sm">Don't be shy, say hi.</p>
           </div>
        )}

        {messages.map((msg) => {
          const isMe = msg.senderId !== 'them';
          return (
            <div key={msg.id} className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'}`}>
              {!isMe && (
                 <img 
                    src={match.userProfile.images[0]} 
                    className="w-8 h-8 rounded-full object-cover mr-2 self-end border border-white/10 transition-all duration-700" 
                    style={{ filter: `blur(${blurAmount}px)` }}
                    alt="Av" 
                />
              )}
              {renderMessageContent(msg, isMe)}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* AI Suggestion */}
      {aiSuggestion && messages.length === 0 && (
        <div className="px-4 pb-2">
          <button 
             onClick={() => setInput(aiSuggestion)}
             className="w-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 p-3 rounded-xl flex items-center gap-3 text-left hover:bg-primary/20 transition-colors group"
          >
             <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
               <Sparkles className="text-white" size={14} />
             </div>
             <div className="flex-1">
               <p className="text-[10px] text-primary font-bold mb-0.5 uppercase tracking-wide">AI Wingman</p>
               <p className="text-sm text-gray-200 group-hover:text-white">"{aiSuggestion}"</p>
             </div>
          </button>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 bg-surface border-t border-white/5">
        <div className="flex items-center gap-2">
          {/* Attach Button */}
          <div className="relative">
             <button 
                onClick={() => setShowAttachMenu(!showAttachMenu)}
                className={`p-2 rounded-full transition-colors ${showAttachMenu ? 'bg-primary text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
             >
                <Plus size={20} className={showAttachMenu ? 'rotate-45 transition-transform' : 'transition-transform'}/>
             </button>
             <AnimatePresence>
                {showAttachMenu && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: -10 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-full left-0 mb-2 bg-surface border border-white/10 rounded-xl shadow-xl flex flex-col p-2 min-w-[160px] z-50"
                    >
                        <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-3 p-3 text-sm text-gray-200 hover:bg-white/5 rounded-lg">
                            <ImageIcon size={18} className="text-green-400" /> Photos
                        </button>
                        <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-3 p-3 text-sm text-gray-200 hover:bg-white/5 rounded-lg">
                            <Video size={18} className="text-rose-400" /> Video
                        </button>
                        <button onClick={() => {setShowQuizModal(true); setShowAttachMenu(false)}} className="flex items-center gap-3 p-3 text-sm text-gray-200 hover:bg-white/5 rounded-lg">
                            <Gamepad2 size={18} className="text-yellow-400" /> Vibe Check
                        </button>
                        <button onClick={handleDatePlanner} className="flex items-center gap-3 p-3 text-sm text-gray-200 hover:bg-white/5 rounded-lg">
                            <CalendarHeart size={18} className="text-blue-400" /> Date Ideas
                        </button>
                    </motion.div>
                )}
             </AnimatePresence>
          </div>
          
          <div className="flex-1 flex items-center gap-2 bg-black/20 rounded-full px-4 py-3 border border-white/5 focus-within:border-primary/50 focus-within:bg-black/40 transition-all">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                placeholder="Message..."
                className="flex-1 bg-transparent outline-none text-white placeholder-gray-500"
            />
          </div>
          
          <button 
            onClick={() => handleSend(input)}
            disabled={!input.trim()}
            className="p-3 bg-primary rounded-full text-white disabled:opacity-50 disabled:bg-gray-700 hover:scale-105 transition-transform shadow-lg shadow-primary/30"
          >
            <Send size={18} />
          </button>
        </div>
      </div>

      {/* Quiz Modal */}
      <AnimatePresence>
          {showQuizModal && (
              <motion.div 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
              >
                  <motion.div 
                     initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
                     className="bg-surface border border-white/10 w-full max-w-sm rounded-3xl p-6 shadow-2xl"
                  >
                      <h3 className="text-xl font-bold text-white mb-2">Send a Vibe Check</h3>
                      <p className="text-gray-400 text-sm mb-6">Pick a question. If they match your answer, it unlocks a special flair!</p>
                      <div className="space-y-4 max-h-[60vh] overflow-y-auto no-scrollbar">
                          {VIBE_CHECK_QUESTIONS.map((q, idx) => (
                              <div key={idx} className="border-b border-white/5 pb-4 last:border-0">
                                  <p className="font-medium text-white mb-3">{q.question}</p>
                                  <div className="grid grid-cols-2 gap-2">
                                      {q.options.map(opt => (
                                          <button 
                                            key={opt}
                                            onClick={() => sendQuiz(idx, opt)}
                                            className="text-xs bg-white/5 hover:bg-primary hover:text-white text-gray-300 py-2 px-3 rounded-lg transition-colors text-center"
                                          >
                                              {opt}
                                          </button>
                                      ))}
                                  </div>
                              </div>
                          ))}
                      </div>
                      <button onClick={() => setShowQuizModal(false)} className="mt-4 w-full py-3 text-gray-500 font-medium">Cancel</button>
                  </motion.div>
              </motion.div>
          )}
      </AnimatePresence>
    </div>
  );
};

export default ChatView;
