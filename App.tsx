
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Award,
  CalendarDays,
  ListFilter,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Mail,
  Zap,
  Star,
  RefreshCw,
  BrainCircuit,
  Loader2,
  TrendingUp,
  Target as TargetIcon,
  Flame,
  AlertTriangle,
  ArrowUpRight,
  XCircle,
  TrendingUp as TrendIcon,
  GraduationCap,
  Trophy,
  BarChart3,
  PlusCircle,
  Component,
  Info,
  ChevronDown,
  Circle,
  History
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { DEPARTMENTS, GRADING_SCALE } from './constants';
import { YEAR_1_COMMON, DEPT_SPECIFIC } from './data/courses';
import { Grade, Course } from './types';
import { GoogleGenAI, Type } from "@google/genai";


interface AnalysisData {
  predictedGpa: string;
  onTrackFor: string;
  highestPotentialClass: string;
  strategy: string;
  strength: string;
  weakness: string;
  criticalWarning: string | null;
  interpretation: string;
  decisionLogic: string;
  scenarios: {
    label: string;
    gpa: string;
    description: string;
  }[];
  timestamp: number;
  isFallback?: boolean;
}

const App: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<string>('');
  const [selectedSpec, setSelectedSpec] = useState<string>('');
  const [userCourses, setUserCourses] = useState<Course[]>([]);
  const [activeYears, setActiveYears] = useState<number[]>([]);
  const [showFloating, setShowFloating] = useState(false);
  const [isDeptOpen, setIsDeptOpen] = useState(false);
  
  // Analysis & Cache States
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [lastAnalyzedSnapshot, setLastAnalyzedSnapshot] = useState<string>('');

  const gradesCache = useRef<Record<string, Grade>>({});
  const currentDept = useMemo(() => DEPARTMENTS.find(d => d.id === selectedDept), [selectedDept]);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloating(window.scrollY > 150);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (userCourses.length > 0) {
      userCourses.forEach(c => { if (c.grade) gradesCache.current[c.code] = c.grade; });
    }
  }, [userCourses]);

  useEffect(() => {
    if (!selectedDept || activeYears.length === 0) {
      setUserCourses([]);
      return;
    }
    const newCourseList: Course[] = [];
    activeYears.forEach(year => {
      let yearCourses: Course[] = [];
      if (year === 1) {
        const variant = selectedDept === 'pub' ? 'pub' : 
                        selectedDept === 'com' ? 'com' : 
                        selectedDept === 'emv' ? 'emv' : 
                        selectedDept === 'itc' ? 'itc' : 'common';
        yearCourses = YEAR_1_COMMON.filter(c => {
          if (c.variant === 'common') {
            if (variant === 'pub' && (c.code === 'PUB 1270' || c.code === 'LAW 1270')) return false;
            if (variant === 'com' && (c.code === 'BEC 1370' || c.code === 'ACC 1370')) return false;
            return true;
          }
          return c.variant === variant;
        });
      } else {
        yearCourses = (DEPT_SPECIFIC[selectedDept] || []).filter(c => {
          if (c.year !== year) return false;
          if (c.specialization && c.specialization !== selectedSpec) return false;
          return true;
        });
      }
      yearCourses.forEach(c => {
        newCourseList.push({ ...c, grade: gradesCache.current[c.code] || undefined });
      });
    });
    setUserCourses(newCourseList);
  }, [selectedDept, selectedSpec, activeYears]);

  const stats = useMemo(() => {
    const graded = userCourses.filter(c => c.grade && c.grade !== 'AB');
    const totalCredits = graded.reduce((sum, c) => sum + c.credits, 0);
    const weightedPoints = graded.reduce((sum, c) => sum + (c.credits * (GRADING_SCALE[c.grade!] || 0)), 0);
    
    const gpaRaw = totalCredits > 0 ? weightedPoints / totalCredits : 0;
    const gpa = totalCredits > 0 ? (Math.floor(gpaRaw * 100) / 100).toFixed(2) : "0.00";
    const gpaVal = parseFloat(gpa);

    const totalAttemptedCredits = userCourses.reduce((sum, c) => sum + (c.grade ? c.credits : 0), 0);
    const creditsAorBetter = userCourses.filter(c => ['A+', 'A'].includes(c.grade || '')).reduce((sum, c) => sum + c.credits, 0);
    const creditsAminusOrBetter = userCourses.filter(c => ['A+', 'A', 'A-'].includes(c.grade || '')).reduce((sum, c) => sum + c.credits, 0);
    const creditsBplusOrBetter = userCourses.filter(c => ['A+', 'A', 'A-', 'B+'].includes(c.grade || '')).reduce((sum, c) => sum + c.credits, 0);
    
    const countBelowC = userCourses.filter(c => c.grade && ['C-', 'D+', 'D', 'E'].includes(c.grade)).length;
    const countPoor = userCourses.filter(c => c.grade && ['C-', 'D+'].includes(c.grade)).length;

    const firstCheck = {
      gpa: gpaVal >= 3.70,
      distribution: creditsAorBetter >= (totalAttemptedCredits / 2),
      constraints: countBelowC === 0,
      eligible: gpaVal >= 3.70 && creditsAorBetter >= (totalAttemptedCredits / 2) && countBelowC === 0 && totalAttemptedCredits > 0,
      disqualified: countBelowC > 0
    };

    const upperCheck = {
      gpa: gpaVal >= 3.30,
      distribution: creditsAminusOrBetter >= (totalAttemptedCredits / 2),
      constraints: countPoor <= 2,
      eligible: gpaVal >= 3.30 && creditsAminusOrBetter >= (totalAttemptedCredits / 2) && countPoor <= 2 && totalAttemptedCredits > 0,
      disqualified: countPoor > 2
    };

    const lowerCheck = {
      gpa: gpaVal >= 3.00,
      distribution: creditsBplusOrBetter >= (totalAttemptedCredits / 2),
      constraints: countPoor <= 2,
      eligible: gpaVal >= 3.00 && creditsBplusOrBetter >= (totalAttemptedCredits / 2) && countPoor <= 2 && totalAttemptedCredits > 0,
      disqualified: countPoor > 2
    };

    let classStatus = totalAttemptedCredits > 0 ? "General Standing" : "NO DATA";
    if (firstCheck.eligible) classStatus = "First Class Honours";
    else if (upperCheck.eligible) classStatus = "Second Class Upper";
    else if (lowerCheck.eligible) classStatus = "Second Class Lower";
    else if (totalAttemptedCredits > 0 && gpaVal >= 2.00) classStatus = "Pass";

    return { 
      totalCredits, gpa, classStatus, 
      firstCheck, upperCheck, lowerCheck,
      totalAttemptedCredits,
      pA: totalAttemptedCredits > 0 ? (creditsAorBetter / totalAttemptedCredits * 100).toFixed(0) : '0',
      pAm: totalAttemptedCredits > 0 ? (creditsAminusOrBetter / totalAttemptedCredits * 100).toFixed(0) : '0',
      pBp: totalAttemptedCredits > 0 ? (creditsBplusOrBetter / totalAttemptedCredits * 100).toFixed(0) : '0'
    };
  }, [userCourses]);

  // Economic Optimization: Intelligent Dirty Check
  const currentSnapshot = useMemo(() => {
    return JSON.stringify(userCourses.map(c => ({ id: c.id, g: c.grade })));
  }, [userCourses]);

  const isAnalysisDirty = useMemo(() => {
    return currentSnapshot !== lastAnalyzedSnapshot;
  }, [currentSnapshot, lastAnalyzedSnapshot]);

  // Dual-key Gemini API call with automatic failover
  const callGemini = async (apiKey: string, gradeList: string) => {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            predictedGpa: { type: Type.STRING },
            onTrackFor: { type: Type.STRING },
            highestPotentialClass: { type: Type.STRING },
            strategy: { type: Type.STRING },
            strength: { type: Type.STRING },
            weakness: { type: Type.STRING },
            criticalWarning: { type: Type.STRING },
            interpretation: { type: Type.STRING },
            decisionLogic: { type: Type.STRING },
            scenarios: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  gpa: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["label", "gpa", "description"]
              }
            }
          },
          required: ["predictedGpa", "onTrackFor", "highestPotentialClass", "strategy", "strength", "weakness", "interpretation", "decisionLogic", "scenarios"]
        }
      },
      contents: [{ parts: [{ text: `System: Senior Consultant FMSC USJ. 
Context: Prospectus 2025 Rules.
Student Data: Dept:${currentDept?.name}, CurrGPA:${stats.gpa}, Grades:${gradeList}.
Task: Brief analysis. Max accuracy. C- disqualifies First Class.` }] }],
    });
    const text = response.text;
    if (!text) throw new Error("No response from model");
    return JSON.parse(text);
  };

  const generateAnalysis = async () => {
    const graded = userCourses.filter(c => c.grade && c.grade !== 'AB');
    if (graded.length === 0) {
      alert("Please enter some grades first to generate a forecast.");
      return;
    }

    // Economic Optimization: If data hasn't changed, show cached result instantly
    if (!isAnalysisDirty && analysis) {
      setShowAnalysisModal(true);
      return;
    }

    const apiKeys = [
      process.env.GEMINI_API_KEY_1,
      process.env.GEMINI_API_KEY_2
    ].filter(Boolean) as string[];

    if (apiKeys.length === 0) {
      alert("No API keys configured. Please add GEMINI_API_KEY_1 and GEMINI_API_KEY_2 to your .env.local file.");
      return;
    }

    setIsAnalyzing(true);
    setShowAnalysisModal(true);

    try {
      // Token Optimization: Send only essential identifiers to save input costs
      const gradeList = graded.map(c => `${c.code}:${c.grade}`).join('|');

      let data = null;
      let lastError: any = null;

      // Try each API key in sequence — auto-failover on quota/rate errors
      for (let i = 0; i < apiKeys.length; i++) {
        try {
          console.log(`Trying Gemini API Key ${i + 1}...`);
          data = await callGemini(apiKeys[i], gradeList);
          console.log(`Success with API Key ${i + 1}`);
          break; // Success — stop trying
        } catch (err: any) {
          lastError = err;
          const msg = err?.message || '';
          const isRetryableError = msg.includes('429') || msg.includes('400') || msg.includes('quota') || msg.includes('exhausted') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('rate') || msg.includes('API_KEY_INVALID') || msg.includes('INVALID_ARGUMENT');
          console.warn(`API Key ${i + 1} failed: ${msg}`);
          if (isRetryableError && i < apiKeys.length - 1) {
            console.log('Key failed — switching to next key...');
            continue; // Try next key
          }
          throw err; // Non-quota error or last key — propagate
        }
      }

      if (!data) throw lastError || new Error('All API keys failed');
      
      const enrichedData = { ...data, timestamp: Date.now(), isFallback: false };
      setAnalysis(enrichedData);
      setLastAnalyzedSnapshot(currentSnapshot);
    } catch (error: any) {
      console.error('AI Forecast Error (all keys exhausted):', error);
      // Fallback logic remains for UX resilience, but flagged as fallback
      setAnalysis({
        predictedGpa: stats.gpa,
        onTrackFor: stats.classStatus,
        highestPotentialClass: stats.firstCheck.disqualified ? "Second Upper" : "First Class",
        strategy: "Focus on maximizing A grades.",
        strength: "Good in practical subjects.",
        weakness: "Could improve in theory based subjects.",
        criticalWarning: null,
        interpretation: "AI service unavailable — showing estimated projection based on your current grades.",
        decisionLogic: "Local calculation (AI unavailable).",
        scenarios: [
          { label: "Current Pace", gpa: stats.gpa, description: "Maintaining your current average." },
          { label: "Peak Performance", gpa: "3.85", description: "Targeting straight A's." },
          { label: "Threshold", gpa: "2.00", description: "Minimum passing level." }
        ],
        timestamp: Date.now(),
        isFallback: true
      });
      setLastAnalyzedSnapshot(currentSnapshot);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const academicStructure = useMemo(() => {
    const structure: Record<number, Record<number, Course[]>> = {};
    activeYears.forEach(y => { structure[y] = { 1: [], 2: [] }; });
    userCourses.forEach(c => {
      if (structure[c.year] && structure[c.year][c.semester]) structure[c.year][c.semester].push(c);
    });
    return structure;
  }, [userCourses, activeYears]);

  const toggleYear = (year: number) => {
    setActiveYears(prev => prev.includes(year) ? prev.filter(y => y !== year) : [...prev, year].sort());
  };

  const handleGradeChange = (id: string, grade: Grade) => {
    setUserCourses(prev => prev.map(c => id === c.id ? { ...c, grade } : c));
  };

  const handleElectiveSelect = (id: string, electiveCode: string) => {
    setUserCourses(prev => prev.map(c => {
      if (c.id === id && c.electiveOptions) {
        const selected = c.electiveOptions.find(o => o.code === electiveCode);
        if (selected) {
          return { ...c, code: selected.code, name: selected.name, credits: selected.credits || c.credits, isElective: false };
        }
      }
      return c;
    }));
  };

  // Immediate reset function without confirm dialog as per user request
  const resetAllData = () => {
    // 1. Clear persistent grade cache ref
    gradesCache.current = {};
    
    // 2. Clear all state
    setSelectedDept('');
    setSelectedSpec('');
    setActiveYears([]);
    setUserCourses([]);
    setIsDeptOpen(false);
    setAnalysis(null);
    setIsAnalyzing(false);
    setShowAnalysisModal(false);
    setLastAnalyzedSnapshot('');
    
    // 3. Return to initial scroll position
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const CriteriaRow = ({ label, passed, disqualified }: { label: string, passed: boolean, disqualified?: boolean }) => (
    <div className="flex items-center justify-between py-2 px-4 rounded-xl bg-slate-50 border border-slate-100/50 mb-1.5 transition-all hover:bg-white hover:border-slate-200">
      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">{label}</span>
      {disqualified ? (
        <XCircle className="w-4 h-4 text-red-500" />
      ) : passed ? (
        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
      ) : (
        <Circle className="w-4 h-4 text-slate-200" />
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-usj-gold/30 antialiased overflow-x-hidden">
      
      {/* Floating GPA Pill */}
      <div className={`fixed top-4 right-4 md:top-6 md:right-8 z-[100] transition-all duration-700 transform ${showFloating ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-24 opacity-0 scale-95 pointer-events-none'}`}>
        <div className="bg-white border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.1)] px-6 py-4 md:px-8 md:py-6 rounded-[2.5rem] flex items-center gap-6 animate-in slide-in-from-top-4 transition-all duration-500">
          <div className="flex flex-col items-center">
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-usj-maroon mb-1">GPA</span>
            <span className="text-2xl md:text-3xl font-black text-slate-900 leading-none">{stats.gpa}</span>
          </div>
          <div className="w-px h-10 bg-slate-100"></div>
          <div className="flex flex-col items-center">
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-usj-maroon mb-1">CLASS</span>
            <span className="text-[11px] md:text-[13px] font-black text-slate-900 uppercase leading-none whitespace-nowrap tracking-tight">
              {stats.classStatus === "General Standing" ? "NO DATA" : stats.classStatus === "Pass" ? "PASS" : stats.classStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Optimized Forecast Analysis Modal */}
      {showAnalysisModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-md" onClick={() => !isAnalyzing && setShowAnalysisModal(false)}></div>
          <div className="relative w-full max-w-lg bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-500 max-h-[92vh] border border-white/20">
            <div className="p-6 md:p-8 flex flex-col items-center overflow-y-auto custom-scrollbar">
              {isAnalyzing ? (
                <div className="py-24 md:py-32 flex flex-col items-center justify-center space-y-8 animate-pulse">
                  <div className="w-14 h-14 border-4 border-usj-maroon border-t-transparent rounded-full animate-spin"></div>
                  <h4 className="text-xl font-black text-usj-maroon tracking-[0.2em] uppercase">Optimizing Model</h4>
                  <p className="text-slate-400 text-sm font-bold text-center px-8">Consulting current prospectus rules...</p>
                </div>
              ) : (analysis && (
                <div className="w-full space-y-8 pb-4">
                  <div className="flex flex-col items-center text-center">
                    <TrendIcon className="w-10 h-10 text-usj-maroon mb-4" />
                    <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Projected Final Standing</span>
                    <div className="text-7xl md:text-8xl font-black text-slate-900 leading-tight tracking-tighter mb-4">
                      {analysis.predictedGpa}
                    </div>
                    <div className="px-6 py-2 bg-usj-maroon text-usj-gold rounded-full font-black text-[11px] uppercase tracking-widest mb-3 shadow-lg">
                      {analysis.onTrackFor.toUpperCase()}
                    </div>
                    
                    {/* Cache Efficiency Indicator */}
                    <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border ${analysis.isFallback ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-100'}`}>
                      {analysis.isFallback ? <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> : <History className="w-3.5 h-3.5 text-slate-400" />}
                      <span className={`text-[9px] font-bold uppercase tracking-widest ${analysis.isFallback ? 'text-amber-600' : 'text-slate-400'}`}>
                        {analysis.isFallback ? 'Offline Estimate (AI Unavailable)' : `Analysis Generated ${new Date(analysis.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-50/80 rounded-[2.5rem] p-6 md:p-8 border border-slate-100 shadow-inner text-center">
                    <p className="text-slate-700 font-extrabold italic text-base md:text-lg leading-relaxed mb-6">
                      "{analysis.interpretation}"
                    </p>
                    <div className="space-y-4 text-left pt-6 border-t border-slate-200/50">
                      <div className="flex items-start gap-4">
                         <div className="mt-1 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                           <Flame className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
                         </div>
                         <div className="text-xs md:text-sm font-bold text-slate-700">
                           <span className="text-emerald-600 uppercase block mb-0.5 tracking-tighter">IDENTIFIED STRENGTH</span>
                           {analysis.strength}
                         </div>
                      </div>
                      <div className="flex items-start gap-4">
                         <div className="mt-1 w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
                           <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                         </div>
                         <div className="text-xs md:text-sm font-bold text-slate-700">
                           <span className="text-amber-600 uppercase block mb-0.5 tracking-tighter">GROWTH OPPORTUNITY</span>
                           {analysis.weakness}
                         </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] flex items-center justify-center gap-3">
                      <Zap className="w-4 h-4 fill-usj-gold text-usj-gold" /> PROJECTION SCENARIOS
                    </h5>
                    <div className="space-y-3">
                      {analysis.scenarios.map((s, idx) => (
                        <div key={idx} className="bg-white border border-slate-100 rounded-3xl p-5 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
                          <div className="text-left flex-1 pr-4">
                            <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.label}</span>
                            <p className="text-[11px] md:text-xs font-bold text-slate-600 leading-tight">{s.description}</p>
                          </div>
                          <div className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter">{s.gpa}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 sticky bottom-0 bg-white/90 backdrop-blur-sm">
                    <button 
                      onClick={() => setShowAnalysisModal(false)}
                      className="w-full py-5 bg-usj-maroon text-usj-gold rounded-[1.5rem] font-black text-sm uppercase tracking-widest shadow-2xl active:scale-[0.98] transition-all hover:brightness-110"
                    >
                      CONTINUE TRACKING
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Header Section */}
      <header className="fmsc-gradient text-white pt-16 md:pt-20 pb-32 md:pb-40 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-usj-gold/10 rounded-full blur-[140px] animate-pulse"></div>
        <div className="max-w-6xl mx-auto z-10 relative flex flex-col items-center">
          <div className="text-center mb-10 md:mb-12 animate-in fade-in slide-in-from-top-6 duration-700">
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] mb-4 flex flex-col">
              <span className="text-white drop-shadow-2xl">FMSC GPA</span>
              <span className="text-usj-gold italic -mt-2">TRACKER</span>
            </h1>
            <div className="flex items-center justify-center gap-3 bg-black/30 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 shadow-2xl">
              <ShieldCheck className="w-4 h-4 text-usj-gold" />
              <span className="text-white text-[10px] md:text-xs font-black tracking-[0.25em] uppercase opacity-90">Based on Prospectus 2025</span>
            </div>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 max-w-5xl px-2">
            <div className="md:col-span-8 relative group">
              <div className="absolute -inset-2 bg-usj-gold/30 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition duration-700"></div>
              <div className="relative bg-white/5 backdrop-blur-[80px] border border-white/20 rounded-[3rem] p-8 md:p-12 shadow-[0_30px_70px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center min-h-[240px] md:min-h-[280px] ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-2">
                <span className="text-[11px] font-black uppercase tracking-[0.4em] text-usj-gold/80 mb-6 flex items-center gap-3">
                   <Star className="w-4 h-4 fill-usj-gold/40" /> YOUR PERFORMANCE
                </span>
                <div className="relative flex flex-col items-center">
                  <span className="text-8xl md:text-9xl font-black text-white leading-none tracking-tighter drop-shadow-2xl">
                    {stats.gpa}
                  </span>
                  <div className="absolute -bottom-8 md:-bottom-10 flex flex-col items-center w-full">
                    <div className="px-8 py-3 bg-usj-gold text-usj-maroon rounded-2xl font-black text-sm md:text-base uppercase tracking-widest shadow-2xl border-4 border-white/40 whitespace-nowrap transform -rotate-1">
                      {stats.classStatus}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 relative group">
              <div className="relative bg-black/40 backdrop-blur-[50px] border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl flex flex-col items-center justify-center min-h-[200px] md:min-h-[280px] hover:border-white/20 transition-all">
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-usj-gold mb-8 flex items-center gap-3">
                  <Zap className="w-4 h-4 fill-usj-gold/40" /> PROGRESS
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl md:text-7xl font-black text-white tracking-tighter leading-none">{stats.totalCredits}</span>
                  <span className="text-xl font-bold text-usj-gold/60 tracking-tighter uppercase">Credits</span>
                </div>
                <div className="mt-10 w-full bg-white/10 rounded-full h-3 overflow-hidden ring-1 ring-white/20">
                  <div className="h-full bg-usj-gold shadow-[0_0_20px_rgba(251,191,36,0.8)] transition-all duration-1000 ease-out" style={{ width: `${Math.min((stats.totalCredits / (currentDept?.requiredCredits || 120)) * 100, 100)}%` }}></div>
                </div>
                <span className="mt-4 text-[10px] font-black text-white/50 uppercase tracking-[0.25em]">{currentDept?.requiredCredits || 120} TARGET CREDITS</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main UI */}
      <main className="max-w-6xl mx-auto w-full px-4 lg:px-6 -mt-20 md:-mt-24 mb-32 relative z-20 flex flex-col lg:flex-row gap-8">
        
        <aside className="lg:w-1/3 space-y-6">
          
          <button 
            onClick={generateAnalysis}
            className={`w-full bg-white border-2 p-6 rounded-[2.5rem] flex items-center justify-between group transition-all shadow-xl active:scale-[0.98] relative overflow-hidden ${isAnalysisDirty && analysis ? 'border-amber-400' : 'border-slate-100 hover:border-usj-maroon'}`}
          >
            <div className="flex items-center gap-4 relative z-10">
              <div className={`p-4 rounded-2xl shadow-lg transition-colors ${isAnalysisDirty && analysis ? 'bg-amber-500 shadow-amber-500/20' : 'bg-usj-maroon shadow-usj-maroon/20'}`}>
                {isAnalysisDirty && analysis ? <RefreshCw className="w-7 h-7 text-white animate-spin-slow" /> : <BrainCircuit className="w-7 h-7 text-usj-gold" />}
              </div>
              <div className="text-left">
                <span className="block text-xs font-black text-slate-800 uppercase tracking-widest">
                  {isAnalysisDirty && analysis ? 'Updates Available' : 'AI Forecast'}
                </span>
                <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  {isAnalysisDirty && analysis ? 'Recalculate with new grades' : 'Predict your final class'}
                </span>
              </div>
            </div>
            <div className={`p-3 rounded-full border transition-all group-hover:rotate-45 relative z-10 ${isAnalysisDirty && analysis ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-100'}`}>
              <ArrowUpRight className={`w-5 h-5 ${isAnalysisDirty && analysis ? 'text-amber-600' : 'text-usj-gold'}`} />
            </div>
          </button>

          {/* Department Dropdown */}
          <div className="relative">
            <h2 className="text-[10px] font-black text-usj-maroon uppercase tracking-[0.3em] mb-3 flex items-center gap-3 px-4">
              <ListFilter className="w-4 h-4 text-usj-maroon/60" /> Department
            </h2>
            <button 
              onClick={() => setIsDeptOpen(!isDeptOpen)}
              className={`w-full text-left px-6 py-4 rounded-[1.5rem] font-black text-sm transition-all flex items-center justify-between border-2 bg-usj-maroon border-usj-maroon text-usj-gold shadow-xl shadow-usj-maroon/10 relative z-30 group`}
            >
              <span className="truncate">{currentDept?.name || "Select Department"}</span>
              <ChevronDown className={`w-5 h-5 transition-transform duration-500 ${isDeptOpen ? 'rotate-180' : 'rotate-0'}`} />
            </button>

            {isDeptOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsDeptOpen(false)}></div>
                <div className="absolute top-full left-0 right-0 mt-3 z-50 bg-white border border-slate-200 rounded-[2rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300 ring-1 ring-black/5">
                  <div className="max-h-[350px] overflow-y-auto p-3">
                    {DEPARTMENTS.map((d) => (
                      <button 
                        key={d.id} 
                        onClick={() => { setSelectedDept(d.id); setSelectedSpec(''); setIsDeptOpen(false); }} 
                        className={`w-full text-left px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-between ${selectedDept === d.id ? 'bg-usj-maroon/5 text-usj-maroon' : 'text-slate-600 hover:bg-slate-50'}`}
                      >
                        <span className="truncate">{d.name}</span>
                        {selectedDept === d.id && <div className="w-1.5 h-1.5 rounded-full bg-usj-maroon animate-pulse"></div>}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Honours Eligibility */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-100/80">
            <h2 className="text-[10px] font-black text-usj-maroon uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-usj-maroon/60" /> Honours Eligibility
            </h2>
            <div className="space-y-10">
              {/* First Class Section */}
              <div className="group">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[13px] font-black uppercase text-slate-900 tracking-tight">First Class</h3>
                  <span className={`text-[9px] font-black px-3 py-1 rounded-full ${stats.firstCheck.eligible ? 'bg-emerald-100 text-emerald-700' : stats.firstCheck.disqualified ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>
                    {stats.firstCheck.eligible ? 'QUALIFIED' : stats.firstCheck.disqualified ? 'DISQUALIFIED' : 'PENDING'}
                  </span>
                </div>
                <CriteriaRow label="GPA (3.70+)" passed={stats.firstCheck.gpa} />
                <CriteriaRow label="A/A+ in 50% Credits" passed={stats.firstCheck.distribution} />
                <CriteriaRow label="No Grade < C" passed={stats.firstCheck.constraints} disqualified={stats.firstCheck.disqualified} />
              </div>

              {/* Second Upper Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[13px] font-black uppercase text-slate-900 tracking-tight">Second Upper</h3>
                  <span className={`text-[9px] font-black px-3 py-1 rounded-full ${stats.upperCheck.eligible ? 'bg-blue-100 text-blue-700' : stats.upperCheck.disqualified ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>
                    {stats.upperCheck.eligible ? 'QUALIFIED' : stats.upperCheck.disqualified ? 'DISQUALIFIED' : 'PENDING'}
                  </span>
                </div>
                <CriteriaRow label="GPA (3.30+)" passed={stats.upperCheck.gpa} />
                <CriteriaRow label="A- or Better in 50% Credits" passed={stats.upperCheck.distribution} />
                <CriteriaRow label="Max 2 Poor Grades" passed={stats.upperCheck.constraints} disqualified={stats.upperCheck.disqualified} />
              </div>

              {/* Second Lower Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[13px] font-black uppercase text-slate-900 tracking-tight">Second Lower</h3>
                  <span className={`text-[9px] font-black px-3 py-1 rounded-full ${stats.lowerCheck.eligible ? 'bg-amber-100 text-amber-700' : stats.lowerCheck.disqualified ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>
                    {stats.lowerCheck.eligible ? 'QUALIFIED' : stats.lowerCheck.disqualified ? 'DISQUALIFIED' : 'PENDING'}
                  </span>
                </div>
                <CriteriaRow label="GPA (3.00+)" passed={stats.lowerCheck.gpa} />
                <CriteriaRow label="B+ or Better in 50% Credits" passed={stats.lowerCheck.distribution} />
                <CriteriaRow label="Max 2 Poor Grades" passed={stats.lowerCheck.constraints} disqualified={stats.lowerCheck.disqualified} />
              </div>
            </div>
          </div>

          {/* Academic Year Selection */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-100/80">
            <h2 className="text-[10px] font-black text-usj-maroon uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
              <GraduationCap className="w-4 h-4 text-usj-maroon/60" /> Academic Years
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map(y => (
                <button 
                  key={y} 
                  onClick={() => toggleYear(y)} 
                  className={`relative overflow-hidden text-left px-5 py-4 rounded-2xl font-black text-sm transition-all flex items-center justify-between group border-2 ${activeYears.includes(y) ? 'bg-usj-gold border-usj-gold text-usj-maroon shadow-md' : 'bg-slate-50 border-transparent text-slate-500 hover:bg-slate-100'}`}
                >
                  <div className="flex items-center gap-3 relative z-10">
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-black transition-all ${activeYears.includes(y) ? 'bg-usj-maroon text-usj-gold' : 'bg-slate-200 text-slate-400 group-hover:bg-slate-300'}`}>
                      {y}
                    </span>
                    <span className="tracking-tighter">YEAR {y}</span>
                  </div>
                  {activeYears.includes(y) && <CheckCircle2 className="w-4 h-4 text-usj-maroon relative z-10" />}
                </button>
              ))}
            </div>
          </div>

          {currentDept?.hasSpecializations && (
            <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-100/80">
              <h2 className="text-[10px] font-black text-usj-maroon uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                <Component className="w-4 h-4 text-usj-maroon/60" /> {selectedDept === 'mar' ? 'Final Option' : 'Specialization'}
              </h2>
              <div className="space-y-3">
                {currentDept.specializations?.map(spec => (
                  <button 
                    key={spec} 
                    onClick={() => setSelectedSpec(spec)}
                    className={`w-full text-left px-5 py-4 rounded-2xl font-black text-sm transition-all border-2 ${selectedSpec === spec ? 'bg-usj-gold border-usj-gold text-usj-maroon shadow-md' : 'bg-slate-50 border-transparent text-slate-500 hover:bg-slate-100'}`}
                  >
                    {spec}
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>

        <div className="lg:w-2/3 space-y-16">
          {!selectedDept || activeYears.length === 0 || (currentDept?.hasSpecializations && !selectedSpec) ? (
            <div className="py-24 md:py-40 text-center bg-white border-4 border-dashed border-slate-100 rounded-[4rem] shadow-sm flex flex-col items-center px-8">
              <div className="bg-slate-50 p-8 rounded-full mb-8">
                <TargetIcon className="w-20 h-20 text-slate-200" />
              </div>
              <h3 className="text-3xl font-black text-slate-300 uppercase tracking-tighter">Plan Your Journey</h3>
              <p className="text-slate-400 mt-4 font-bold text-base max-w-sm leading-relaxed">
                {!selectedDept ? 'Pick your Department' : activeYears.length === 0 ? 'Select the academic years you want to track' : 'Choose your Specialization'} to initialize your roadmap.
              </p>
            </div>
          ) : (
            <>
              {Object.entries(academicStructure).sort().map(([year, semesters]) => (
                <section key={year} className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-500">
                  <div className="flex items-center gap-6">
                    <div className="bg-usj-maroon text-usj-gold w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-3xl font-black shadow-2xl rotate-3">Y{year}</div>
                    <div>
                      <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none">Year {year}</h2>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="w-2 h-2 rounded-full bg-usj-gold"></div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Academic Pathway</span>
                      </div>
                    </div>
                  </div>

                  {[1, 2].map(sem => {
                    const semesterCourses = semesters[sem];
                    const semCredits = semesterCourses.reduce((sum, c) => sum + c.credits, 0);
                    const gradedSemCredits = semesterCourses.filter(c => c.grade).reduce((sum, c) => sum + c.credits, 0);
                    
                    return (
                      <div key={sem} className="relative pl-8 md:pl-12 border-l-4 border-slate-100 ml-8 md:ml-8">
                        <div className="absolute -left-[14px] top-0 w-6 h-6 bg-usj-maroon rounded-full border-4 border-white shadow-md z-10" />
                        
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                          <div>
                            <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter flex items-center gap-3">
                              <CalendarDays className="w-5 h-5 text-usj-maroon/40" /> Semester 0{sem}
                            </h3>
                            <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">{semCredits} Semester Credits</p>
                          </div>
                          {semCredits > 0 && (
                            <div className="flex items-center gap-4 bg-white/50 px-5 py-3 rounded-2xl border border-slate-100 shadow-sm backdrop-blur-sm">
                              <span className="text-[10px] font-black text-slate-500 uppercase">Completion</span>
                              <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-usj-maroon transition-all duration-700" style={{ width: `${(gradedSemCredits / semCredits) * 100}%` }}></div>
                              </div>
                              <span className="text-xs font-black text-usj-maroon">{Math.round((gradedSemCredits / semCredits) * 100)}%</span>
                            </div>
                          )}
                        </div>

                        <div className="space-y-5">
                          {semesterCourses.map((course) => (
                            <div 
                              key={course.id} 
                              className={`group p-6 md:p-8 rounded-[2.5rem] shadow-sm transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-2 ${course.grade ? 'bg-white border-usj-maroon/20 shadow-xl shadow-slate-200/50' : 'bg-white/40 border-slate-100 hover:bg-white hover:border-slate-200'}`}
                            >
                              <div className="flex-1 w-full space-y-3">
                                <div className="flex flex-wrap items-center gap-2.5">
                                  <span className="text-[10px] font-black bg-usj-maroon/10 text-usj-maroon px-3 py-1 rounded-lg uppercase tracking-wider">{course.code}</span>
                                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{course.credits} Credits</span>
                                  {course.grade && ['C-', 'D+', 'D', 'E'].includes(course.grade) && (
                                    <div className="group/warn relative">
                                      <span className="text-[10px] font-black bg-red-100 text-red-600 px-3 py-1 rounded-lg uppercase flex items-center gap-1.5 animate-pulse cursor-help">
                                        <AlertTriangle className="w-3.5 h-3.5" /> Rule Disqualification
                                      </span>
                                      <div className="absolute bottom-full left-0 mb-2 w-48 bg-slate-900 text-white text-[10px] p-3 rounded-xl opacity-0 group-hover/warn:opacity-100 transition-opacity z-50 pointer-events-none shadow-2xl font-bold uppercase leading-relaxed">
                                        Prospectus Rule: Any grade below C disqualifies a student from First Class honours.
                                      </div>
                                    </div>
                                  )}
                                </div>

                                {course.isElective ? (
                                  <div className="space-y-4">
                                    <div className="flex items-center gap-2">
                                      <span className="text-[10px] font-black text-amber-600 uppercase flex items-center gap-2">
                                        <Info className="w-4 h-4" /> Please select your elective
                                      </span>
                                    </div>
                                    <select 
                                      onChange={(e) => handleElectiveSelect(course.id, e.target.value)} 
                                      className="w-full bg-amber-50/30 border-2 border-dashed border-amber-200 p-5 rounded-[1.5rem] font-black text-sm text-amber-900 outline-none transition-all hover:bg-amber-50/60 hover:border-amber-400 cursor-pointer shadow-inner appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M5%207.5L10%2012.5L15%207.5%22%20stroke%3D%22%2392400e%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E')] bg-[length:20px_20px] bg-[right_1.25rem_center] bg-no-repeat"
                                    >
                                      <option value="" className="font-bold">Select Module from Elective Pool...</option>
                                      {course.electiveOptions?.map(opt => (
                                        <option key={opt.code} value={opt.code} className="text-slate-900 py-2">
                                          {opt.code} - {opt.name} ({opt.credits || course.credits} Credits)
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                ) : (
                                  <h4 className="text-lg md:text-xl font-black text-slate-800 leading-tight tracking-tight">{course.name}</h4>
                                )}
                              </div>
                              <div className="w-full md:w-auto">
                                <select 
                                  aria-label={`Select grade for ${course.name}`}
                                  value={course.grade || ''} 
                                  onChange={(e) => handleGradeChange(course.id, e.target.value as Grade)} 
                                  className={`w-full md:w-36 py-4 rounded-[1.25rem] font-black text-sm text-center border-2 cursor-pointer outline-none transition-all appearance-none ${course.grade ? 'bg-usj-maroon border-usj-maroon text-usj-gold shadow-lg shadow-usj-maroon/20' : 'bg-slate-50 border-slate-100 text-slate-300 hover:border-slate-300 hover:text-slate-500 hover:bg-white'} uppercase tracking-widest`}
                                >
                                  <option value="">GRADE</option>
                                  {Object.keys(GRADING_SCALE).map(g => <option key={g} value={g} className="text-slate-900">{g}</option>)}
                                </select>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </section>
              ))}
              
              {/* Reset Button - Positioned once at the very bottom of the results area */}
              <div className="pt-20 pb-10">
                <button 
                  onClick={resetAllData} 
                  className="w-full py-6 bg-red-50/50 hover:bg-red-50 border-2 border-red-100 rounded-[2.5rem] flex items-center justify-center gap-4 transition-all group active:scale-[0.99] shadow-inner"
                >
                  <RefreshCw className="w-5 h-5 text-red-400 group-hover:rotate-180 transition-transform duration-700" />
                  <span className="text-xs font-black text-red-500 uppercase tracking-[0.4em]">Reset Tracker Journey</span>
                </button>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Modern Footer */}
      <footer className="bg-slate-950 text-white pt-24 pb-16 text-center border-t-[12px] border-usj-gold relative overflow-hidden mt-auto">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="bg-white/5 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-10 ring-1 ring-white/10 backdrop-blur-md">
            <Award className="w-8 h-8 text-usj-gold" />
          </div>
          <span className="text-3xl font-black uppercase italic tracking-tighter block mb-2">FMSC GPA <span className="text-usj-gold">TRACKER</span></span>
          <p className="text-slate-500 text-[11px] font-black uppercase tracking-[0.4em] mb-10 opacity-70">University of Sri Jayewardenepura</p>
          
          <div className="h-px bg-white/10 w-24 mx-auto mb-10"></div>
          
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.25em] max-w-sm mx-auto leading-relaxed">
            Note: This is an estimation tool. Official GPA comes from university Exam Unit.
          </p>
          
          <div className="mt-14 flex flex-col items-center gap-4">
             <a href="mailto:111246@mgt.sjp.ac.lk" className="group flex items-center gap-3 text-slate-300 hover:text-usj-gold transition-all text-xs font-black uppercase tracking-widest bg-white/5 px-8 py-3 rounded-2xl border border-white/5 hover:border-usj-gold/30 hover:bg-white/10">
              <Mail className="w-4 h-4 text-usj-gold transition-transform group-hover:-translate-y-1" /> 111246@mgt.sjp.ac.lk
            </a>
          </div>
        </div>
      </footer>
      <Analytics />
    </div>
  );
};

export default App;
