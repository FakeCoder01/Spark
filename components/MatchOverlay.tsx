import React from 'react';
import { motion } from 'framer-motion';
import { UserProfile } from '../types';
import { MessageCircle, X } from 'lucide-react';

interface MatchOverlayProps {
  matchedProfile: UserProfile | null;
  currentUserImage?: string; // Optional for demo
  onClose: () => void;
  onChat: () => void;
}

const MatchOverlay: React.FC<MatchOverlayProps> = ({ matchedProfile, onClose, onChat }) => {
  if (!matchedProfile) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-xl p-6">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 12 }}
        className="text-center w-full max-w-md"
      >
        <h1 className="text-5xl md:text-6xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400 mb-8 tracking-tighter transform -rotate-3">
          IT'S A MATCH!
        </h1>

        <div className="flex justify-center items-center gap-4 mb-10 relative h-40">
           {/* Mock Current User */}
          <motion.div 
             initial={{ x: -100, rotate: -20, opacity: 0 }}
             animate={{ x: -20, rotate: -10, opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-2xl absolute left-1/2 ml-[-80px]"
          >
             <img src="https://picsum.photos/300/300?grayscale" className="w-full h-full object-cover" alt="You" />
          </motion.div>

          {/* Matched User */}
          <motion.div 
             initial={{ x: 100, rotate: 20, opacity: 0 }}
             animate={{ x: 20, rotate: 10, opacity: 1 }}
             transition={{ delay: 0.2 }}
             className="w-32 h-32 rounded-full border-4 border-rose-500 overflow-hidden shadow-2xl absolute right-1/2 mr-[-80px]"
          >
             <img src={matchedProfile.images[0]} className="w-full h-full object-cover" alt={matchedProfile.name} />
          </motion.div>
        </div>

        <p className="text-white text-lg font-medium mb-8">
          You and <span className="font-bold text-rose-400">{matchedProfile.name}</span> like each other!
        </p>

        <div className="flex flex-col gap-3">
          <button 
            onClick={onChat}
            className="w-full py-4 bg-gradient-to-r from-rose-500 to-orange-500 rounded-full text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <MessageCircle size={20} />
            Send a Message
          </button>
          
          <button 
            onClick={onClose}
            className="w-full py-4 bg-white/10 text-white rounded-full font-semibold border border-white/20 hover:bg-white/20 transition-colors"
          >
            Keep Swiping
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default MatchOverlay;