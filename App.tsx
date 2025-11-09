
import React, { useState, useCallback } from 'react';
import DilemmaInput from './components/DilemmaInput';
import CaseDisplay from './components/CaseDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { GavelIcon } from './components/Icons';
import { fetchCaseArguments, fetchVerdict } from './services/geminiService';
import type { CaseOutput } from './types';

const App: React.FC = () => {
  const [dilemma, setDilemma] = useState<string>('');
  const [caseOutput, setCaseOutput] = useState<CaseOutput | null>(null);
  const [isLoadingArguments, setIsLoadingArguments] = useState<boolean>(false);
  const [isLoadingVerdict, setIsLoadingVerdict] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCaseSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dilemma.trim()) return;

    setIsLoadingArguments(true);
    setError(null);
    setCaseOutput(null);

    try {
      const result = await fetchCaseArguments(dilemma);
      setCaseOutput(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoadingArguments(false);
    }
  }, [dilemma]);

  const handleVerdictRequest = useCallback(async () => {
    if (!caseOutput) return;
    
    setIsLoadingVerdict(true);
    setError(null);

    try {
      const result = await fetchVerdict(dilemma, caseOutput);
      setCaseOutput(prev => prev ? { ...prev, verdict: result.verdict } : null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoadingVerdict(false);
    }
  }, [dilemma, caseOutput]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
      <main className="container mx-auto">
        <header className="text-center my-8 md:my-12">
          <div className="flex items-center justify-center gap-4 mb-2">
            <GavelIcon className="w-10 h-10 text-amber-400" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400">
              AI Court of Opinions
            </h1>
          </div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Present your personal dilemma. Receive structured arguments from opposing counsel, and request a final verdict from the AI Judge.
          </p>
        </header>

        <section>
          <DilemmaInput
            dilemma={dilemma}
            setDilemma={setDilemma}
            onSubmit={handleCaseSubmit}
            isLoading={isLoadingArguments}
          />
        </section>

        {error && (
          <div className="mt-8 text-center bg-red-900/50 border border-red-500 text-red-300 p-4 rounded-lg max-w-2xl mx-auto">
            <p className="font-semibold">An Error Occurred</p>
            <p>{error}</p>
          </div>
        )}

        {isLoadingArguments && (
          <div className="mt-12 flex flex-col items-center justify-center space-y-4">
            <LoadingSpinner size={12} />
            <p className="text-slate-400">The court is reviewing your case...</p>
          </div>
        )}

        {caseOutput && (
          <section className="mt-8">
            <CaseDisplay
              caseOutput={caseOutput}
              onRequestVerdict={handleVerdictRequest}
              isLoadingVerdict={isLoadingVerdict}
            />
          </section>
        )}
      </main>

       <footer className="text-center text-slate-500 text-sm mt-16 pb-8">
          <p>Powered by Google Gemini. This is not legal or professional advice.</p>
        </footer>
    </div>
  );
};

export default App;
