/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  RotateCcw, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  LayoutDashboard,
  Beer
} from 'lucide-react';
import { masterQuestionBank } from './data/questions';
import { Question, QuizState } from './types';

const QUESTIONS_PER_ROUND = 15;

export default function App() {
  const [gameState, setGameState] = useState<QuizState>('start');
  const [activeQuizSet, setActiveQuizSet] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [countAnswered, setCountAnswered] = useState(0);

  // Fisher-Yates Shuffle
  const shuffleQuestions = useCallback(() => {
    const shuffled = [...masterQuestionBank].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, QUESTIONS_PER_ROUND);
  }, []);

  const startQuiz = () => {
    setActiveQuizSet(shuffleQuestions());
    setCurrentIndex(0);
    setScore(0);
    setCountAnswered(0);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setGameState('quiz');
  };

  const handleAnswer = (index: number) => {
    if (hasAnswered) return;
    
    setSelectedAnswer(index);
    setHasAnswered(true);
    setCountAnswered(prev => prev + 1);
    
    if (index === activeQuizSet[currentIndex].correct) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < activeQuizSet.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setHasAnswered(false);
    } else {
      setGameState('results');
    }
  };

  const currentQuestion = activeQuizSet[currentIndex];
  const progress = activeQuizSet.length > 0 
    ? ((currentIndex + (hasAnswered ? 1 : 0)) / activeQuizSet.length) * 100 
    : 0;

  return (
    <div className="min-h-screen bg-[#0a0b0d] text-gray-200 font-sans selection:bg-amber-500/30 overflow-hidden relative">
      <div className="max-w-xl mx-auto px-4 py-8 md:py-12 flex flex-col min-h-screen">
        
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-900/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-900/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Decorative Side Numbers */}
      <div className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col gap-6 opacity-10 pointer-events-none font-mono text-sm tracking-tighter">
        <span>01</span>
        <span>02</span>
        <span className="text-amber-500 opacity-50">04</span>
        <span>08</span>
        <span>15</span>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Header */}
        <header className="h-20 px-6 md:px-10 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-600 rounded flex items-center justify-center font-bold text-black text-xl shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              B
            </div>
            <div>
              <h1 className="text-sm md:text-lg font-bold tracking-[0.05em] text-white uppercase">Bossa Beverage Academy</h1>
              <p className="text-[9px] text-amber-500 uppercase tracking-[0.2em] font-medium hidden md:block">Master Mixologist Certification</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 md:gap-8">
            {gameState === 'quiz' && (
              <>
                <div className="text-right hidden sm:block">
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Progress</p>
                  <p className="text-sm font-mono text-amber-400">{currentIndex + 1} / {activeQuizSet.length}</p>
                </div>
                <div className="h-8 w-[1px] bg-white/10 hidden sm:block"></div>
                <div className="text-center">
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Accuracy</p>
                  <p className="text-sm font-bold text-white">
                    {countAnswered > 0 ? Math.round((score / countAnswered) * 100) : 0}%
                  </p>
                </div>
              </>
            )}
          </div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center px-4 md:px-10 py-12 relative">
          <div className="w-full max-w-4xl">
            <AnimatePresence mode="wait">
            
            {/* Start Screen */}
            {gameState === 'start' && (
              <motion.div
                key="start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex-grow flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-24 h-24 bg-amber-500/10 rounded-full flex items-center justify-center mb-6 border border-amber-500/20">
                  <LayoutDashboard className="w-10 h-10 text-amber-500" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">Master Your Menu</h2>
                <p className="text-gray-400 mb-8 max-w-sm leading-relaxed">
                  Test your knowledge of recipe specifications, pricing, and garnishes. 
                  A random set of {QUESTIONS_PER_ROUND} questions awaits.
                </p>
                <button
                  onClick={startQuiz}
                  className="group relative px-8 py-4 bg-amber-500 hover:bg-amber-600 text-gray-950 font-bold rounded-xl transition-all shadow-xl shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98]"
                >
                  <span className="flex items-center gap-2 text-lg">
                    Start Master Quiz
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </motion.div>
            )}

            {/* Quiz Screen */}
            {gameState === 'quiz' && currentQuestion && (
              <motion.div
                key={`q-${currentIndex}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full"
              >
                {/* Question Meta */}
                <div className="flex items-end justify-between mb-8">
                  <div className="space-y-2">
                    <span className="px-2 py-1 bg-amber-500/10 border border-amber-500/20 rounded text-[10px] text-amber-400 font-bold uppercase tracking-widest">
                      Question {currentIndex + 1} of {activeQuizSet.length}
                    </span>
                    <h2 className="text-2xl md:text-4xl font-light text-white leading-tight">
                      {currentQuestion.question}
                    </h2>
                  </div>
                  <div className="hidden sm:flex gap-1.5 pb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-2 h-2 rounded-full transition-colors ${
                          i < Math.floor((progress / 100) * 5) ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'bg-white/10'
                        }`} 
                      />
                    ))}
                  </div>
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = selectedAnswer === idx;
                    const isCorrect = idx === currentQuestion.correct;
                    const showSuccess = hasAnswered && isCorrect;
                    const showDanger = hasAnswered && isSelected && !isCorrect;
                    const label = String.fromCharCode(65 + idx);

                    return (
                      <button
                        key={idx}
                        disabled={hasAnswered}
                        onClick={() => handleAnswer(idx)}
                        className={`
                          group relative p-6 text-left rounded-xl border transition-all duration-300
                          ${!hasAnswered 
                            ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20' 
                            : isCorrect 
                              ? 'bg-amber-500 border-amber-400 text-black shadow-[0_0_30px_rgba(245,158,11,0.2)]'
                              : isSelected
                                ? 'bg-rose-500 border-rose-400 text-white'
                                : 'bg-white/5 border-white/5 opacity-30'
                          }
                        `}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <span className={`font-mono font-bold text-lg ${!hasAnswered ? 'text-gray-500' : 'text-current'}`}>
                            {label}
                          </span>
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                            !hasAnswered ? 'border-white/20 group-hover:border-amber-500/50' : 'border-black/20'
                          }`}>
                            {(showSuccess || showDanger) && <div className="w-2 h-2 rounded-full bg-current" />}
                          </div>
                        </div>
                        <p className="text-lg leading-snug font-semibold">
                          {option}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Feedback Panel */}
                <AnimatePresence>
                  {hasAnswered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`
                        p-6 rounded-xl border mb-8
                        ${selectedAnswer === currentQuestion.correct 
                          ? 'bg-amber-500/5 border-amber-500/10' 
                          : 'bg-rose-500/5 border-rose-500/10'}
                      `}
                    >
                      <div className="flex gap-4">
                        <div className={`mt-1 flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${selectedAnswer === currentQuestion.correct ? 'bg-amber-500/10' : 'bg-rose-500/10'}`}>
                          {selectedAnswer === currentQuestion.correct ? <CheckCircle2 className="w-5 h-5 text-amber-500" /> : <XCircle className="w-5 h-5 text-rose-500" />}
                        </div>
                        <div>
                          <h3 className={`text-xs font-bold uppercase tracking-widest mb-1 ${selectedAnswer === currentQuestion.correct ? 'text-amber-500' : 'text-rose-500'}`}>
                            {selectedAnswer === currentQuestion.correct ? 'Verified Recipie Spec' : 'Incorrect Specification'}
                          </h3>
                          <p className="text-sm text-gray-400 leading-relaxed max-w-2xl">
                            {currentQuestion.explanation}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Results Screen */}
            {gameState === 'results' && (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-grow flex flex-col items-center justify-center text-center py-8"
              >
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-amber-500 blur-2xl opacity-20 rounded-full" />
                  <div className="relative w-32 h-32 bg-amber-500/10 rounded-full flex items-center justify-center border border-amber-500/30">
                    <Trophy className="w-16 h-16 text-amber-500" />
                  </div>
                </div>

                <h2 className="text-3xl font-bold text-white mb-2">Quiz Completed!</h2>

                <div className="mb-8">
                  <p className="text-5xl font-black text-amber-500 mb-2 tabular-nums">
                    {score} <span className="text-xl text-gray-500 font-bold">/ {activeQuizSet.length}</span>
                  </p>
                  <p className="text-sm text-gray-400 font-medium bg-gray-900 px-4 py-1.5 rounded-full inline-block border border-gray-800">
                    {Math.round((score / activeQuizSet.length) * 100)}% Accuracy
                  </p>
                </div>

                <p className="text-gray-300 mb-12 max-w-sm leading-relaxed px-4">
                  {score === activeQuizSet.length 
                    ? "Flawless! Master Mixologist status achieved. You know recipes, specs, modifications, and pricing tiers down to the exact detail."
                    : score >= 11
                    ? "Solid floor knowledge. You have a dependable understanding of most complex premium builds. Iron out small details to guarantee full accuracy."
                    : "Needs immediate review. Take some time to restudy the exact garnishes, spirit splits, and multi-pour configurations before your next shift."
                  }
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  <button
                    onClick={startQuiz}
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-gray-950 font-bold rounded-xl transition-all shadow-xl shadow-amber-500/10"
                  >
                    <RotateCcw className="w-5 h-5" />
                    Restart New Quiz
                  </button>
                  <button
                    onClick={() => setGameState('start')}
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white font-bold rounded-xl transition-all border border-gray-800"
                  >
                    Main Menu
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
          </div>
        </main>

        {/* Footer controls only visible on quiz or results */}
        <footer className="h-24 px-6 md:px-10 flex items-center bg-black/60 border-t border-white/5 relative z-20">
          <div className="flex-1 flex items-center gap-6 max-w-4xl mx-auto w-full">
            <div className="flex-1 hidden md:block">
              <div className="flex justify-between text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                <span>Training Progress</span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                  animate={{ width: `${progress}%` }}
                />
              </div>
            </div>
            
            <div className="flex gap-4 w-full md:w-auto justify-end">
              {gameState === 'quiz' && hasAnswered && (
                <button 
                  onClick={nextQuestion}
                  className="w-full md:w-auto px-10 h-12 rounded-lg bg-amber-500 text-black font-bold uppercase text-xs tracking-widest hover:bg-amber-400 transition-all shadow-[0_4px_20px_rgba(245,158,11,0.3)] active:scale-95"
                >
                  {currentIndex < activeQuizSet.length - 1 ? 'Confirm Next' : 'Finish Academy'}
                </button>
              )}
              {gameState === 'results' && (
                <button 
                  onClick={startQuiz}
                  className="w-full md:w-auto px-10 h-12 rounded-lg bg-amber-500 text-black font-bold uppercase text-xs tracking-widest hover:bg-amber-400 transition-all shadow-[0_4px_20px_rgba(245,158,11,0.3)] active:scale-95"
                >
                  New Session
                </button>
              )}
            </div>
          </div>
        </footer>
      </div>
      </div>
    </div>
  );
}

