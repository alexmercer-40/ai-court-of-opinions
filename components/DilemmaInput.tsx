
import React from 'react';
import LoadingSpinner from './LoadingSpinner';

interface DilemmaInputProps {
  dilemma: string;
  setDilemma: (dilemma: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const DilemmaInput: React.FC<DilemmaInputProps> = ({ dilemma, setDilemma, onSubmit, isLoading }) => {
  return (
    <form onSubmit={onSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <textarea
          value={dilemma}
          onChange={(e) => setDilemma(e.target.value)}
          placeholder="Present your case to the court... (e.g., Should I quit my job?)"
          className="w-full h-32 p-4 pr-32 bg-slate-800 border border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-shadow duration-200 resize-none placeholder-slate-500"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !dilemma.trim()}
          className="absolute top-1/2 right-4 -translate-y-1/2 flex items-center justify-center px-6 py-2 bg-sky-600 text-white font-semibold rounded-md hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed transition-all duration-200"
        >
          {isLoading ? <LoadingSpinner size={5} /> : 'Submit Case'}
        </button>
      </div>
    </form>
  );
};

export default DilemmaInput;
