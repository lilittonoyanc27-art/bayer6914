import { useState, useEffect, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  HelpCircle, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  Sparkles, 
  Info, 
  Languages, 
  RotateCcw,
  BookMarked,
  ArrowRight,
  Smile,
  Check,
  Award
} from "lucide-react";
import { interactiveTextsData } from "./data";
import { InteractiveText, Sentence, QuizQuestion } from "./types";

export default function App() {
  const [activeTextId, setActiveTextId] = useState<number>(1);
  const [selectedSentenceId, setSelectedSentenceId] = useState<number | null>(null);
  
  // Quiz states
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedAnswerIdx, setSelectedAnswerIdx] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [showQuestionTranslation, setShowQuestionTranslation] = useState<boolean>(false);
  const [showExplanationTranslation, setShowExplanationTranslation] = useState<boolean>(false);

  // General controls
  const [readingMode, setReadingMode] = useState<"interactive" | "parallel">("interactive");
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [supportedVoices, setSupportedVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>("");

  const activeText = interactiveTextsData.find(t => t.id === activeTextId) || interactiveTextsData[0];

  // Initialize Speech Synthesis Voices
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        const spanishVoices = voices.filter(v => v.lang.startsWith("es"));
        setSupportedVoices(spanishVoices);
        if (spanishVoices.length > 0) {
          // Default to first Spanish voice or Google voice if available
          const googleVoice = spanishVoices.find(v => v.name.includes("Google"));
          setSelectedVoiceName(googleVoice ? googleVoice.name : spanishVoices[0].name);
        }
      };
      
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  // Text Selection Reset Helper
  const handleTextChange = (id: number) => {
    setActiveTextId(id);
    setSelectedSentenceId(null);
    resetQuiz();
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedAnswerIdx(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setQuizCompleted(false);
    setShowQuestionTranslation(false);
    setShowExplanationTranslation(false);
  };

  // TTS Speaker
  const speakSpanish = (text: string, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    if (isMuted || typeof window === "undefined" || !window.speechSynthesis) return;

    window.speechSynthesis.cancel(); // Stop any currently running speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.rate = speechRate;

    if (selectedVoiceName) {
      const voice = supportedVoices.find(v => v.name === selectedVoiceName);
      if (voice) {
        utterance.voice = voice;
      }
    }

    window.speechSynthesis.speak(utterance);
  };

  const handleSentenceClick = (sentenceId: number, textEs: string) => {
    if (selectedSentenceId === sentenceId) {
      // Toggle off if clicked again
      setSelectedSentenceId(null);
    } else {
      setSelectedSentenceId(sentenceId);
      speakSpanish(textEs);
    }
  };

  const handleAnswerSelect = (optionIdx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswerIdx(optionIdx);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswerIdx === null || isAnswerSubmitted) return;
    
    const currentQuestion = activeText.quiz[currentQuestionIdx];
    const isCorrect = selectedAnswerIdx === currentQuestion.correctAnswerIdx;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setIsAnswerSubmitted(true);
  };

  const handleNextQuestion = () => {
    const nextIdx = currentQuestionIdx + 1;
    if (nextIdx < activeText.quiz.length) {
      setCurrentQuestionIdx(nextIdx);
      setSelectedAnswerIdx(null);
      setIsAnswerSubmitted(false);
      setShowQuestionTranslation(false);
      setShowExplanationTranslation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFFDF9] via-[#FAF6EE] to-[#EFEAE2] text-[#1A1A1A] font-sans antialiased selection:bg-[#FF4E00]/20 selection:text-[#FF4E00] relative overflow-hidden">
      {/* Exquisite ambient background orbs */}
      <div className="absolute top-[5%] left-[-15%] w-[550px] h-[550px] rounded-full bg-[#FF4E00]/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[35%] right-[-15%] w-[650px] h-[650px] rounded-full bg-amber-200/10 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-rose-200/10 blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[2%] right-[5%] w-[600px] h-[600px] rounded-full bg-orange-100/15 blur-[140px] pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Upper Branding Header Banner */}
        <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-md border-b border-[#D1CEC7] shadow-2xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Editorial Initials Circle */}
            <div className="w-10 h-10 bg-[#FF4E00] flex items-center justify-center rounded-full text-white font-serif font-bold italic tracking-tighter shadow-md shrink-0">
              LE
            </div>
            <div>
              <h1 className="text-xl font-serif italic tracking-tight text-[#1A1A1A] flex flex-wrap items-baseline gap-2">
                <span>Lingua Española</span>
                <span className="text-[#7C7974] font-sans not-italic text-sm font-semibold uppercase tracking-widest">
                  / Իսպաներենի Ընթերցարան
                </span>
              </h1>
              <p className="text-2xs text-[#7C7974] font-bold uppercase tracking-widest mt-0.5">Ինտերակտիվ տեքստեր և թարգմանություններ • Interactive ES ↔ AM Reader</p>
            </div>
          </div>

          {/* Quick Speech & Sound Utilities */}
          <div className="flex items-center gap-3 bg-[#F2F0EB] p-1.5 rounded-lg border border-[#D1CEC7]">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`p-2 rounded-md transition-all flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                isMuted 
                  ? "bg-rose-100 text-rose-700 hover:bg-rose-200" 
                  : "bg-white text-[#1A1A1A] border border-[#D1CEC7] shadow-2xs hover:bg-[#FAF9F6]"
              }`}
              title={isMuted ? "Միացնել ձայնը" : "Անջատել ձայնը"}
              id="mute-button"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span className="sr-only sm:not-sr-only text-[10px] tracking-widest">
                {isMuted ? "Mutado" : "Sonar"}
              </span>
            </button>

            {/* Speech Rate Selector */}
            <div className="hidden md:flex items-center gap-1 px-1 border-l border-[#D1CEC7] pl-2">
              <span className="text-[10px] text-[#7C7974] uppercase font-bold tracking-widest">Արագություն:</span>
              <select
                value={speechRate}
                onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                className="text-xs bg-white border border-[#D1CEC7] rounded px-1.5 py-0.5 font-serif font-semibold text-[#1A1A1A] focus:outline-hidden cursor-pointer"
                id="speech-rate-select"
              >
                <option value="0.75">0.75x</option>
                <option value="1.0">1.0x (Normal)</option>
                <option value="1.2">1.2x</option>
              </select>
            </div>

            {supportedVoices.length > 0 && (
              <div className="hidden lg:flex items-center gap-1 pr-1 border-l border-[#D1CEC7] pl-2">
                <span className="text-[10px] text-[#7C7974] uppercase font-bold tracking-widest">Ձայն:</span>
                <select
                  value={selectedVoiceName}
                  onChange={(e) => setSelectedVoiceName(e.target.value)}
                  className="text-xs bg-white border border-[#D1CEC7] rounded max-w-[120px] truncate px-1 py-0.5 text-[#1A1A1A] focus:outline-hidden cursor-pointer"
                  id="voice-select"
                >
                  {supportedVoices.map(v => (
                    <option key={v.name} value={v.name}>
                      {v.name.replace("Microsoft", "").replace("Google", "").trim()}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 lg:py-10">
        
        {/* Editorial Title banner */}
        <div className="mb-10 text-center space-y-3">
          <span className="inline-block text-[11px] font-extrabold text-[#FF4E00] uppercase tracking-[0.3em] pb-1 border-b border-[#FF4E00]">
            Método Lectura Interactiva
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif italic font-normal tracking-tight text-[#1A1A1A]">
            Սովորենք Իսպաներեն Ինտերակտիվ Եղանակով
          </h2>
          <p className="text-sm text-[#7C7974] max-w-2xl mx-auto font-serif italic mt-2">
            «Կտտացրե՛ք յուրաքանչյուր նախադասության վրա՝ լսելու արտասանությունը և տեսնելու հայերեն թարգմանությունը։»
          </p>
        </div>

        {/* Elegant Editorial Book Tab Bar */}
        <div className="border-b border-[#D1CEC7] mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <nav className="flex flex-wrap gap-8 w-full sm:w-auto" aria-label="Tabs">
            {interactiveTextsData.map((text) => {
              const isSelected = text.id === activeTextId;
              return (
                <button
                  key={text.id}
                  onClick={() => handleTextChange(text.id)}
                  className={`relative pb-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "text-[#FF4E00] font-serif italic font-semibold text-lg"
                      : "text-[#7C7974] hover:text-[#1A1A1A] font-sans uppercase tracking-[0.15em] text-xs font-bold pt-1"
                  }`}
                  id={`text-tab-${text.id}`}
                >
                  {text.titleEs.split(" — ")[1] || text.titleEs}
                  {isSelected && (
                    <motion.div 
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF4E00]" 
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick instructions indicator */}
          <div className="hidden sm:flex items-center gap-1.5 text-2xs font-extrabold text-[#7C7974] uppercase tracking-wider pb-3">
            <span>Մակարդակ` A1 / Սկսնակ</span>
          </div>
        </div>

        {/* Two Columns: 1. Main Text Reading Panel 2. Quiz and Vocabulary Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT COLUMN: ACTIVE INTERACTIVE READER */}
          <div className="col-span-1 lg:col-span-7 bg-white rounded-lg border border-[#D1CEC7] shadow-2xs overflow-hidden">
            {/* Reader Header Controls */}
            <div className="p-5 border-b border-[#D1CEC7] bg-[#F2F0EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#FF4E00]" />
                <h3 className="font-serif italic font-bold text-lg text-[#1A1A1A]">Ընթերցանության Սրահ</h3>
              </div>
              
              {/* Reading mode toggles */}
              <div className="flex bg-[#D1CEC7]/40 p-0.5 rounded text-xs font-bold uppercase tracking-wider self-start sm:self-auto">
                <button
                  onClick={() => setReadingMode("interactive")}
                  className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
                    readingMode === "interactive"
                      ? "bg-[#1A1A1A] text-white shadow-xs"
                      : "text-[#7C7974] hover:text-[#1A1A1A]"
                  }`}
                  id="mode-interactive-btn"
                >
                  Ինտերակտիվ
                </button>
                <button
                  onClick={() => setReadingMode("parallel")}
                  className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
                    readingMode === "parallel"
                      ? "bg-[#1A1A1A] text-white shadow-xs"
                      : "text-[#7C7974] hover:text-[#1A1A1A]"
                  }`}
                  id="mode-parallel-btn"
                >
                  Երկլեզու
                </button>
              </div>
            </div>

            {/* Active Text Information Header */}
            <div className="p-8 border-b border-[#D1CEC7] bg-[#FAF9F6]/55">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold text-[#FF4E00] uppercase tracking-[0.25em]">
                  Texto {activeText.id}
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif italic font-normal tracking-tight text-[#1A1A1A]">
                  {activeText.titleEs}
                </h2>
                <h4 className="text-sm font-semibold text-[#7C7974] uppercase tracking-wider mt-1">
                  {activeText.titleHy}
                </h4>
              </div>
              
              <div className="mt-5 p-4 bg-white rounded-lg border border-[#D1CEC7] flex gap-3 items-start">
                <Info className="w-4 h-4 text-[#FF4E00] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-[9px] text-[#7C7974] font-extrabold uppercase tracking-widest">Նկարագրություն • Descripción</p>
                  <p className="text-xs text-[#1A1A1A] font-serif italic">{activeText.descriptionEs}</p>
                  <p className="text-xs text-[#7C7974] font-medium leading-relaxed">{activeText.descriptionHy}</p>
                </div>
              </div>
            </div>

            {/* Reading Content Rendering Box (Elegant paper margins layout) */}
            <div className="p-8 sm:p-10">
              {readingMode === "interactive" ? (
                // MODE: Interactive click-to-expose translation
                <div className="space-y-6">
                  <div className="p-3 bg-[#FAF9F6] border border-[#D1CEC7] rounded text-2xs text-[#7C7974] font-bold uppercase tracking-wider flex items-center justify-between">
                    <span>💡 Կտտացրե՛ք նախադասություններին` թարգմանելու համար</span>
                    <button 
                      onClick={() => setSelectedSentenceId(null)} 
                      className="text-[#FF4E00] hover:underline"
                    >
                      Մաքրել
                    </button>
                  </div>
                  
                  <div className="leading-relaxed text-xl sm:text-2xl text-[#1A1A1A] space-y-5">
                    {activeText.sentences.map((sentence) => {
                      const isOpen = selectedSentenceId === sentence.id;
                      return (
                        <div 
                          key={sentence.id} 
                          className={`w-full transition-all duration-200 border-b border-dashed pb-5 cursor-pointer group select-text ${
                            isOpen 
                              ? "bg-[#F2F0EB]/60 px-5 py-4 border-[#FF4E00] rounded-lg border-b-0 my-2 shadow-2xs" 
                              : "border-[#D1CEC7] hover:bg-[#F2F0EB]/20 hover:border-[#1A1A1A]"
                          }`}
                          onClick={() => handleSentenceClick(sentence.id, sentence.es)}
                          id={`sentence-${sentence.id}`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <span className="text-[#1A1A1A] font-sans font-bold text-xl sm:text-2xl tracking-normal leading-relaxed pr-6 group-hover:text-[#FF4E00] transition-colors">
                              {sentence.es}
                            </span>
                            
                            <button
                              onClick={(e) => speakSpanish(sentence.es, e)}
                              className={`p-2 rounded-full shrink-0 transition-colors ${
                                isOpen ? "bg-[#FF4E00]/10 text-[#FF4E00]" : "bg-slate-100 text-slate-400 hover:bg-[#D1CEC7]/70 hover:text-[#1A1A1A]"
                              }`}
                              title="Escuchar audio"
                            >
                              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
                            </button>
                          </div>

                          {/* Armenian Translation Block inside the block */}
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1, marginTop: 12 }}
                                exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                transition={{ duration: 0.18 }}
                                className="overflow-hidden"
                              >
                                <div className="pt-4 border-t border-[#D1CEC7] text-[#3A3935] font-sans font-medium text-base sm:text-lg leading-relaxed">
                                  {sentence.hy}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                // MODE: Parallel column View
                <div className="space-y-6">
                  <div className="p-3 bg-[#FAF9F6] border border-[#D1CEC7] rounded text-2xs text-[#7C7974] font-bold uppercase tracking-wider">
                    <span>📚 Երկլեզու զուգահեռ տարբերակ (Spanish / Armenian)</span>
                  </div>
                  
                  <div className="space-y-px bg-[#D1CEC7]">
                    {activeText.sentences.map((sentence) => (
                      <div 
                        key={sentence.id} 
                        className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-white hover:bg-[#FAF9F6] transition-colors group select-text"
                      >
                        {/* Spanish Part */}
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[9px] text-[#FF4E00] font-black uppercase tracking-widest font-sans">ES</span>
                            <button
                              onClick={() => speakSpanish(sentence.es)}
                              className="p-1.5 rounded-full bg-slate-100 text-slate-400 hover:bg-[#D1CEC7] hover:text-[#1A1A1A] transition-colors opacity-0 group-hover:opacity-100"
                              title="Escuchar"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[#1A1A1A] font-sans font-bold text-lg sm:text-xl leading-relaxed">
                            {sentence.es}
                          </p>
                        </div>

                        {/* Armenian Part */}
                        <div className="pt-4 md:pt-0 md:pl-6 border-t md:border-t-0 md:border-l border-[#D1CEC7] space-y-2">
                          <div className="text-[9px] text-[#7C7974] font-black uppercase tracking-widest font-sans">AM</div>
                          <p className="text-[#2F2E2A] text-base sm:text-lg leading-relaxed font-sans font-medium">
                            {sentence.hy}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Quick-Tips Panel */}
            <div className="bg-[#F2F0EB] p-6 border-t border-[#D1CEC7] flex items-start gap-4">
              <div className="p-2 bg-white border border-[#D1CEC7] rounded-full text-[#FF4E00] shrink-0">
                <BookMarked className="w-4 h-4" />
              </div>
              <div className="text-xs space-y-1">
                <p className="font-serif italic font-bold text-[#1A1A1A] text-sm">Ինչպես արդյունավետ սովորել</p>
                <p className="text-[#7C7974] leading-relaxed">
                  Կարդացե՛ք նախադասությունը բարձրաձայն, սեղմե՛ք ձայնագրիչի կոճակը՝ ճիշտ արտասանությունը լսելու համար, համեմատե՛ք հայերեն թարգմանության հետ և փորձե՛ք անգիր հիշել նոր բառերը։
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: QUIZ UNIT */}
          <div className="col-span-1 lg:col-span-5 space-y-8">
            
            {/* 1. INTERACTIVE BILINGUAL QUIZ CARD */}
            <div className="bg-[#F2F0EB] rounded-lg border border-[#D1CEC7] p-6 relative overflow-hidden">
              
              {/* Quiz Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#D1CEC7]">
                <div className="flex items-center gap-2">
                  <span className="p-1 px-1.5 bg-[#FF4E00] text-white rounded font-serif italic text-xs">
                    Q
                  </span>
                  <div>
                    <h3 className="font-extrabold text-[#1A1A1A] tracking-wider text-[11px] uppercase">Գիտելիքների ստուգում</h3>
                    <p className="text-[9px] text-[#7C7974] font-extrabold uppercase tracking-widest">Cuestionario Diario</p>
                  </div>
                </div>
                
                {/* Score badge / State */}
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#7C7974]">
                  Pregunta {currentQuestionIdx + 1} de {activeText.quiz.length}
                </span>
              </div>

              {/* QUIZ BODY */}
              {!quizCompleted ? (
                <div className="space-y-6">
                  
                  {/* Current Question Block */}
                  <div className="space-y-3">
                    <span className="text-[9px] font-extrabold text-[#FF4E00] uppercase tracking-widest">
                      Pregunta {currentQuestionIdx + 1}
                    </span>
                    
                    {/* Spanish Question */}
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => speakSpanish(activeText.quiz[currentQuestionIdx].questionEs)}
                        className="p-1.5 bg-white border border-[#D1CEC7] text-[#1A1A1A] hover:text-[#FF4E00] hover:border-[#FF4E00] rounded-md shrink-0 mt-0.5 transition-colors cursor-pointer"
                        title="Escuchar pregunta"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <h4 className="font-serif italic font-medium text-[#1A1A1A] text-lg leading-snug">
                        {activeText.quiz[currentQuestionIdx].questionEs}
                      </h4>
                    </div>

                    {/* Armenian Translation of Question */}
                    <div className="mt-2">
                      {showQuestionTranslation ? (
                        <div className="p-3 bg-white rounded border border-[#D1CEC7] text-[#1A1A1A] text-sm leading-normal font-medium">
                          <span className="text-[9px] bg-[#7C7974]/15 text-[#1A1A1A] px-1 rounded shrink-0 uppercase tracking-wider font-extrabold mr-1.5">AM</span>
                          {activeText.quiz[currentQuestionIdx].questionHy}
                        </div>
                      ) : (
                        <button
                          onClick={() => setShowQuestionTranslation(true)}
                          className="text-xs text-[#FF4E00] hover:underline flex items-center gap-1 font-bold tracking-wide italic cursor-pointer font-serif"
                          id="show-question-translation"
                        >
                          <Languages className="w-3.5 h-3.5" />
                          <span>Թարգմանել հարցը հայերեն</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Options List */}
                  <div className="space-y-3">
                    <span className="text-[9px] font-black uppercase text-[#7C7974] tracking-wider block">
                      Selecciona una opción:
                    </span>

                    <div className="grid grid-cols-1 gap-3">
                      {activeText.quiz[currentQuestionIdx].options.map((option, idx) => {
                        const isSelected = selectedAnswerIdx === idx;
                        const isCorrect = idx === activeText.quiz[currentQuestionIdx].correctAnswerIdx;
                        
                        let btnStyle = "bg-white border-[#D1CEC7] hover:bg-[#FAF9F6] text-[#1A1A1A]";
                        if (isAnswerSubmitted) {
                          if (isCorrect) {
                            btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-950";
                          } else if (isSelected) {
                            btnStyle = "bg-rose-50 border-rose-400 text-rose-950";
                          } else {
                            btnStyle = "bg-white/40 border-[#D1CEC7]/50 text-[#7C7974] opacity-50";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-[#FAF9F6] border-[#FF4E00] text-[#1A1A1A] ring-1 ring-[#FF4E00]";
                        }

                        return (
                          <button
                            key={idx}
                            onClick={() => handleAnswerSelect(idx)}
                            disabled={isAnswerSubmitted}
                            className={`w-full text-left p-4 rounded-lg border transition-all flex items-center justify-between gap-3 font-medium text-sm ${btnStyle} ${!isAnswerSubmitted ? "cursor-pointer" : ""}`}
                            id={`option-${idx}`}
                          >
                            <div className="space-y-1">
                              {/* Spanish Option */}
                              <div className="flex items-center gap-2 leading-snug">
                                <span className={`inline-flex w-5 h-5 items-center justify-center rounded-sm text-3xs font-bold shrink-0 ${
                                  isSelected ? "bg-[#FF4E00] text-white" : "bg-[#FAF9F6] text-[#7C7974] border border-[#D1CEC7]"
                                }`}>
                                  {String.fromCharCode(65 + idx)}
                                </span>
                                <span className="font-serif italic font-semibold">{option}</span>
                              </div>

                              {/* Armenian Option Translation */}
                              {(showQuestionTranslation || isAnswerSubmitted) && (
                                <p className="text-2xs text-[#7C7974] pl-7 font-sans leading-normal">
                                  {activeText.quiz[currentQuestionIdx].optionsHy[idx]}
                                </p>
                              )}
                            </div>

                            {/* Verification Icon Feedback */}
                            {isAnswerSubmitted && (
                              <div className="shrink-0">
                                {isCorrect ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-600 animate-pulse" />
                                ) : isSelected ? (
                                  <XCircle className="w-5 h-5 text-rose-600" />
                                ) : null}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Submission and Progressive Actions Button Bar */}
                  <div className="pt-4 border-t border-[#D1CEC7] flex items-center justify-between gap-4">
                    {!isAnswerSubmitted ? (
                      <button
                        onClick={handleSubmitAnswer}
                        disabled={selectedAnswerIdx === null}
                        className={`w-full py-3 px-4 rounded-lg font-bold text-xs uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-2 border ${
                          selectedAnswerIdx !== null
                            ? "bg-[#1A1A1A] text-white border-transparent cursor-pointer hover:bg-[#FF4E00]"
                            : "bg-white text-[#7C7974] border-[#D1CEC7] cursor-not-allowed"
                        }`}
                        id="submit-answer-btn"
                      >
                        <span>Պատասխանել / Confirmar</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <div className="w-full space-y-4">
                        {/* Explanation Area */}
                        <div className="p-4 bg-white rounded-lg border border-[#D1CEC7] text-xs text-[#1A1A1A] space-y-2.5">
                          <div className="font-extrabold text-[#1A1A1A] uppercase tracking-wider flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4E00]"></span>
                            <span>Explicación / Բացատրություն</span>
                          </div>
                          
                          {/* Spanish Explanation */}
                          <p className="italic leading-relaxed text-[#1A1A1A] font-serif">
                            "{activeText.quiz[currentQuestionIdx].explanationEs}"
                          </p>

                          {/* Armenian Explanation */}
                          {showExplanationTranslation ? (
                            <p className="pt-2.5 border-t border-[#D1CEC7] text-[#7C7974] font-sans leading-relaxed font-semibold">
                              {activeText.quiz[currentQuestionIdx].explanationHy}
                            </p>
                          ) : (
                            <button
                              onClick={() => setShowExplanationTranslation(true)}
                              className="text-[10px] text-[#FF4E00] font-bold hover:underline block cursor-pointer uppercase tracking-widest mt-1"
                              id="show-explanation-translation"
                            >
                              Թարգմանել բացատրությունը
                            </button>
                          )}
                        </div>

                        {/* Continue Button */}
                        <button
                          onClick={handleNextQuestion}
                          className="w-full py-3.5 px-4 bg-[#FF4E00] text-white rounded-lg font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#1A1A1A] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                          id="next-question-btn"
                        >
                          <span>{currentQuestionIdx + 1 === activeText.quiz.length ? "Ավարտել" : "Siguiente pregunta"}</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                // QUIZ COMPLETED CONGRATULATIONS PANEL
                <div className="text-center py-6 space-y-6">
                  <div className="inline-flex p-4 bg-white border border-[#D1CEC7] text-[#FF4E00] rounded-full relative shadow-xs">
                    <Award className="w-10 h-10" />
                    <span className="absolute -top-1 -right-1 text-base">✨</span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xl font-serif italic text-[#1A1A1A]">Գիտելիքների ստուգումն ավարտվեց:</h4>
                    <p className="text-[9px] uppercase font-extrabold text-[#7C7974] tracking-widest">
                      Արդյունք / Resultado final
                    </p>
                    
                    {/* Dynamic Score Display */}
                    <div className="text-4xl font-serif italic text-[#FF4E00] tracking-tight my-2">
                      {score} / {activeText.quiz.length}
                    </div>

                    <p className="text-xs font-serif italic text-[#7C7974] max-w-xs mx-auto leading-relaxed">
                      {score === activeText.quiz.length 
                        ? "Գերազանց է։ Դուք հիանալի հասկացաք տեքստը։ ¡Excelente trabajo!"
                        : score >= 3 
                        ? "Լավ արդյունք է։ Մի քիչ էլ կրկնեք և կստանաք առավելագույն միավորը։ ¡Buen intento!"
                        : "Փորձե՛ք նորից կարդալ տեքստը և պատասխանել հարցերին։ ¡No te rindas!"}
                    </p>
                  </div>

                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={resetQuiz}
                      className="py-2.5 px-4 bg-white border border-[#D1CEC7] hover:bg-slate-50 text-[#1A1A1A] rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
                      id="restart-quiz-btn"
                    >
                      <RotateCcw className="w-4 h-4 text-[#FF4E00]" />
                      <span>Փորձել նորից</span>
                    </button>

                    <button
                      onClick={() => {
                        const nextId = activeTextId < 3 ? activeTextId + 1 : 1;
                        handleTextChange(nextId);
                      }}
                      className="py-2.5 px-4 bg-[#1A1A1A] text-white hover:bg-[#FF4E00] rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
                      id="next-text-btn"
                    >
                      <span>Մյուս տեքստը</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 2. DYNAMIC BILINGUAL DICTIONARY KEYWORDS */}
            <div className="bg-[#1A1A1A] text-white rounded-lg p-6 shadow-md border border-neutral-800 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-neutral-800">
                <span className="p-1 px-[7px] bg-[#FF4E00] text-xs font-bold tracking-widest font-mono uppercase rounded-sm text-white">Vocabulario</span>
                <h4 className="font-serif italic text-base text-white">
                  Առանցքային բառապաշար
                </h4>
              </div>

              {/* Hardcoded contextual key vocabulary for active text */}
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
                {activeTextId === 1 && (
                  <>
                    <VocabularyRow es="Este verano" hy="Այս ամառ" />
                    <VocabularyRow es="Viajar con mi familia" hy="Ճանապարհորդել ընտանիքիս հետ" />
                    <VocabularyRow es="Aeropuerto en taxi" hy="Օդանավակայան տաքսիով" />
                    <VocabularyRow es="Una maleta grande" hy="Մեծ ճամպրուկ" />
                    <VocabularyRow es="Pasaporte y documentación" hy="Անձնագիր և փաստաթղթեր" />
                    <VocabularyRow es="Vuelo por la mañana" hy="Թռիչք առավոտյան" />
                    <VocabularyRow es="Cansada" hy="Հոգնած (իգական սեռ)" />
                    <VocabularyRow es="Al lado de" hy="Կողքին" />
                    <VocabularyRow es="Cenamos en un restaurante" hy="Ընթրում ենք ռեստորանում" />
                    <VocabularyRow es="Postre" hy="Աղանդեր" />
                  </>
                )}
                {activeTextId === 2 && (
                  <>
                    <VocabularyRow es="Levanto temprano" hy="Արթնանում եմ շուտ" />
                    <VocabularyRow es="Ducho / Visto" hy="Լոգանք եմ ընդունում / Հագնվում եմ" />
                    <VocabularyRow es="Suelo desayunar" hy="Սովորաբար նախաճաշում եմ" />
                    <VocabularyRow es="Tostadas con mermelada" hy="Տոստեր մուրաբայով" />
                    <VocabularyRow es="Preparo mi mochila" hy="Պատրաստում եմ պայուսակս" />
                    <VocabularyRow es="A pie / Cerca de casa" hy="Ոտքով / Տան մոտ" />
                    <VocabularyRow es="Compañeros" hy="Դասընկերներ" />
                    <VocabularyRow es="Deberes" hy="Տնային աշխատանքներ" />
                    <VocabularyRow es="Gimnasio" hy="Մարզասրահ" />
                    <VocabularyRow es="Acuesto a las once" hy="Քնում եմ ժամը տասնմեկին" />
                  </>
                )}
                {activeTextId === 3 && (
                  <>
                    <VocabularyRow es="Quedo con mi amiga" hy="Պայմանավորվում եմ հանդիպել ընկերուհուս հետ" />
                    <VocabularyRow es="Supermercado" hy="Սուպերմարկետ" />
                    <VocabularyRow es="Botella de agua sin gas" hy="Մի շիշ ոչ գազավորված ջուր" />
                    <VocabularyRow es="De compras" hy="Շոփինգ / Գնումների" />
                    <VocabularyRow es="Camiseta barata" hy="Էժան շապիկ" />
                    <VocabularyRow es="Chaqueta cara" hy="Թանկ բաճկոն" />
                    <VocabularyRow es="Me queda bien" hy="Ինձ լավ է լինում (սազում է)" />
                    <VocabularyRow es="Cantante de guitarra" hy="Կիթառով երգիչ" />
                    <VocabularyRow es="Zumo de naranja" hy="Նարնջի հյութ" />
                    <VocabularyRow es="Planes para el año que viene" hy="Պլաններ հաջորդ տարվա համար" />
                  </>
                )}
              </div>
              
              <div className="pt-2 text-[10px] text-neutral-400 font-serif italic">
                * Բառերը վերցված են ուղղակիորեն տեքստից՝ ավելի արագ սովորելու համար։
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* Elegant Professional Footer */}
      <footer className="mt-20 border-t border-[#D1CEC7] bg-white py-12 text-center">
        <div className="max-w-6xl mx-auto px-4 space-y-4">
          <p className="text-xs text-[#7C7974] font-medium tracking-wide">
            Իսպաներենի Ինտերակտիվ Ընթերցարան — Պատրաստված է սիրով հայ ուսանողների համար։
          </p>
          <div className="flex justify-center gap-4 text-[10px] font-bold text-[#7C7974] uppercase tracking-[0.25em]">
            <span>Para Estudiantes de Idiomas</span>
            <span>•</span>
            <span>ES ↔ AM</span>
            <span>•</span>
            <span>2026</span>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}

// Micro UI component for vocabulary terms
function VocabularyRow({ es, hy }: { es: string; hy: string }) {
  return (
    <div className="flex items-start justify-between py-3 border-b border-neutral-800 text-sm sm:text-base gap-3 font-sans">
      <span className="font-sans font-bold text-[#FF4E00] shrink-0 select-text">{es}</span>
      <span className="text-neutral-200 font-sans text-right font-medium select-text">{hy}</span>
    </div>
  );
}

