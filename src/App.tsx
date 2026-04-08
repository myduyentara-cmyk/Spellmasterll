/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  Mic, 
  CheckCircle2, 
  XCircle, 
  ArrowLeft, 
  Trophy, 
  Star, 
  RotateCcw, 
  Play,
  BarChart3,
  BookOpen,
  Mic2,
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { VOCABULARY, Topic, Word } from './data/vocabulary';
import { cn } from './lib/utils';

// --- Types ---
type Mode = 'home' | 'dictation' | 'pronunciation' | 'quiz' | 'dashboard';

interface Progress {
  wordsLearned: string[];
  incorrectWords: Record<string, number>;
  pronunciationScores: Record<string, number>;
  stars: number;
}

// --- Helpers ---
const playSound = (type: 'correct' | 'incorrect') => {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  if (type === 'correct') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(1046.50, ctx.currentTime + 0.1); // C6
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } else {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  }
};

const speak = (text: string, rate = 0.8) => {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-GB';
  utterance.rate = rate;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
};

const normalize = (text: string) => text.toLowerCase().trim().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");

const calculateSimilarity = (s1: string, s2: string) => {
  const longer = s1.length > s2.length ? s1 : s2;
  const shorter = s1.length > s2.length ? s2 : s1;
  if (longer.length === 0) return 1.0;
  return (longer.length - editDistance(longer, shorter)) / longer.length;
};

const editDistance = (s1: string, s2: string) => {
  const costs = [];
  for (let i = 0; i <= s1.length; i++) {
    let lastValue = i;
    for (let j = 0; j <= s2.length; j++) {
      if (i === 0) costs[j] = j;
      else if (j > 0) {
        let newValue = costs[j - 1];
        if (s1.charAt(i - 1) !== s2.charAt(j - 1))
          newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
        costs[j - 1] = lastValue;
        lastValue = newValue;
      }
    }
    if (i > 0) costs[s2.length] = lastValue;
  }
  return costs[s2.length];
};

// --- Components ---

