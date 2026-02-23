import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../components/ui/card';
import { Briefcase, Building, FileText, History, Target, ArrowLeft, CheckCircle2, ListTodo, CalendarClock, MessageSquare, Download, Copy, ChevronRight } from 'lucide-react';
import { analyzeJob } from '../lib/jobAnalyzer';
import type { AnalysisRecord } from '../lib/jobAnalyzer';

export default function Assessments() {
    const [searchParams, setSearchParams] = useSearchParams();
    const view = searchParams.get('view') || 'form';
    const resultId = searchParams.get('id');

    const [history, setHistory] = useState<AnalysisRecord[]>([]);

    // Form State
    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [jdText, setJdText] = useState('');
    const [jdError, setJdError] = useState('');

    useEffect(() => {
        const stored = localStorage.getItem('prp_job_history');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                let changed = false;

                // Schema validation and auto-migration
                const valid = parsed.reduce((acc: any[], item: any) => {
                    if (item && item.id && item.createdAt) {
                        // Migrate old schema matching
                        if (typeof item.finalScore !== 'number') {
                            if (typeof item.score === 'number') {
                                item.baseScore = item.score;
                                item.finalScore = item.score;
                                changed = true;
                            } else {
                                changed = true;
                                return acc; // Drop un-migratable items
                            }
                        }
                        acc.push(item);
                    } else {
                        changed = true; // Dropping invalid item
                    }
                    return acc;
                }, []);

                if (changed) {
                    // Auto-heal the storage directly without throwing permanent errors
                    localStorage.setItem('prp_job_history', JSON.stringify(valid));
                }

                setHistory(valid);
            } catch (e) {
                // Completely broken JSON
                localStorage.removeItem('prp_job_history');
                setHistory([]);
            }
        }
    }, [view]); // Re-fetch on view change

    const saveToHistory = (record: AnalysisRecord) => {
        const stored = localStorage.getItem('prp_job_history');
        const current = stored ? JSON.parse(stored) : [];
        const updated = [record, ...current];
        localStorage.setItem('prp_job_history', JSON.stringify(updated));
        setHistory(updated);
    };

    const updateRecord = (id: string, updates: Partial<AnalysisRecord>) => {
        setHistory(prev => {
            const updated = prev.map(r => r.id === id ? { ...r, ...updates } : r);
            localStorage.setItem('prp_job_history', JSON.stringify(updated));
            return updated;
        });
    };

    const renderForm = () => {
        const handleAnalyze = (e: React.FormEvent) => {
            e.preventDefault();
            setJdError('');
            if (!jdText.trim()) return;
            if (jdText.trim().length < 200) {
                setJdError("This JD is too short to analyze deeply. Paste full JD for better output.");
                return;
            }

            const record = analyzeJob(company, role, jdText);
            saveToHistory(record);
            setSearchParams({ view: 'results', id: record.id });
        };

        return (
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Job Analyzer</h1>
                        <p className="mt-2 text-gray-600">Paste a Job Description to get a custom preparation plan.</p>
                    </div>
                    {history.length > 0 && (
                        <button
                            onClick={() => setSearchParams({ view: 'history' })}
                            className="flex items-center gap-2 text-primary hover:text-indigo-800 font-medium py-2 px-4 bg-primary/10 rounded-lg transition-colors"
                        >
                            <History className="w-4 h-4" /> View History
                        </button>
                    )}
                </div>

                <Card>
                    <form onSubmit={handleAnalyze}>
                        <CardHeader>
                            <CardTitle>Analysis Details</CardTitle>
                            <CardDescription>Enter the target role specifics to fine-tune the heuristic analysis.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium flex items-center gap-2 text-gray-700">
                                        <Building className="w-4 h-4 text-gray-400" /> Company Name (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        placeholder="e.g. Google"
                                        value={company}
                                        onChange={(e) => setCompany(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium flex items-center gap-2 text-gray-700">
                                        <Briefcase className="w-4 h-4 text-gray-400" /> Role (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        placeholder="e.g. Frontend Engineer"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium flex items-center gap-2 text-gray-700">
                                    <FileText className="w-4 h-4 text-gray-400" /> Job Description <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    required
                                    rows={8}
                                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-y"
                                    placeholder="Paste the full job description here..."
                                    value={jdText}
                                    onChange={(e) => setJdText(e.target.value)}
                                />
                                {jdError && <p className="text-sm text-red-500 font-medium mt-1">{jdError}</p>}
                            </div>
                        </CardContent>
                        <CardFooter>
                            <button
                                type="submit"
                                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-indigo-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
                            >
                                <Target className="w-5 h-5" /> Analyze Job Profile
                            </button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        );
    };

    const renderHistory = () => {
        return (
            <div className="max-w-4xl mx-auto space-y-6">
                <div>
                    <button
                        onClick={() => setSearchParams({ view: 'form' })}
                        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4 transition-colors text-sm font-medium"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Analyzer
                    </button>
                    <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                        <History className="w-8 h-8 text-primary" /> Analysis History
                    </h1>
                    <p className="mt-2 text-gray-600">Review your previously analyzed job profiles offline.</p>
                </div>

                {/* Removed historyError banner display */}

                {history.length === 0 ? (
                    <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-500">
                        No previous analyses found.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {history.map((record) => (
                            <Card key={record.id} className="hover:border-primary/50 cursor-pointer transition-colors" onClick={() => setSearchParams({ view: 'results', id: record.id })}>
                                <CardContent className="p-6 flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold text-lg text-gray-900">
                                            {record.role || 'Unknown Role'} <span className="text-gray-400 font-normal">at</span> {record.company || 'Unknown Company'}
                                        </h3>
                                        <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                                            <CalendarClock className="w-4 h-4" /> {new Date(record.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="text-right flex items-center gap-4">
                                        <div className="flex flex-col items-end">
                                            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Score</span>
                                            <span className={`text-2xl font-bold ${record.finalScore > 70 ? 'text-green-600' : 'text-primary'}`}>
                                                {record.finalScore}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    const renderResults = () => {
        const record = history.find(r => r.id === resultId);

        if (!record) {
            return (
                <div className="text-center py-12">
                    <p className="text-gray-500 mb-4">Record not found or deleted from offline storage.</p>
                    <button onClick={() => setSearchParams({ view: 'form' })} className="text-primary hover:underline">Return to Analyzer</button>
                </div>
            );
        }

        const scoreCircumference = 2 * Math.PI * 45;
        const scoreOffset = scoreCircumference - (record.finalScore / 100) * scoreCircumference;

        // Flatten skills to see if empty
        const allSkillsFound = Object.values(record.extractedSkills).flat().length > 0;

        const toggleSkill = (skill: string) => {
            const currentMap: Record<string, 'know' | 'practice'> = record.skillConfidenceMap || {};
            const newVal: 'know' | 'practice' = currentMap[skill] === 'know' ? 'practice' : 'know';
            const newMap: Record<string, 'know' | 'practice'> = { ...currentMap, [skill]: newVal };

            let knowCount = 0;
            let practiceCount = 0;
            Object.values(newMap).forEach(v => {
                if (v === 'know') knowCount++;
                else practiceCount++;
            });

            let newScore = record.baseScore + (knowCount * 2) - (practiceCount * 2);
            newScore = Math.max(0, Math.min(100, newScore));

            updateRecord(record.id, {
                skillConfidenceMap: newMap,
                finalScore: newScore,
                updatedAt: new Date().toISOString()
            });
        };

        const copyText = (text: string) => {
            navigator.clipboard.writeText(text);
        };

        const downloadTxt = () => {
            let content = `PLACEMENT READINESS REPORT\n`;
            content += `========================\n\n`;
            content += `Role: ${record.role || 'Not Specified'}\n`;
            content += `Company: ${record.company || 'Not Specified'}\n`;
            content += `Readiness Score: ${record.finalScore}/100\n\n`;

            content += `--- KEY SKILLS EXTRACTED ---\n`;
            Object.entries(record.extractedSkills).forEach(([cat, skills]) => {
                if (skills.length > 0) {
                    content += `${cat.toUpperCase()}: ${skills.map((s: string) => `${s} (${record.skillConfidenceMap[s] || 'practice'})`).join(', ')}\n`;
                }
            });
            content += `\n`;

            content += `--- ROUND-WISE CHECKLIST ---\n`;
            record.checklist.forEach(c => {
                content += `[${c.roundTitle}]\n`;
                c.items.forEach(it => content += `- ${it}\n`);
                content += `\n`;
            });

            content += `--- 7-DAY PREPARATION PLAN ---\n`;
            record.plan7Days.forEach(p => {
                content += `${p.day}: ${p.focus}\n`;
                p.tasks.forEach(t => content += `  - ${t}\n`);
            });
            content += `\n`;

            content += `--- TOP 10 INTERVIEW QUESTIONS ---\n`;
            record.questions.forEach((q, i) => content += `Q${i + 1}: ${q}\n`);

            const blob = new Blob([content], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `prp-analysis-${record.id.slice(0, 6)}.txt`;
            a.click();
            URL.revokeObjectURL(url);
        };

        return (
            <div className="max-w-6xl mx-auto space-y-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <button
                            onClick={() => setSearchParams({ view: 'history' })}
                            className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4 transition-colors text-sm font-medium"
                        >
                            <ArrowLeft className="w-4 h-4" /> Back to History
                        </button>
                        <h1 className="text-3xl font-bold text-gray-900">Analysis Results</h1>
                        <p className="mt-2 text-gray-600">Heuristic breakdown for {record.role || 'the role'} at {record.company || 'the company'}.</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <button onClick={() => copyText(record.plan7Days.map(p => `${p.day}: ${p.focus} - ${p.tasks.join(', ')}`).join('\n'))} className="flex items-center gap-2 text-xs font-medium bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition-colors shadow-sm">
                            <Copy className="w-3.5 h-3.5 text-gray-400" /> Copy 7-day plan
                        </button>
                        <button onClick={() => copyText(record.checklist.map(c => `[${c.roundTitle}]\n${c.items.join('\n')}`).join('\n\n'))} className="flex items-center gap-2 text-xs font-medium bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition-colors shadow-sm">
                            <Copy className="w-3.5 h-3.5 text-gray-400" /> Copy round checklist
                        </button>
                        <button onClick={() => copyText(record.questions.join('\n'))} className="flex items-center gap-2 text-xs font-medium bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition-colors shadow-sm">
                            <Copy className="w-3.5 h-3.5 text-gray-400" /> Copy 10 questions
                        </button>
                        <button onClick={downloadTxt} className="flex items-center gap-2 text-xs font-medium bg-primary text-white hover:bg-indigo-700 px-3 py-1.5 rounded-lg transition-colors shadow-sm">
                            <Download className="w-3.5 h-3.5" /> Download as TXT
                        </button>
                    </div>
                </div>

                {/* Company Intel Block */}
                {record.companyIntel && record.company && record.company.trim() !== '' && (
                    <Card className="bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Building className="w-5 h-5 text-indigo-600" /> Company Intelligence
                            </CardTitle>
                            <CardDescription>
                                Demo Mode: Company intel generated heuristically.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-1">
                                    <span className="text-xs font-medium text-gray-500 uppercase block">Company Name</span>
                                    <p className="font-semibold text-gray-900">{record.companyIntel.name}</p>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-xs font-medium text-gray-500 uppercase block">Industry</span>
                                    <p className="font-semibold text-gray-900">{record.companyIntel.industry}</p>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-xs font-medium text-gray-500 uppercase block">Estimated Size Category</span>
                                    <p className="font-semibold text-gray-900">{record.companyIntel.size}</p>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-indigo-50">
                                <span className="text-xs font-medium text-gray-500 uppercase block mb-1">Typical Hiring Focus</span>
                                <p className="text-sm text-gray-700">{record.companyIntel.hiringFocus}</p>
                            </div>
                        </CardContent>
                    </Card>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Score Panel */}
                    <Card className="flex flex-col items-center justify-center p-6 text-center">
                        <CardHeader className="pb-2">
                            <CardTitle>JD Match Score</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center pt-4">
                            <div className="relative w-32 h-32 flex items-center justify-center">
                                <svg className="absolute top-0 left-0 w-full h-full transform -rotate-90">
                                    <circle cx="64" cy="64" r="45" className="stroke-gray-100" strokeWidth="8" fill="transparent" />
                                    <circle cx="64" cy="64" r="45" className="stroke-primary drop-shadow-sm transition-all duration-1000 ease-out" strokeWidth="8" fill="transparent" strokeDasharray={scoreCircumference} strokeDashoffset={scoreOffset} strokeLinecap="round" />
                                </svg>
                                <div className="flex flex-col items-center">
                                    <span className="text-3xl font-extrabold text-gray-900">{record.finalScore}</span>
                                </div>
                            </div>
                            <p className="mt-4 text-gray-500 text-xs">Based on profile completeness and targeted skill matches.</p>
                        </CardContent>
                    </Card>

                    {/* Extracted Skills Map */}
                    <Card className="md:col-span-2">
                        <CardHeader>
                            <CardTitle>Extracted Core Competencies</CardTitle>
                            <CardDescription>Keywords identified via static analysis.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {!allSkillsFound ? (
                                <div className="p-4 bg-gray-50 rounded-lg text-gray-600 border border-gray-100 flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-gray-400" />
                                    No specific stack detected. Assuming <strong>General Fresher Stack</strong>.
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {Object.entries(record.extractedSkills).map(([cat, skills]) =>
                                        skills.length > 0 && (
                                            <div key={cat}>
                                                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">{cat.replace(/([A-Z])/g, ' $1').trim()}</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {skills.map((skill: string) => {
                                                        const isKnown = record.skillConfidenceMap?.[skill] === 'know';
                                                        return (
                                                            <button
                                                                key={skill}
                                                                type="button"
                                                                onClick={() => toggleSkill(skill)}
                                                                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all border outline-none text-left flex flex-col items-start ${isKnown ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100 shadow-sm' : 'bg-white text-gray-700 border-gray-200 hover:border-primary/50 hover:bg-gray-50 shadow-sm'}`}
                                                            >
                                                                <span className="block font-semibold">{skill}</span>
                                                                <span className={`block text-[10px] uppercase tracking-wide mt-0.5 ${isKnown ? 'text-green-600' : 'text-primary'}`}>
                                                                    {isKnown ? '✓ I know this' : '+ Need practice'}
                                                                </span>
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Checklist */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="flex items-center gap-2 mt-1.5"><ListTodo className="w-5 h-5 text-primary" /> Dynamic Round Mapping</CardTitle>
                            <button type="button" onClick={() => copyText(record.roundMapping.map(r => `[${r.roundTitle}]\nFocus: ${r.focusAreas.join(', ')}\nWhy: ${r.whyItMatters}`).join('\n\n'))} className="text-gray-400 hover:text-gray-600 transition-colors p-1" title="Copy text">
                                <Copy className="w-4 h-4" />
                            </button>
                        </CardHeader>
                        <CardContent className="pt-4">
                            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
                                {record.roundMapping.map((roundMap, idx) => {
                                    const checklistPart = record.checklist[idx] || { items: [] };
                                    return (
                                        <div key={idx} className="relative flex items-start gap-4 group is-active">
                                            <div className="flex items-center justify-center w-10 h-10 mt-1 rounded-full border border-white bg-indigo-100 text-indigo-600 shadow shrink-0 z-10">
                                                <span className="font-semibold text-xs">{idx + 1}</span>
                                            </div>
                                            <div className="flex-1 bg-white p-4 rounded-xl border border-gray-100 shadow-sm transition-all hover:border-primary/30">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                                                    <h4 className="font-bold text-gray-900 text-base leading-tight">{roundMap.roundTitle}</h4>
                                                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider self-start sm:self-auto shrink-0">Focus: {roundMap.focusAreas.join(', ')}</span>
                                                </div>
                                                <p className="text-xs text-gray-500 mb-3 italic">"{roundMap.whyItMatters}"</p>
                                                <ul className="space-y-2 border-t border-gray-100 pt-3">
                                                    {checklistPart.items.map((item: string, i: number) => (
                                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                                            <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                                                            <span className="leading-snug">{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        {/* 7 Day Plan */}
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="flex items-center gap-2 mt-1.5"><CalendarClock className="w-5 h-5 text-primary" /> 7-Day Action Plan</CardTitle>
                                <button type="button" onClick={() => copyText(record.plan7Days.map(p => `${p.day}: ${p.focus}`).join('\n'))} className="text-gray-400 hover:text-gray-600 transition-colors p-1" title="Copy text">
                                    <Copy className="w-4 h-4" />
                                </button>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3 relative before:absolute before:inset-0 before:ml-3 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
                                    {record.plan7Days.map((day, idx) => (
                                        <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                            <div className="flex items-center justify-center w-6 h-6 rounded-full border border-white bg-gray-100 text-gray-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-[10px] font-bold">
                                                {idx + 1}
                                            </div>
                                            <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-lg border border-gray-100 bg-white shadow-sm">
                                                <div className="text-xs font-semibold text-primary mb-1">{day.day} - {day.focus}</div>
                                                <div className="text-sm text-gray-700">
                                                    <ul className="list-disc pl-4 space-y-1">
                                                        {day.tasks.map((t: string, ti: number) => <li key={ti}>{t}</li>)}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Questions */}
                        <Card>
                            <CardHeader className="flex flex-row items-start justify-between pb-2">
                                <div>
                                    <CardTitle className="flex items-center gap-2"><MessageSquare className="w-5 h-5 text-primary" /> Likely Interview Questions</CardTitle>
                                    <CardDescription className="mt-1">Generated specifically based on detected context.</CardDescription>
                                </div>
                                <button type="button" onClick={() => copyText(record.questions.join('\n'))} className="text-gray-400 hover:text-gray-600 transition-colors p-1" title="Copy text">
                                    <Copy className="w-4 h-4" />
                                </button>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    {record.questions.map((q, i) => (
                                        <li key={i} className="p-3 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-700">
                                            <span className="font-semibold text-primary mr-2">Q{i + 1}.</span> {q}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Action Next Box */}
                {(() => {
                    const weakSkills = Object.entries(record.skillConfidenceMap || {})
                        .filter(([_, val]) => val !== 'know')
                        .map(([skill]) => skill)
                        .slice(0, 3);

                    if (weakSkills.length === 0) return null;

                    return (
                        <div className="mt-8 bg-indigo-900 rounded-xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                            <div>
                                <h3 className="text-2xl font-bold flex items-center gap-2"><Target className="w-6 h-6 text-indigo-300" /> Action Next</h3>
                                <p className="text-indigo-200 mt-2">Based on your self-assessment, you have flagged <strong className="text-white">{weakSkills.join(', ')}</strong> as needing practice.</p>
                            </div>
                            <button className="whitespace-nowrap bg-white text-indigo-900 hover:bg-indigo-50 px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors">
                                Start Day 1 plan now. <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    );
                })()}

            </div>
        );
    };

    return (
        <div className="pb-10">
            {view === 'form' && renderForm()}
            {view === 'history' && renderHistory()}
            {view === 'results' && renderResults()}
        </div>
    );
}
