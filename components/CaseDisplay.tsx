
import React from 'react';
import type { CaseOutput } from '../types';
import { GavelIcon, ScalesUpIcon, ScalesDownIcon } from './Icons';
import LoadingSpinner from './LoadingSpinner';

interface CaseDisplayProps {
  caseOutput: CaseOutput;
  onRequestVerdict: () => void;
  isLoadingVerdict: boolean;
}

const CaseCard: React.FC<{
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  content: string;
  borderColor: string;
}> = ({ title, subtitle, icon, content, borderColor }) => (
  <div className={`bg-slate-800/50 backdrop-blur-sm border ${borderColor} rounded-xl shadow-lg overflow-hidden`}>
    <div className="p-5 border-b border-slate-700 flex items-center space-x-4">
      <div className={`p-2 rounded-full bg-slate-700`}>
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold text-slate-100">{title}</h3>
        <p className="text-sm text-slate-400">{subtitle}</p>
      </div>
    </div>
    <div className="p-6 text-slate-300 whitespace-pre-wrap leading-relaxed">
      {content}
    </div>
  </div>
);

const CaseDisplay: React.FC<CaseDisplayProps> = ({ caseOutput, onRequestVerdict, isLoadingVerdict }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-12 space-y-8">
      <CaseCard
        title="Case Summary"
        subtitle="The Judge"
        icon={<GavelIcon className="w-6 h-6 text-amber-300" />}
        content={caseOutput.caseSummary}
        borderColor="border-slate-700"
      />

      <div className="grid md:grid-cols-2 gap-8">
        <CaseCard
          title="Argument For"
          subtitle="Lawyer A — Pro Position"
          icon={<ScalesUpIcon className="w-6 h-6 text-green-400" />}
          content={caseOutput.argumentFor}
          borderColor="border-green-500/30"
        />
        <CaseCard
          title="Argument Against"
          subtitle="Lawyer B — Contra Position"
          icon={<ScalesDownIcon className="w-6 h-6 text-red-400" />}
          content={caseOutput.argumentAgainst}
          borderColor="border-red-500/30"
        />
      </div>

      <div className="text-center pt-4">
        {!caseOutput.verdict ? (
          <button
            onClick={onRequestVerdict}
            disabled={isLoadingVerdict}
            className="px-8 py-3 bg-amber-500 text-slate-900 font-bold rounded-lg hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-amber-400 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 flex items-center justify-center mx-auto"
          >
            {isLoadingVerdict ? (
              <>
                <LoadingSpinner size={5} />
                <span className="ml-2">Deliberating...</span>
              </>
            ) : (
              'Request Verdict'
            )}
          </button>
        ) : (
          <div className="mt-8 animate-fade-in">
             <CaseCard
                title="Judge's Verdict"
                subtitle="The Final Ruling"
                icon={<GavelIcon className="w-8 h-8 text-amber-300" />}
                content={caseOutput.verdict}
                borderColor="border-amber-400/50"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default CaseDisplay;
