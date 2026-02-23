import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ResponsiveContainer } from 'recharts';
import { ArrowRight, Calendar, Clock, CheckCircle2 } from 'lucide-react';

const mockRadarData = [
    { subject: 'DSA', value: 75, fullMark: 100, grid20: 20, grid40: 40, grid60: 60, grid80: 80, grid100: 100 },
    { subject: 'System Design', value: 60, fullMark: 100, grid20: 20, grid40: 40, grid60: 60, grid80: 80, grid100: 100 },
    { subject: 'Communication', value: 80, fullMark: 100, grid20: 20, grid40: 40, grid60: 60, grid80: 80, grid100: 100 },
    { subject: 'Resume', value: 85, fullMark: 100, grid20: 20, grid40: 40, grid60: 60, grid80: 80, grid100: 100 },
    { subject: 'Aptitude', value: 70, fullMark: 100, grid20: 20, grid40: 40, grid60: 60, grid80: 80, grid100: 100 },
];



const mockAssessments = [
    { title: 'DSA Mock Test', time: 'Tomorrow, 10:00 AM' },
    { title: 'System Design Review', time: 'Wed, 2:00 PM' },
    { title: 'HR Interview Prep', time: 'Friday, 11:00 AM' },
];

const dayStatus = [
    { day: 'Mon', active: true },
    { day: 'Tue', active: true },
    { day: 'Wed', active: false },
    { day: 'Thu', active: true },
    { day: 'Fri', active: true },
    { day: 'Sat', active: false },
    { day: 'Sun', active: false },
];

