
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { FilterCriteria } from '../types';

interface FilterModalProps {
  currentFilters: FilterCriteria;
  onApply: (filters: FilterCriteria) => void;
  onClose: () => void;
}

const FilterModal: React.FC<FilterModalProps> = ({ currentFilters, onApply, onClose }) => {
  const [filters, setFilters] = useState<FilterCriteria>(currentFilters);

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="absolute inset-0 bg-black/80 backdrop-blur-md z-50 flex items-end sm:items-center justify-center p-4"
    >
      <motion.div 
         initial={{ y: 100 }} animate={{ y: 0 }}
         className="bg-surface w-full max-w-md rounded-3xl p-6 border border-white/10 shadow-2xl"
      >
         <div className="flex justify-between items-center mb-6">
             <h2 className="text-xl font-bold text-white">Filters</h2>
             <button onClick={onClose} className="p-2 bg-white/5 rounded-full"><X size={20}/></button>
         </div>

         <div className="space-y-6">
             {/* Age Range */}
             <div>
                 <div className="flex justify-between mb-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Age Range</label>
                    <span className="text-primary font-bold">{filters.minAge} - {filters.maxAge}</span>
                 </div>
                 <div className="flex gap-4">
                     <input 
                       type="range" min="18" max="40" 
                       value={filters.minAge} 
                       onChange={e => setFilters(p => ({...p, minAge: parseInt(e.target.value)}))}
                       className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                     />
                     <input 
                       type="range" min="18" max="60" 
                       value={filters.maxAge} 
                       onChange={e => setFilters(p => ({...p, maxAge: parseInt(e.target.value)}))}
                       className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                     />
                 </div>
             </div>

             {/* Distance */}
             <div>
                 <div className="flex justify-between mb-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Distance</label>
                    <span className="text-primary font-bold">{filters.maxDistance} miles</span>
                 </div>
                 <input 
                    type="range" min="1" max="100" 
                    value={filters.maxDistance} 
                    onChange={e => setFilters(p => ({...p, maxDistance: parseInt(e.target.value)}))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                 />
             </div>

             {/* Relationship Goal */}
             <div>
                 <label className="text-xs font-bold text-gray-500 uppercase mb-3 block">Looking For</label>
                 <div className="grid grid-cols-2 gap-2">
                     {['Any', 'Long-term', 'Short-term', 'Friends'].map(opt => (
                         <button 
                            key={opt}
                            onClick={() => setFilters(p => ({...p, relationshipGoal: opt === 'Any' ? undefined : opt}))}
                            className={`py-2 rounded-xl text-sm font-medium border transition-colors ${
                                (opt === 'Any' && !filters.relationshipGoal) || filters.relationshipGoal === opt
                                ? 'bg-primary border-primary text-white'
                                : 'bg-transparent border-white/10 text-gray-400'
                            }`}
                         >
                             {opt}
                         </button>
                     ))}
                 </div>
             </div>
         </div>

         <button 
            onClick={() => onApply(filters)}
            className="w-full mt-8 py-3 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-colors"
         >
             Apply Filters
         </button>
      </motion.div>
    </motion.div>
  );
};

export default FilterModal;
