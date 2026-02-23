import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/card';
import { AlertTriangle, CheckCircle2, RotateCcw, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const CHECKLIST_ITEMS = [
    { id: 'jd-validation', label: 'JD required validation works', hint: 'Submit the Job Analyzer form with an empty Job Description.' },
    { id: 'short-jd-warning', label: 'Short JD warning shows for <200 chars', hint: 'Submit the Job Analyzer form with under 200 characters.' },
    { id: 'skills-grouping', label: 'Skills extraction groups correctly', hint: 'Verify known technical skills are categorized into Web, Core CS, Data, etc. properly.' },
    { id: 'round-mapping', label: 'Round mapping changes based on company + skills', hint: 'Test "Google" vs "StartupInc" and observe the 4 vs 3 round mappings.' },
    { id: 'score-deterministic', label: 'Score calculation is deterministic', hint: 'Test the same Job Description twice and ensure the output scores match exactly.' },
    { id: 'skill-toggles', label: 'Skill toggles update score live', hint: 'Click on Extracted Skills to confirm they transition from Practice to Know and update the score.' },
    { id: 'changes-persist', label: 'Changes persist after refresh', hint: 'Toggle a skill, refresh the page, and ensure the state is preserved.' },
    { id: 'history-saves', label: 'History saves and loads correctly', hint: 'Navigate to History view and ensure past Analysis entries display their correct score.' },
    { id: 'export-buttons', label: 'Export buttons copy the correct content', hint: 'Click the copy/export buttons and paste into a scratchpad to verify text output.' },
    { id: 'no-console-errors', label: 'No console errors on core pages', hint: 'Open browser DevTools (F12) and confirm no React errors or warnings exist when interacting.' }
];

export default function TestChecklist() {
    const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem('prp_test_checklist');
        if (stored) {
            try {
                setCheckedItems(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse checklist:", e);
                setCheckedItems({});
            }
        }
        setIsLoaded(true);
    }, []);

    const toggleItem = (id: string) => {
        const newItems = { ...checkedItems, [id]: !checkedItems[id] };
        setCheckedItems(newItems);
        localStorage.setItem('prp_test_checklist', JSON.stringify(newItems));
    };

    const resetChecklist = () => {
        setCheckedItems({});
        localStorage.removeItem('prp_test_checklist');
    };

    const passedCount = Object.values(checkedItems).filter(Boolean).length;
    const allPassed = passedCount === CHECKLIST_ITEMS.length;

    if (!isLoaded) return null;

    return (
        <div className="max-w-4xl mx-auto space-y-6 pt-4 pb-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                        <ShieldCheck className="w-8 h-8 text-primary" /> System Verification
                    </h1>
                    <p className="mt-2 text-gray-600">Run manual verification on critical paths before shipping.</p>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={resetChecklist}
                        className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-red-600 transition-colors py-2 px-4 rounded-lg hover:bg-red-50"
                    >
                        <RotateCcw className="w-4 h-4" /> Reset checklist
                    </button>
                    <div className={`px-4 py-2 rounded-lg font-bold flex items-center gap-2 ${allPassed ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-amber-100 text-amber-800 border border-amber-200'}`}>
                        {allPassed ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                        Tests Passed: {passedCount} / {CHECKLIST_ITEMS.length}
                    </div>
                </div>
            </div>

            {!allPassed && (
                <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg shadow-sm flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div>
                        <h3 className="text-amber-800 font-bold">Action Required</h3>
                        <p className="text-amber-700 text-sm mt-1">Fix issues before shipping. The deployment route is strictly locked until all {CHECKLIST_ITEMS.length} verification checks are passed.</p>
                    </div>
                </div>
            )}

            <Card className="border-gray-200 shadow-sm">
                <CardHeader className="bg-gray-50/50 border-b border-gray-100">
                    <CardTitle className="text-xl">Pre-flight Checklist</CardTitle>
                    <CardDescription>Verify these core functionalities independently.</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="divide-y divide-gray-100">
                        {CHECKLIST_ITEMS.map((item) => {
                            const isChecked = !!checkedItems[item.id];
                            return (
                                <div
                                    key={item.id}
                                    className={`p-4 flex items-start gap-4 hover:bg-gray-50 transition-colors ${isChecked ? 'bg-green-50/30' : ''}`}
                                >
                                    <div className="pt-1">
                                        <input
                                            type="checkbox"
                                            id={item.id}
                                            checked={isChecked}
                                            onChange={() => toggleItem(item.id)}
                                            className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer mt-0.5"
                                        />
                                    </div>
                                    <label htmlFor={item.id} className="flex-1 cursor-pointer">
                                        <div className={`font-semibold text-lg ${isChecked ? 'text-gray-900' : 'text-gray-700'}`}>
                                            {item.label}
                                        </div>
                                        {item.hint && (
                                            <div className="flex items-start gap-1.5 mt-1.5 text-sm text-gray-500">
                                                <HelpCircle className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                                                <span className="italic">{item.hint}</span>
                                            </div>
                                        )}
                                    </label>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
                <CardFooter className="bg-gray-50/50 border-t border-gray-100 p-6 flex justify-end">
                    <Link
                        to="/prp/08-ship"
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-sm ${allPassed ? 'bg-primary text-white hover:bg-indigo-700 hover:shadow-md hover:-translate-y-0.5' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                        onClick={(e) => {
                            if (!allPassed) {
                                e.preventDefault();
                            }
                        }}
                    >
                        Proceed to Deployment <ArrowRight className="w-5 h-5" />
                    </Link>
                </CardFooter>
            </Card>
        </div>
    );
}
