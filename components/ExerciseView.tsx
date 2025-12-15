import React, { useState, useEffect } from 'react';
import { ExerciseItem, ExerciseType } from '../types';
import { CheckCircle2, XCircle, RotateCcw, SortAsc, Edit3 } from 'lucide-react';
import AudioButton from './AudioButton';

interface ExerciseViewProps {
  exercises: ExerciseItem[];
}

const ExerciseView: React.FC<ExerciseViewProps> = ({ exercises }) => {
  const [activeTab, setActiveTab] = useState<ExerciseType>(ExerciseType.ORDER);

  // Filter exercises based on active tab
  const filteredExercises = exercises.filter(ex => ex.type === activeTab);

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-20 animate-fade-in">
      <div className="text-center space-y-2 mb-4">
        <h2 className="text-3xl font-bold text-slate-800">Exercises</h2>
        <p className="text-slate-500">Practice phrases from Lessons 16-20</p>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-slate-200 rounded-xl">
        <button
          onClick={() => setActiveTab(ExerciseType.ORDER)}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
            activeTab === ExerciseType.ORDER
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <SortAsc size={20} />
          <span>Order Sentence</span>
        </button>
        <button
          onClick={() => setActiveTab(ExerciseType.COMPLETE)}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
            activeTab === ExerciseType.COMPLETE
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Edit3 size={20} />
          <span>Complete Sentence</span>
        </button>
      </div>

      <div className="space-y-12">
        {filteredExercises.map((exercise, index) => (
          <SingleExercise key={exercise.id} exercise={exercise} index={index + 1} />
        ))}
        {filteredExercises.length === 0 && (
          <div className="text-center p-8 text-slate-400">
            No exercises found for this category.
          </div>
        )}
      </div>
    </div>
  );
};