export default function App() {
  const [mode, setMode] = useState<Mode>('home');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [progress, setProgress] = useState<Progress>(() => {
    const saved = localStorage.getItem('spellmaster_progress');
    return saved ? JSON.parse(saved) : {
      wordsLearned: [],
      incorrectWords: {},
      pronunciationScores: {},
      stars: 0
    };
  });

  useEffect(() => {
    localStorage.setItem('spellmaster_progress', JSON.stringify(progress));
  }, [progress]);

  const addStar = (count = 1) => {
    setProgress(prev => ({ ...prev, stars: prev.stars + count }));
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#FFA500', '#FF4500']
    });
  };

  const updateWordProgress = (word: string, isCorrect: boolean, score?: number) => {
    setProgress(prev => {
      const newLearned = isCorrect && !prev.wordsLearned.includes(word) 
        ? [...prev.wordsLearned, word] 
        : prev.wordsLearned;
      
      const newIncorrect = { ...prev.incorrectWords };
      if (!isCorrect) {
        newIncorrect[word] = (newIncorrect[word] || 0) + 1;
      } else if (newIncorrect[word] > 0) {
        // Simple spaced repetition: reduce incorrect count if correct now
        newIncorrect[word] = Math.max(0, newIncorrect[word] - 1);
      }

      const newScores = { ...prev.pronunciationScores };
      if (score !== undefined) {
        newScores[word] = Math.max(newScores[word] || 0, score);
      }

      return {
        ...prev,
        wordsLearned: newLearned,
        incorrectWords: newIncorrect,
        pronunciationScores: newScores
      };
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setMode('home')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <BookOpen size={24} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">Spellmaster V2</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-bold">
              <Star size={18} className="fill-yellow-500 text-yellow-500" />
              <span>{progress.stars}</span>
            </div>
            <button 
              onClick={() => setMode('dashboard')}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              <BarChart3 size={24} />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-6">
        <AnimatePresence mode="wait">
          {mode === 'home' && (
            <HomeView 
              onSelectTopic={(topic, m) => {
                setSelectedTopic(topic);
                setMode(m);
              }} 
            />
          )}
          {mode === 'dictation' && selectedTopic && (
            <DictationView 
              topic={selectedTopic} 
              onBack={() => setMode('home')} 
              onComplete={addStar}
              onUpdateProgress={updateWordProgress}
            />
          )}
          {mode === 'pronunciation' && selectedTopic && (
            <PronunciationView 
              topic={selectedTopic} 
              onBack={() => setMode('home')} 
              onComplete={addStar}
              onUpdateProgress={updateWordProgress}
            />
          )}
          {mode === 'quiz' && selectedTopic && (
            <QuizView 
              topic={selectedTopic} 
              onBack={() => setMode('home')} 
              onComplete={addStar}
              onUpdateProgress={updateWordProgress}
            />
          )}
          {mode === 'dashboard' && (
            <DashboardView 
              progress={progress} 
              onBack={() => setMode('home')} 
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer / Encouragement */}
      <footer className="p-4 text-center text-slate-400 text-sm">
        Made with ❤️ for young learners
      </footer>
    </div>
  );
}

// --- Views ---

function HomeView({ onSelectTopic }: { onSelectTopic: (topic: Topic, mode: Mode) => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-800">Choose a Topic!</h2>
        <p className="text-slate-500">What do you want to practice today?</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {VOCABULARY.map((topic) => (
          <motion.div
            key={topic.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "relative overflow-hidden rounded-3xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer shadow-sm border-2 border-transparent hover:border-white transition-all",
              topic.color,
              "text-white"
            )}
          >
            <span className="text-4xl">{topic.icon}</span>
            <span className="font-bold text-lg text-center leading-tight">{topic.name}</span>
            
            {/* Quick Actions Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
              <button 
                onClick={(e) => { e.stopPropagation(); onSelectTopic(topic, 'dictation'); }}
                className="w-full py-1 bg-white text-slate-900 rounded-full text-xs font-bold flex items-center justify-center gap-1"
              >
                <BookOpen size={12} /> Spell
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onSelectTopic(topic, 'pronunciation'); }}
                className="w-full py-1 bg-white text-slate-900 rounded-full text-xs font-bold flex items-center justify-center gap-1"
              >
                <Mic2 size={12} /> Speak
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onSelectTopic(topic, 'quiz'); }}
                className="w-full py-1 bg-white text-slate-900 rounded-full text-xs font-bold flex items-center justify-center gap-1"
              >
                <HelpCircle size={12} /> Quiz
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function DictationView({ topic, onBack, onComplete, onUpdateProgress }: { 
  topic: Topic; 
  onBack: () => void; 
  onComplete: () => void;
  onUpdateProgress: (word: string, isCorrect: boolean) => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [attempts, setAttempts] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  
  const currentWord = topic.words[currentIndex];

  useEffect(() => {
    speak(currentWord.word);
  }, [currentIndex]);

  const handleCheck = () => {
    if (!input.trim()) return;

    const isCorrect = normalize(input) === normalize(currentWord.word);
    
    if (isCorrect) {
      setStatus('correct');
      playSound('correct');
      onUpdateProgress(currentWord.word, true);
      if (attempts === 0) onComplete();
      
      setTimeout(() => {
        if (currentIndex < topic.words.length - 1) {
          setCurrentIndex(prev => prev + 1);
          setInput('');
          setStatus('idle');
          setAttempts(0);
          setShowAnswer(false);
        } else {
          onBack();
        }
      }, 1500);
    } else {
      setStatus('incorrect');
      playSound('incorrect');
      setAttempts(prev => prev + 1);
      onUpdateProgress(currentWord.word, false);
      if (attempts >= 1) {
        setShowAnswer(true);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-2xl mx-auto space-y-8"
    >
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft size={20} /> Back
        </button>
        <div className="text-sm font-bold text-slate-400">
          Word {currentIndex + 1} of {topic.words.length}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200 border border-slate-100 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-400 uppercase tracking-widest">Listen & Spell</h2>
          <button 
            onClick={() => speak(currentWord.word)}
            className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto hover:bg-indigo-100 transition-colors shadow-inner"
          >
            <Volume2 size={48} />
          </button>
          <p className="text-slate-500 italic">Click to hear the word</p>
        </div>

        <div className="space-y-4 max-w-md mx-auto">
          <input 
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
            onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
            placeholder="Type what you hear..."
            className={cn(
              "w-full text-center text-3xl font-bold py-4 px-6 rounded-2xl border-4 transition-all outline-none",
              status === 'idle' && "border-slate-100 focus:border-indigo-400",
              status === 'correct' && "border-green-400 bg-green-50 text-green-700",
              status === 'incorrect' && "border-red-400 bg-red-50 text-red-700"
            )}
            autoFocus
          />

          <AnimatePresence>
            {status === 'correct' && (
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center justify-center gap-2 text-green-600 font-bold">
                <CheckCircle2 size={20} /> Excellent!
              </motion.div>
            )}
            {status === 'incorrect' && (
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center justify-center gap-2 text-red-600 font-bold">
                <XCircle size={20} /> Try again!
              </motion.div>
            )}
          </AnimatePresence>

          {showAnswer && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-amber-50 rounded-xl border border-amber-200">
              <p className="text-amber-800 text-sm font-medium">The correct spelling is:</p>
              <p className="text-2xl font-bold text-amber-900">{currentWord.word}</p>
            </motion.div>
          )}

          <button 
            onClick={handleCheck}
            disabled={status === 'correct'}
            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50"
          >
            Check Answer
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function PronunciationView({ topic, onBack, onComplete, onUpdateProgress }: { 
  topic: Topic; 
  onBack: () => void; 
  onComplete: () => void;
  onUpdateProgress: (word: string, isCorrect: boolean, score: number) => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  
  const currentWord = topic.words[currentIndex];
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-GB';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        const confidence = event.results[0][0].confidence;
        processResult(transcript, confidence);
      };

      recognitionRef.current.onerror = () => {
        setIsRecording(false);
        setFeedback("I couldn't hear that clearly. Try again!");
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }
  }, []);

  const startRecording = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    setScore(null);
    setFeedback('');
    setIsRecording(true);
    recognitionRef.current.start();
  };

  const processResult = (transcript: string, confidence: number) => {
    const normalizedTranscript = normalize(transcript);
    const normalizedTarget = normalize(currentWord.word);
    
    const similarity = calculateSimilarity(normalizedTranscript, normalizedTarget);
    const finalScore = Math.round(similarity * 100);
    
    setScore(finalScore);
    
    if (finalScore >= 80) {
      setFeedback("Perfect pronunciation!");
      playSound('correct');
      onUpdateProgress(currentWord.word, true, finalScore);
      onComplete();
    } else if (finalScore >= 50) {
      setFeedback("Good try! Listen closely and try again.");
      onUpdateProgress(currentWord.word, true, finalScore);
    } else {
      setFeedback("Keep practicing! You can do it.");
      onUpdateProgress(currentWord.word, false, finalScore);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-2xl mx-auto space-y-8"
    >
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft size={20} /> Back
        </button>
        <div className="text-sm font-bold text-slate-400">
          Word {currentIndex + 1} of {topic.words.length}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200 border border-slate-100 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-400 uppercase tracking-widest">Speak Out Loud</h2>
          <div className="space-y-1">
            <h3 className="text-5xl font-bold text-slate-800">{currentWord.word}</h3>
            <p className="text-indigo-500 font-mono text-lg">{currentWord.ipa}</p>
            <p className="text-slate-400">{currentWord.meaning}</p>
          </div>
          
          <button 
            onClick={() => speak(currentWord.word)}
            className="flex items-center gap-2 mx-auto px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors font-bold"
          >
            <Volume2 size={20} /> Listen to model
          </button>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <motion.button 
              onClick={startRecording}
              disabled={isRecording}
              animate={isRecording ? { scale: [1, 1.2, 1] } : {}}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className={cn(
                "w-32 h-32 rounded-full flex items-center justify-center shadow-xl transition-all",
                isRecording ? "bg-red-500 text-white" : "bg-indigo-600 text-white hover:bg-indigo-700"
              )}
            >
              <Mic size={64} />
            </motion.button>
            {isRecording && (
              <div className="absolute -inset-4 border-4 border-red-200 rounded-full animate-ping" />
            )}
          </div>

          <div className="space-y-2 min-h-[80px]">
            {score !== null && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="space-y-2">
                <div className="text-4xl font-black text-indigo-600">{score}%</div>
                <div className="w-48 h-3 bg-slate-100 rounded-full overflow-hidden mx-auto">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    className={cn(
                      "h-full",
                      score >= 80 ? "bg-green-500" : score >= 50 ? "bg-yellow-500" : "bg-red-500"
                    )}
                  />
                </div>
              </motion.div>
            )}
            <p className={cn(
              "font-bold text-lg",
              score && score >= 80 ? "text-green-600" : "text-slate-600"
            )}>
              {isRecording ? "Listening..." : feedback || "Tap the mic to speak"}
            </p>
          </div>

          <div className="flex gap-4 w-full max-w-md">
            <button 
              onClick={() => {
                if (currentIndex < topic.words.length - 1) {
                  setCurrentIndex(prev => prev + 1);
                  setScore(null);
                  setFeedback('');
                } else {
                  onBack();
                }
              }}
              className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
            >
              Next Word <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function QuizView({ topic, onBack, onComplete, onUpdateProgress }: { 
  topic: Topic; 
  onBack: () => void; 
  onComplete: () => void;
  onUpdateProgress: (word: string, isCorrect: boolean) => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  
  const currentWord = topic.words[currentIndex];

  const options = useMemo(() => {
    const others = topic.words
      .filter(w => w.word !== currentWord.word)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    return [...others, currentWord].sort(() => 0.5 - Math.random());
  }, [currentIndex]);

  useEffect(() => {
    speak(currentWord.word);
  }, [currentIndex]);

  const handleSelect = (option: string) => {
    if (selectedOption) return;
    
    setSelectedOption(option);
    const correct = option === currentWord.word;
    setIsCorrect(correct);
    onUpdateProgress(currentWord.word, correct);

    if (correct) {
      playSound('correct');
      onComplete();
      setTimeout(() => {
        if (currentIndex < topic.words.length - 1) {
          setCurrentIndex(prev => prev + 1);
          setSelectedOption(null);
          setIsCorrect(null);
        } else {
          onBack();
        }
      }, 1500);
    } else {
      playSound('incorrect');
      setIsCorrect(correct);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-2xl mx-auto space-y-8"
    >
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft size={20} /> Back
        </button>
        <div className="text-sm font-bold text-slate-400">
          Question {currentIndex + 1} of {topic.words.length}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200 border border-slate-100 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-400 uppercase tracking-widest">Listen & Choose</h2>
          <button 
            onClick={() => speak(currentWord.word)}
            className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto hover:bg-indigo-100 transition-colors shadow-inner"
          >
            <Volume2 size={48} />
          </button>
          <p className="text-slate-500 italic">Which word do you hear?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {options.map((option) => (
            <button
              key={option.word}
              onClick={() => handleSelect(option.word)}
              className={cn(
                "py-6 px-4 rounded-2xl text-2xl font-bold border-4 transition-all active:scale-95",
                !selectedOption && "border-slate-100 hover:border-indigo-400 hover:bg-indigo-50",
                selectedOption === option.word && option.word === currentWord.word && "border-green-500 bg-green-50 text-green-700",
                selectedOption === option.word && option.word !== currentWord.word && "border-red-500 bg-red-50 text-red-700",
                selectedOption && option.word === currentWord.word && "border-green-500 bg-green-50"
              )}
            >
              {option.word}
            </button>
          ))}
        </div>

        {isCorrect === false && (
          <button 
            onClick={() => {
              setSelectedOption(null);
              setIsCorrect(null);
            }}
            className="text-indigo-600 font-bold flex items-center gap-2 mx-auto"
          >
            <RotateCcw size={18} /> Try again
          </button>
        )}
      </div>
    </motion.div>
  );
}

function DashboardView({ progress, onBack }: { progress: Progress; onBack: () => void }) {
  const totalWords = VOCABULARY.reduce((acc, t) => acc + t.words.length, 0);
  const learnedCount = progress.wordsLearned.length;
  const accuracy = totalWords > 0 ? Math.round((learnedCount / totalWords) * 100) : 0;

  const weakWords = Object.entries(progress.incorrectWords)
    .filter(([_, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft size={20} /> Back
        </button>
        <h2 className="text-2xl font-bold text-slate-800">My Progress</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center gap-2">
          <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center">
            <Trophy size={32} />
          </div>
          <div className="text-3xl font-black text-slate-800">{learnedCount}</div>
          <div className="text-slate-500 font-medium">Words Learned</div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center gap-2">
          <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center">
            <Star size={32} className="fill-yellow-500" />
          </div>
          <div className="text-3xl font-black text-slate-800">{progress.stars}</div>
          <div className="text-slate-500 font-medium">Stars Earned</div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center gap-2">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
            <CheckCircle2 size={32} />
          </div>
          <div className="text-3xl font-black text-slate-800">{accuracy}%</div>
          <div className="text-slate-500 font-medium">Overall Accuracy</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <RotateCcw size={20} className="text-orange-500" /> Needs Practice
          </h3>
          {weakWords.length > 0 ? (
            <div className="space-y-3">
              {weakWords.map(([word, count]) => (
                <div key={word} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <span className="font-bold text-slate-700 capitalize">{word}</span>
                  <span className="text-xs font-bold bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
                    {count} mistakes
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-400 text-center py-8">No weak words yet. Keep learning!</p>
          )}
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Mic2 size={20} className="text-indigo-500" /> Best Pronunciation
          </h3>
          <div className="space-y-3">
            {Object.entries(progress.pronunciationScores)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 5)
              .map(([word, score]) => (
                <div key={word} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <span className="font-bold text-slate-700 capitalize">{word}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500" style={{ width: `${score}%` }} />
                    </div>
                    <span className="text-xs font-bold text-indigo-600">{score}%</span>
                  </div>
                </div>
              ))}
            {Object.keys(progress.pronunciationScores).length === 0 && (
              <p className="text-slate-400 text-center py-8">No scores yet. Start speaking!</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
