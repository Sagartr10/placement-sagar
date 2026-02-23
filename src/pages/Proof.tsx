import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { CheckCircle2, Copy, Rocket, ShieldAlert, Award } from 'lucide-react';

const PRP_STEPS = [
    { id: 'step-1', label: 'Step 1: Project Setup & Style System' },
    { id: 'step-2', label: 'Step 2: Interactive Skill Toggles' },
    { id: 'step-3', label: 'Step 3: Real-time Score Engine' },
    { id: 'step-4', label: 'Step 4: Persistence Architecture' },
    { id: 'step-5', label: 'Step 5: Dynamic Preparation Plan' },
    { id: 'step-6', label: 'Step 6: Premium Export Suite' },
    { id: 'step-7', label: 'Step 7: Verification Checklist' },
    { id: 'step-8', label: 'Step 8: Final Deployment Gate' }
];

export default function Proof() {
    const [stepStatus, setStepStatus] = useState<Record<string, boolean>>({});
    const [links, setLinks] = useState({ lovable: '', github: '', deployed: '' });
    const [testChecklistPassed, setTestChecklistPassed] = useState(0);
    const [copied, setCopied] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Load steps
        const storedSteps = localStorage.getItem('prp_steps_completion');
        if (storedSteps) {
            try { setStepStatus(JSON.parse(storedSteps)); } catch (e) { }
        } else {
            const initial: Record<string, boolean> = {};
            PRP_STEPS.forEach(s => initial[s.id] = false);
            setStepStatus(initial);
        }

        // Load links
        const storedLinks = localStorage.getItem('prp_final_submission');
        if (storedLinks) {
            try { setLinks(JSON.parse(storedLinks)); } catch (e) { }
        }

        // Load checklist
        const loadChecklist = () => {
            const storedTests = localStorage.getItem('prp_test_checklist');
            if (storedTests) {
                try {
                    const checks = JSON.parse(storedTests);
                    setTestChecklistPassed(Object.values(checks).filter(Boolean).length);
                } catch (e) { }
            }
        };

        loadChecklist();
        setIsLoaded(true);
        window.addEventListener('storage', loadChecklist);
        return () => window.removeEventListener('storage', loadChecklist);
    }, []);

    const handleStepToggle = (id: string) => {
        const updated = { ...stepStatus, [id]: !stepStatus[id] };
        setStepStatus(updated);
        localStorage.setItem('prp_steps_completion', JSON.stringify(updated));
        window.dispatchEvent(new Event('prp-state-change'));
    };

    const handleLinkChange = (key: keyof typeof links, value: string) => {
        const updated = { ...links, [key]: value };
        setLinks(updated);
        localStorage.setItem('prp_final_submission', JSON.stringify(updated));
        window.dispatchEvent(new Event('prp-state-change'));
    };

    const isValidUrl = (urlString: string) => {
        if (!urlString) return false;
        try {
            const url = new URL(urlString);
            return url.protocol === 'http:' || url.protocol === 'https:';
        } catch (e) {
            return false;
        }
    };

    const areAllStepsCompleted = PRP_STEPS.every(s => stepStatus[s.id]);
    const areAllTestsPassed = testChecklistPassed === 10;
    const areAllLinksValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);

    const isShipped = areAllStepsCompleted && areAllTestsPassed && areAllLinksValid;

    const copyFinalSubmission = () => {
        const text = `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!isLoaded) return null;

    return (
        <div className="max-w-5xl mx-auto space-y-8 pt-6 pb-16 px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
                        <Award className="w-8 h-8 text-primary" /> Proof of Work
                    </h1>
                    <p className="mt-2 text-gray-600">Complete all requirements to unlock your Shipped status.</p>
                </div>
                <div>
                    {isShipped ? (
                        <div className="bg-green-100 text-green-800 border border-green-200 px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-sm text-lg uppercase tracking-wide animate-bounce">
                            <Rocket className="w-6 h-6" /> Shipped
                        </div>
                    ) : (
                        <div className="bg-amber-100 text-amber-800 border border-amber-200 px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-sm text-lg uppercase tracking-wide">
                            <ShieldAlert className="w-6 h-6" /> In Progress
                        </div>
                    )}
                </div>
            </div>

            {isShipped && (
                <div className="bg-gradient-to-br from-indigo-900 to-indigo-700 text-white p-8 rounded-2xl shadow-xl flex flex-col items-center text-center space-y-4 animate-in zoom-in duration-500">
                    <Rocket className="w-16 h-16 text-indigo-300" />
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold">You built a real product.</h2>
                        <div className="text-xl text-indigo-100 space-y-2">
                            <p>Not a tutorial. Not a clone.</p>
                            <p>A structured tool that solves a real problem.</p>
                        </div>
                        <p className="font-extrabold text-4xl mt-6 text-white pt-4">This is your proof of work.</p>
                    </div>
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <Card>
                        <CardHeader className="bg-gray-50/50 border-b border-gray-100">
                            <CardTitle>A. Step Completion Overview</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-gray-100">
                                {PRP_STEPS.map((step, idx) => {
                                    const completed = !!stepStatus[step.id];
                                    return (
                                        <div key={step.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <span className="text-gray-400 font-mono text-sm">{idx + 1}.</span>
                                                <span className={`font-medium ${completed ? 'text-gray-900' : 'text-gray-600'}`}>{step.label}</span>
                                            </div>
                                            <button
                                                onClick={() => handleStepToggle(step.id)}
                                                className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors ${completed ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                                            >
                                                {completed ? 'Completed' : 'Pending'}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="bg-gray-50/50 border-b border-gray-100">
                            <CardTitle>B. QA Checklist Status</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <span className="font-medium text-gray-700">Verification Tests Passed</span>
                                <span className={`font-bold px-4 py-2 rounded-lg ${areAllTestsPassed ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                    {testChecklistPassed} / 10
                                </span>
                            </div>
                            {!areAllTestsPassed && (
                                <p className="text-sm text-gray-500 mt-3 border-t pt-3">
                                    Complete verification on <a href="/prp/07-test" className="text-primary font-bold hover:underline">/prp/07-test</a>.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader className="bg-gray-50/50 border-b border-gray-100">
                            <CardTitle>C. Artifact Inputs</CardTitle>
                            <p className="text-sm text-gray-500">URLs must be valid to achieve "Shipped" status.</p>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Lovable Project Link</label>
                                <input
                                    type="url"
                                    value={links.lovable}
                                    onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                    placeholder="https://lovable.dev/..."
                                    className={`w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-primary outline-none transition-all ${links.lovable && !isValidUrl(links.lovable) ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">GitHub Repository Link</label>
                                <input
                                    type="url"
                                    value={links.github}
                                    onChange={(e) => handleLinkChange('github', e.target.value)}
                                    placeholder="https://github.com/..."
                                    className={`w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-primary outline-none transition-all ${links.github && !isValidUrl(links.github) ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Live Deployed URL</label>
                                <input
                                    type="url"
                                    value={links.deployed}
                                    onChange={(e) => handleLinkChange('deployed', e.target.value)}
                                    placeholder="https://..."
                                    className={`w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-primary outline-none transition-all ${links.deployed && !isValidUrl(links.deployed) ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="bg-gray-50/50 border-b border-gray-100">
                            <CardTitle>D. Submission Export</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                            <button
                                onClick={copyFinalSubmission}
                                disabled={!isShipped}
                                className={`w-full flex justify-center items-center gap-2 py-4 rounded-xl font-bold text-lg transition-all shadow-sm ${isShipped ? 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                            >
                                {copied ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                {copied ? 'Copied!' : 'Copy Final Submission'}
                            </button>
                            {!isShipped && (
                                <p className="text-center text-xs text-gray-400 mt-4 leading-relaxed">
                                    Unlock by completing all 8 steps, 10 tests, and providing 3 proof links.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