const SingleExercise: React.FC<{ exercise: ExerciseItem; index: number }> = ({ exercise, index }) => {
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [userInput, setUserInput] = useState(''); // For COMPLETE type
  const [orderedWords, setOrderedWords] = useState<string[]>([]); // For ORDER type
  const [poolWords, setPoolWords] = useState<string[]>([]); // For ORDER type initial pool

  // Initialize Exercise State
  useEffect(() => {
    if (exercise.type === ExerciseType.ORDER) {
      // Shuffle the words provided in the 'question' field
      const parts = exercise.question.split('/').map(w => w.trim());
      const shuffled = [...parts].sort(() => Math.random() - 0.5);
      setPoolWords(shuffled);
      setOrderedWords([]);
    } else {
        setUserInput('');
    }
    setStatus('idle');
  }, [exercise]);

  const handleWordClick = (word: string, fromPool: boolean) => {
    if (status === 'correct') return;
    setStatus('idle');

    if (fromPool) {
      // Move from pool to answer
      setPoolWords(prev => {
        const idx = prev.indexOf(word);
        if (idx === -1) return prev;
        const newPool = [...prev];
        newPool.splice(idx, 1);
        return newPool;
      });
      setOrderedWords(prev => [...prev, word]);
    } else {
      // Move from answer back to pool
      setOrderedWords(prev => {
         const idx = prev.indexOf(word);
         if (idx === -1) return prev;
         const newOrdered = [...prev];
         newOrdered.splice(idx, 1);
         return newOrdered;
      });
      setPoolWords(prev => [...prev, word]);
    }
  };

  const checkAnswer = () => {
    let isCorrect = false;

    if (exercise.type === ExerciseType.ORDER) {
      const userSentence = orderedWords.join(' ');
      // Normalize: remove punctuation and lower case for comparison
      const normalize = (s: string) => s.replace(/[.,?!]/g, '').toLowerCase().trim();
      isCorrect = normalize(userSentence) === normalize(exercise.answer);
    } else {
      // COMPLETE type
      const normalize = (s: string) => s.toLowerCase().trim();
      isCorrect = normalize(userInput) === normalize(exercise.answer);
    }

    setStatus(isCorrect ? 'correct' : 'incorrect');
  };

  const reset = () => {
    setStatus('idle');
    if (exercise.type === ExerciseType.ORDER) {
       const parts = exercise.question.split('/').map(w => w.trim());
       const shuffled = [...parts].sort(() => Math.random() - 0.5);
       setPoolWords(shuffled);
       setOrderedWords([]);
    } else {
      setUserInput('');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-fade-in-up">
      <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center">
        <span className="font-bold text-slate-400 text-sm tracking-wider uppercase">
          Exercise {index}
        </span>
        {status === 'correct' && <AudioButton text={exercise.answer} size="sm" />}
      </div>
      
      <div className="p-6 space-y-6">
        {/* Hint Section */}
        <div className="text-center text-slate-500 font-medium italic">
            "{exercise.hint}"
        </div>

        {/* Interaction Area */}
        {exercise.type === ExerciseType.ORDER ? (
          <div className="space-y-6">
            {/* Drop Area */}
            <div className={`min-h-[60px] p-4 rounded-xl border-2 flex flex-wrap gap-2 items-center justify-center transition-colors ${
              status === 'correct' ? 'border-green-200 bg-green-50' : 
              status === 'incorrect' ? 'border-red-200 bg-red-50' : 'border-dashed border-slate-300 bg-slate-50'
            }`}>
              {orderedWords.length === 0 && <span className="text-slate-400 text-sm select-none">Tap words below to build the sentence</span>}
              {orderedWords.map((word, i) => (
                <button 
                  key={`${word}-${i}`} 
                  onClick={() => handleWordClick(word, false)}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg shadow-sm text-slate-700 hover:bg-slate-100 font-medium animate-pop-in"
                >
                  {word}
                </button>
              ))}
            </div>

            {/* Word Pool */}
            <div className="flex flex-wrap gap-2 justify-center min-h-[40px]">
              {poolWords.map((word, i) => (
                <button 
                  key={`${word}-${i}`} 
                  onClick={() => handleWordClick(word, true)}
                  className="px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-lg text-indigo-700 hover:bg-indigo-100 font-medium transition-colors"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
             <div className="text-xl text-center text-slate-800 font-medium leading-relaxed">
               {exercise.question.split('___').map((part, i, arr) => (
                 <React.Fragment key={i}>
                   {part}
                   {i < arr.length - 1 && (
                     <input
                       type="text"
                       value={userInput}
                       onChange={(e) => {
                           setStatus('idle');
                           setUserInput(e.target.value);
                       }}
                       placeholder="?"
                       autoCapitalize="off"
                       autoComplete="off"
                       className={`mx-2 w-32 border-b-2 text-center focus:outline-none font-bold bg-transparent transition-colors ${
                         status === 'correct' ? 'border-green-500 text-green-700' : 
                         status === 'incorrect' ? 'border-red-500 text-red-700' : 'border-indigo-300 text-indigo-700 focus:border-indigo-600'
                       }`}
                     />
                   )}
                 </React.Fragment>
               ))}
             </div>
          </div>
        )}

        {/* Feedback & Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
           <div className="flex items-center gap-2 h-8">
              {status === 'correct' && (
                <div className="flex items-center gap-2 text-green-600 font-bold animate-fade-in">
                  <CheckCircle2 size={20} />
                  <span>Correct!</span>
                </div>
              )}
              {status === 'incorrect' && (
                <div className="flex items-center gap-2 text-red-500 font-bold animate-fade-in">
                  <XCircle size={20} />
                  <span>Try Again</span>
                </div>
              )}
           </div>

           <div className="flex gap-3">
             <button 
               onClick={reset}
               className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
               title="Reset"
             >
               <RotateCcw size={20} />
             </button>
             <button 
               onClick={checkAnswer}
               disabled={status === 'correct' || (exercise.type === ExerciseType.ORDER ? orderedWords.length === 0 : userInput.length === 0)}
               className={`px-6 py-2 rounded-lg font-semibold text-white transition-all shadow-md ${
                 status === 'correct' ? 'bg-green-500 cursor-default' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed'
               }`}
             >
               Check
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseView;