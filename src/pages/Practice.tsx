import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { ChevronRight, Code2, Play, CheckCircle2, Circle, Clock, ArrowLeft } from 'lucide-react';

interface Problem {
    id: string;
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    category: string;
    status: 'Todo' | 'Attempted' | 'Solved';
    description: string;
    timeLimit: string;
}

const MOCK_PROBLEMS: Problem[] = [
    {
        id: '1',
        title: 'Two Sum',
        difficulty: 'Easy',
        category: 'Arrays',
        status: 'Solved',
        description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.',
        timeLimit: '20 mins'
    },
    {
        id: '2',
        title: 'Longest Substring Without Repeating Characters',
        difficulty: 'Medium',
        category: 'Strings',
        status: 'Todo',
        description: 'Given a string s, find the length of the longest substring without repeating characters.\n\nA substring is a contiguous non-empty sequence of characters within a string.',
        timeLimit: '30 mins'
    },
    {
        id: '3',
        title: 'Maximum Subarray',
        difficulty: 'Medium',
        category: 'Arrays',
        status: 'Attempted',
        description: 'Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.\n\nA subarray is a contiguous part of an array.',
        timeLimit: '25 mins'
    },
    {
        id: '4',
        title: 'Climbing Stairs',
        difficulty: 'Easy',
        category: 'Dynamic Programming',
        status: 'Todo',
        description: 'You are climbing a staircase. It takes n steps to reach the top.\n\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
        timeLimit: '15 mins'
    },
    {
        id: '5',
        title: 'Merge Two Sorted Lists',
        difficulty: 'Easy',
        category: 'Linked Lists',
        status: 'Todo',
        description: 'You are given the heads of two sorted linked lists list1 and list2.\n\nMerge the two lists in a one sorted list. The list should be made by splicing together the nodes of the first two lists.\n\nReturn the head of the merged linked list.',
        timeLimit: '20 mins'
    },
    {
        id: '6',
        title: 'Binary Tree Level Order Traversal',
        difficulty: 'Medium',
        category: 'Trees',
        status: 'Todo',
        description: 'Given the root of a binary tree, return the level order traversal of its nodes\' values. (i.e., from left to right, level by level).',
        timeLimit: '30 mins'
    }
];

const CATEGORIES = ['All', 'Arrays', 'Strings', 'Dynamic Programming', 'Trees', 'Linked Lists'];

export default function Practice() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
    const [code, setCode] = useState('function solve() {\n  // write your code here\n}');

    const filteredProblems = selectedCategory === 'All'
        ? MOCK_PROBLEMS
        : MOCK_PROBLEMS.filter(p => p.category === selectedCategory);

    return (
        <div className="max-w-6xl mx-auto space-y-6 pt-4 pb-12">
            {!selectedProblem ? (
                <div className="animate-in fade-in duration-500">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                        <div>
                            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
                                <Code2 className="w-8 h-8 text-primary" /> Practice Problems
                            </h1>
                            <p className="mt-2 text-gray-600">Master algorithms and data structures with our curated collection of essential coding challenges.</p>
                        </div>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {CATEGORIES.map(category => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${selectedCategory === category
                                        ? 'bg-primary text-white shadow-md'
                                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Problem List */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                            <div className="col-span-1 text-center">Status</div>
                            <div className="col-span-6">Title</div>
                            <div className="col-span-2">Difficulty</div>
                            <div className="col-span-3 text-right">Category</div>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {filteredProblems.length > 0 ? filteredProblems.map(problem => (
                                <div
                                    key={problem.id}
                                    onClick={() => {
                                        setSelectedProblem(problem);
                                        setCode('function solve() {\n  // write your code here\n  // solving: ' + problem.title + '\n}');
                                    }}
                                    className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-indigo-50/50 cursor-pointer transition-colors group"
                                >
                                    <div className="col-span-1 flex justify-center">
                                        {problem.status === 'Solved' ? <CheckCircle2 className="w-5 h-5 text-green-500" /> :
                                            problem.status === 'Attempted' ? <Clock className="w-5 h-5 text-amber-500" /> :
                                                <Circle className="w-5 h-5 text-gray-300" />}
                                    </div>
                                    <div className="col-span-6 font-semibold text-gray-900 group-hover:text-primary transition-colors flex items-center gap-2">
                                        {problem.title}
                                    </div>
                                    <div className="col-span-2">
                                        <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${problem.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                                problem.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700' :
                                                    'bg-red-100 text-red-700'
                                            }`}>
                                            {problem.difficulty}
                                        </span>
                                    </div>
                                    <div className="col-span-3 flex justify-end items-center gap-2 text-sm text-gray-500 font-medium">
                                        {problem.category}
                                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
                                    </div>
                                </div>
                            )) : (
                                <div className="p-12 text-center text-gray-500">
                                    No practice problems found in this category.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ) : (
                // Mock Solve Environment
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <button
                        onClick={() => setSelectedProblem(null)}
                        className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Problems
                    </button>

                    <div className="grid lg:grid-cols-2 gap-6 h-[70vh] min-h-[600px]">
                        {/* Problem Description */}
                        <Card className="h-full flex flex-col border-gray-200 shadow-sm overflow-hidden bg-white">
                            <CardHeader className="bg-gray-50/50 border-b border-gray-100 pb-4">
                                <div className="flex justify-between items-start gap-4">
                                    <div>
                                        <CardTitle className="text-2xl text-gray-900">{selectedProblem.title}</CardTitle>
                                        <div className="mt-3 flex items-center gap-3">
                                            <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${selectedProblem.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                                    selectedProblem.difficulty === 'Medium' ? 'bg-amber-100 text-amber-700' :
                                                        'bg-red-100 text-red-700'
                                                }`}>
                                                {selectedProblem.difficulty}
                                            </span>
                                            <span className="text-xs font-bold text-gray-600 bg-gray-200 px-2.5 py-1 rounded-md">
                                                {selectedProblem.category}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-sm font-bold text-gray-500 flex items-center gap-1.5 shrink-0 bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200">
                                        <Clock className="w-4 h-4" /> {selectedProblem.timeLimit}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1 overflow-auto p-6 prose prose-indigo max-w-none">
                                {selectedProblem.description.split('\n').map((para, idx) => (
                                    <p key={idx} className="text-gray-700 leading-relaxed mb-4">{para}</p>
                                ))}
                            </CardContent>
                        </Card>

                        {/* Code Editor Mock */}
                        <Card className="h-full flex flex-col shadow-sm overflow-hidden bg-[#0d1117] border-gray-800">
                            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 bg-[#0d1117]/80 text-gray-400 text-sm font-mono">
                                <div className="flex items-center gap-2">
                                    <Code2 className="w-4 h-4" /> main.js
                                </div>
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                </div>
                            </div>
                            <div className="flex-1 p-4">
                                <textarea
                                    className="w-full h-full bg-transparent text-gray-300 font-mono text-sm resize-none outline-none leading-loose selection:bg-indigo-500/30 line-height-10"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    spellCheck={false}
                                />
                            </div>
                            <div className="p-4 border-t border-gray-800 flex justify-end gap-3 bg-[#0d1117]">
                                <button className="px-6 py-2.5 rounded-xl font-bold text-gray-300 bg-gray-800 hover:bg-gray-700 transition">
                                    Run Code
                                </button>
                                <button className="px-6 py-2.5 rounded-xl font-bold text-white bg-primary hover:bg-indigo-600 flex items-center gap-2 shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5">
                                    <Play className="w-4 h-4 fill-current" /> Submit Solution
                                </button>
                            </div>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    );
}
