import React from 'react';
import { LessonData } from '../types';
import AudioButton from './AudioButton';
import { BookOpen, Mic } from 'lucide-react';

interface LessonViewProps {
  lesson: LessonData;
}

const LessonView: React.FC<LessonViewProps> = ({ lesson }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-20">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">{lesson.title}</h1>
        <h2 className="text-xl text-indigo-600 font-medium">{lesson.subTitle}</h2>
        {lesson.grammarNotes && (
          <div className="mt-4 p-4 bg-yellow-50 rounded-lg text-sm text-yellow-800 border border-yellow-100">
            <h3 className="font-bold mb-1">📝 Grammar Notes:</h3>
            <ul className="list-disc list-inside">
              {lesson.grammarNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Vocabulary Section */}
      <section>
        <div className="flex items-center gap-2 mb-4 px-2">
          <BookOpen className="text-indigo-500" size={24} />
          <h3 className="text-xl font-bold text-slate-700">Vocabulary</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {lesson.vocabulary.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex items-center justify-between group"
            >
              <div className="flex flex-col">
                <span className="font-semibold text-slate-800 text-lg group-hover:text-indigo-700 transition-colors">
                  {item.en}
                </span>
                <span className="text-slate-500 text-sm italic">{item.pt}</span>
              </div>
              <AudioButton text={item.en} />
            </div>
          ))}
        </div>
      </section>

      {/* Phrases Section */}
      <section>
        <div className="flex items-center gap-2 mb-4 px-2">
          <Mic className="text-indigo-500" size={24} />
          <h3 className="text-xl font-bold text-slate-700">Phrases</h3>
        </div>
        <div className="space-y-3">
          {lesson.phrases.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex items-center justify-between"
            >
              <div className="flex flex-col gap-1">
                <span className="font-medium text-slate-800 text-lg leading-relaxed">
                  {item.en}
                </span>
                <span className="text-slate-500 italic">
                  {item.pt}
                </span>
              </div>
              <div className="ml-4">
                <AudioButton text={item.en} size="lg" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LessonView;