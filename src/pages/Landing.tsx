import { Code2, Video, LineChart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
    const features = [
        {
            title: "Practice Problems",
            description: "Hone your coding skills with our curated set of algorithmic challenges.",
            icon: Code2,
        },
        {
            title: "Mock Interviews",
            description: "Experience real-world interview scenarios and get actionable feedback.",
            icon: Video,
        },
        {
            title: "Track Progress",
            description: "Monitor your growth with detailed analytics and personalized insights.",
            icon: LineChart,
        },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-white">
            {/* Navbar Placeholder */}
            <header className="px-8 py-6 flex justify-between items-center border-b border-gray-100">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">P</span>
                    </div>
                    <span className="text-xl font-bold text-gray-900">Placement Prep</span>
                </div>
                <Link
                    to="/dashboard"
                    className="text-primary font-medium hover:text-indigo-700 transition"
                >
                    Sign In
                </Link>
            </header>

            {/* Hero Section */}
            <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-gray-50/50">
                <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
                    Ace Your Placement
                </h1>
                <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Practice, assess, and prepare for your dream job. The ultimate platform to streamline your interview readiness.
                </p>
                <Link
                    to="/dashboard"
                    className="bg-primary hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 shadow-lg shadow-primary/30 transition-all hover:scale-105"
                >
                    Get Started <ArrowRight className="w-5 h-5" />
                </Link>
            </main>

            {/* Features Grid */}
            <section className="py-24 px-8 bg-white max-w-7xl mx-auto w-full">
                <div className="grid md:grid-cols-3 gap-12">
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <div key={feature.title} className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-shadow">
                                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
                                    <Icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 text-center border-t border-gray-200 bg-gray-50">
                <p className="text-gray-500 font-medium">
                    &copy; {new Date().getFullYear()} Placement Prep. All rights reserved.
                </p>
            </footer>
        </div>
    );
}
