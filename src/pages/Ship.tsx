import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Rocket, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';

export default function Ship() {
    const [isLocked, setIsLocked] = useState(true);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const checkState = () => {
            const steps = JSON.parse(localStorage.getItem('prp_steps_completion') || '{}');
            const allSteps = Object.values(steps).length === 8 && Object.values(steps).every(Boolean);

            const tests = JSON.parse(localStorage.getItem('prp_test_checklist') || '{}');
            const allTests = Object.values(tests).filter(Boolean).length === 10;

            const links = JSON.parse(localStorage.getItem('prp_final_submission') || '{}');
            const isValidUrl = (u: string) => {
                try { return Boolean(new URL(u)); } catch (e) { return false; }
            };
            const allLinks = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);

            setIsLocked(!(allSteps && allTests && allLinks));
        };

        checkState();
        setIsLoaded(true);
        window.addEventListener('prp-state-change', checkState);
        window.addEventListener('storage', checkState);
        return () => {
            window.removeEventListener('prp-state-change', checkState);
            window.removeEventListener('storage', checkState);
        };
    }, []);

    if (!isLoaded) return null;

    if (isLocked) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
                <div className="bg-red-50 text-red-600 p-6 rounded-full mb-6">
                    <Lock className="w-16 h-16" />
                </div>
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Deployment Locked</h1>
                <p className="text-xl text-gray-600 mb-8 max-w-lg text-center">
                    You cannot ship this version until all 10 independent verification checks are manually passed.
                </p>
                <Link
                    to="/prp/07-test"
                    className="flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg hover:-translate-y-1"
                >
                    <ArrowLeft className="w-5 h-5" /> Return to Test Checklist
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 pt-4 pb-12">
            <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center shadow-inner">
                    <Rocket className="w-10 h-10" />
                </div>
                <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">Ready for Production</h1>
                <p className="text-xl text-gray-600 max-w-2xl">
                    All 10 verification criteria have been successfully confirmed. The Placement Readiness Platform is certified for prime time.
                </p>
            </div>

            <Card className="border-green-200 shadow-lg bg-gradient-to-br from-green-50 to-white">
                <CardHeader>
                    <CardTitle className="text-2xl text-green-900 flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6" /> Quality Assurance Passed
                    </CardTitle>
                    <CardDescription className="text-green-700">
                        Zero regressions found in the Job Analyzer hardening logic.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="bg-white p-6 rounded-xl border border-green-100 shadow-sm space-y-4">
                        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                            <span className="font-semibold text-gray-600">Schema Integrity</span>
                            <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Verified</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                            <span className="font-semibold text-gray-600">Validation Thresholds</span>
                            <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Verified</span>
                        </div>
                        <div className="flex justify-between items-center pb-2">
                            <span className="font-semibold text-gray-600">State Persistence</span>
                            <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Verified</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="text-center mt-12">
                <button className="bg-primary hover:bg-indigo-700 text-white px-10 py-5 rounded-full font-extrabold text-lg shadow-xl hover:shadow-primary/30 transition-all hover:scale-105 inline-flex items-center gap-3">
                    <Rocket className="w-6 h-6" /> Deploy to Vercel
                </button>
            </div>
        </div>
    );
}
