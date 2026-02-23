import { Card, CardContent } from '../components/ui/card';
import { Download, FileText, Database, Map, PenTool, ExternalLink } from 'lucide-react';

const RESOURCES = [
    { title: 'Ultimate DSA Roadmap', description: 'A comprehensive week-by-week guide to master Data Structures and Algorithms.', icon: Map, color: 'text-indigo-600', bg: 'bg-indigo-100', type: 'PDF', size: '2.4 MB' },
    { title: 'Premium Resume Templates', description: 'ATS-friendly templates designed specifically for software engineering roles.', icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-100', type: 'ZIP', size: '5.1 MB' },
    { title: 'System Design Cheatsheet', description: 'Quick references for databases, caching, load balancing, and microservices.', icon: Database, color: 'text-blue-600', bg: 'bg-blue-100', type: 'PDF', size: '1.8 MB' },
    { title: 'HR Interview Guide', description: 'Top 50 behavioral questions and how to structure your answers using the STAR method.', icon: PenTool, color: 'text-amber-600', bg: 'bg-amber-100', type: 'PDF', size: '3.2 MB' },
];

export default function Resources() {
    return (
        <div className="max-w-6xl mx-auto space-y-8 pt-4 pb-12">
            <div>
                <h1 className="text-2xl font-bold text-[#0B1120]">Resources</h1>
                <p className="mt-1 text-sm text-gray-400">Study materials, roadmaps, and high-yield preparation guides.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {RESOURCES.map((resource, idx) => {
                    const Icon = resource.icon;
                    return (
                        <Card key={idx} className="border-gray-100 shadow-sm rounded-xl overflow-hidden group hover:border-indigo-200 transition-colors flex flex-col">
                            <CardContent className="p-6 flex-1 flex flex-col">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${resource.bg} ${resource.color}`}>
                                    <Icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">{resource.title}</h3>
                                <p className="text-sm text-gray-600 mb-6 flex-1">{resource.description}</p>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                                        <span className="bg-gray-100 px-2 py-1 rounded-md">{resource.type}</span>
                                        <span>{resource.size}</span>
                                    </div>
                                    <button className="flex items-center justify-center p-2 rounded-lg bg-gray-50 hover:bg-indigo-50 text-gray-500 hover:text-indigo-600 transition-colors" title="Download Resource">
                                        <Download className="w-4 h-4" />
                                    </button>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <Card className="bg-indigo-900 border-none rounded-2xl shadow-lg mt-8 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Database className="w-32 h-32 text-white" />
                </div>
                <CardContent className="p-8 md:p-12 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-2">Need mock interviews?</h2>
                        <p className="text-indigo-200 max-w-lg">Pair up with peers or industry experts to practice your technical communication and problem solving under pressure.</p>
                    </div>
                    <button className="whitespace-nowrap px-6 py-3 rounded-xl bg-white text-indigo-900 font-bold hover:bg-indigo-50 transition-colors flex items-center gap-2 shadow-sm">
                        Find a Partner <ExternalLink className="w-4 h-4" />
                    </button>
                </CardContent>
            </Card>
        </div>
    );
}