const SkillRadar = ({ data }: { data: any[] }) => {
    const cx = 140;
    const cy = 130;
    const outerRadius = 85;

    // Calculate polar coordinates for a point
    const getPoint = (index: number, value: number, radius: number) => {
        const angle = (Math.PI * 2 * index) / 5 - Math.PI / 2;
        const r = (value / 100) * radius;
        return {
            x: cx + r * Math.cos(angle),
            y: cy + r * Math.sin(angle)
        };
    };

    // Generate path for a polygon
    const getPath = (radius: number, values?: number[]) => {
        return Array.from({ length: 5 }).map((_, i) => {
            const p = getPoint(i, values ? values[i] : 100, radius);
            return `${p.x},${p.y}`;
        }).join(' ');
    };

    return (
        <svg width="280" height="260" viewBox="0 0 280 260" className="overflow-visible">
            {/* Grid Levels */}
            {[20, 40, 60, 80, 100].map((v) => (
                <polygon
                    key={v}
                    points={getPath((v / 100) * outerRadius)}
                    fill="none"
                    stroke="#f1f5f9"
                    strokeWidth="1"
                />
            ))}

            {/* Axis Lines */}
            {Array.from({ length: 5 }).map((_, i) => {
                const p = getPoint(i, 100, outerRadius);
                return (
                    <line
                        key={i}
                        x1={cx}
                        y1={cy}
                        x2={p.x}
                        y2={p.y}
                        stroke="#f1f5f9"
                        strokeWidth="1"
                    />
                );
            })}

            {/* Data Polygon */}
            <polygon
                points={getPath(outerRadius, data.map(d => d.value))}
                fill="#4f46e5"
                fillOpacity="0.4"
                stroke="#4f46e5"
                strokeWidth="2.5"
                style={{ fill: '#4f46e5', fillOpacity: 0.4 }}
            />

            {/* Labels */}
            {data.map((d, i) => {
                const p = getPoint(i, 100, outerRadius + 25);
                return (
                    <text
                        key={i}
                        x={p.x}
                        y={p.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="text-[10px] font-medium fill-gray-500"
                    >
                        {d.subject}
                    </text>
                );
            })}
        </svg>
    );
};

export default function Dashboard() {
    const [offset, setOffset] = useState(0);
    const score = 72;
    const radius = 65;
    const circumference = 2 * Math.PI * radius;

    useEffect(() => {
        // Animation effect for the SVG circle
        const progressOffset = circumference - (score / 100) * circumference;
        const timer = setTimeout(() => setOffset(progressOffset), 100);
        return () => clearTimeout(timer);
    }, [circumference, score]);

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <div>
                <h1 className="text-2xl font-bold text-[#0B1120]">Dashboard</h1>
                <p className="mt-1 text-sm text-gray-400">Welcome back, here is your placement preparation overview.</p>
            </div>

            {/* 2-column grid on desktop, single column on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* 1. Overall Readiness */}
                <Card className="flex flex-col items-center justify-center p-8 text-center border-gray-100 shadow-sm rounded-xl">
                    <CardHeader className="pb-4 w-full text-left">
                        <CardTitle className="text-sm font-medium text-gray-600">Overall Readiness</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center pt-2 w-full">
                        <div className="relative w-48 h-48 flex items-center justify-center">
                            {/* Background Circle */}
                            <svg className="absolute top-0 left-0 w-full h-full transform -rotate-90">
                                <circle
                                    cx="96"
                                    cy="96"
                                    r={radius}
                                    className="stroke-gray-100"
                                    strokeWidth="12"
                                    fill="transparent"
                                />
                                {/* Progress Circle */}
                                <circle
                                    cx="96"
                                    cy="96"
                                    r={radius}
                                    className="stroke-primary drop-shadow-md transition-all duration-1000 ease-out"
                                    strokeWidth="12"
                                    fill="transparent"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={offset || circumference}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="flex flex-col items-center">
                                <span className="text-5xl font-extrabold text-gray-900">{score}</span>
                                <span className="text-sm text-gray-500 font-medium">/100</span>
                            </div>
                        </div>
                        <p className="mt-6 text-gray-600 font-medium tracking-wide text-sm uppercase">Readiness Score</p>
                    </CardContent>
                </Card>

                {/* 2. Skill Breakdown */}
                <Card className="border-gray-100 shadow-sm rounded-xl flex flex-col">
                    <CardHeader className="pb-0 w-full text-left pt-6 pl-6">
                        <CardTitle className="text-sm font-medium text-gray-600">Skill Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px] w-full mt-4 flex items-center justify-center">
                        <SkillRadar data={mockRadarData} />
                    </CardContent>
                </Card>

                {/* 2. Continue Practice */}
                <Card className="border-gray-100 shadow-sm rounded-xl">
                    <CardHeader className="pb-4 pt-6 pl-6">
                        <CardTitle className="text-sm font-medium text-gray-600">Continue Practice</CardTitle>
                    </CardHeader>
                    <CardContent className="px-6 pb-6">
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-semibold text-lg text-gray-800">Dynamic Programming</span>
                            <span className="text-sm text-gray-500 font-medium">3/10 completed</span>
                        </div>

                        <div className="w-full bg-gray-100 rounded-full h-3 mb-8 overflow-hidden">
                            <div
                                className="bg-primary h-3 rounded-full transition-all duration-1000"
                                style={{ width: '30%' }}
                            ></div>
                        </div>

                        <button className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white py-3 px-4 rounded-lg font-medium transition-colors">
                            Continue <ArrowRight className="w-4 h-4" />
                        </button>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    {/* 4. Weekly Goals */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle>Weekly Goals</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-gray-700">Problems Solved: <strong className="text-gray-900">12/20</strong> this week</span>
                                <CheckCircle2 className="w-5 h-5 text-gray-400" />
                            </div>

                            <div className="w-full bg-gray-100 rounded-full h-2 mb-6 overflow-hidden">
                                <div
                                    className="bg-green-500 h-2 rounded-full transition-all duration-1000"
                                    style={{ width: '60%' }}
                                ></div>
                            </div>

                            <div className="flex justify-between items-center px-2">
                                {dayStatus.map((d, i) => (
                                    <div key={i} className="flex flex-col items-center gap-2">
                                        <div
                                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold
                        ${d.active
                                                    ? 'bg-primary/10 text-primary border border-primary/20'
                                                    : 'bg-gray-50 text-gray-400 border border-gray-100'}`}
                                        >
                                            {d.day.charAt(0)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* 5. Upcoming Assessments */}
                    <Card className="border-gray-100 shadow-sm rounded-xl h-full">
                        <CardHeader className="pb-4 pt-6 pl-6">
                            <CardTitle className="text-sm font-medium text-gray-600">Upcoming Assessments</CardTitle>
                        </CardHeader>
                        <CardContent className="px-6 pb-6 pt-2">
                            <ul className="space-y-3">
                                {mockAssessments.map((assessment, idx) => (
                                    <li key={idx} className="flex items-center gap-4 p-3 rounded-xl border border-gray-100 bg-gray-50/50 hover:border-primary/30 transition-colors">
                                        <div className="bg-white p-2 border border-gray-100 rounded-lg text-primary shadow-sm">
                                            <Calendar className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-sm text-gray-900">{assessment.title}</h4>
                                            <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-500">
                                                <Clock className="w-3.5 h-3.5" />
                                                {assessment.time}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </div>
    );
}
