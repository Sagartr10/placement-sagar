export interface ExtractedSkills {
    coreCS: string[];
    languages: string[];
    web: string[];
    data: string[];
    cloud: string[];
    testing: string[];
    other: string[];
}

export interface CompanyIntel {
    name: string;
    industry: string;
    size: 'Startup (<200)' | 'Mid-size (200-2000)' | 'Enterprise (2000+)';
    hiringFocus: string;
}

export interface AnalysisRecord {
    id: string;
    createdAt: number;
    company: string;
    role: string;
    jdText: string;
    extractedSkills: ExtractedSkills;
    skillConfidenceMap: Record<string, 'know' | 'practice'>;
    companyIntel?: CompanyIntel;
    plan7Days: { day: string; focus: string; tasks: string[] }[];
    roundMapping: { roundTitle: string; focusAreas: string[]; whyItMatters: string }[];
    checklist: { roundTitle: string; items: string[] }[];
    questions: string[];
    baseScore: number;
    finalScore: number;
    updatedAt: string;
}

const SKILL_DICTIONARY = {
    coreCS: /\b(DSA|OOP|DBMS|OS|Networks|Operating Systems|Data Structures|Algorithms)\b/gi,
    languages: /\b(Java|Python|JavaScript|TypeScript|C\+\+|C#|Go|C)\b/gi,
    web: /\b(React|Next\.js|Node\.js|Express|REST|GraphQL|HTML|CSS|Frontend|Backend)\b/gi,
    data: /\b(SQL|MongoDB|PostgreSQL|MySQL|Redis|Database|NoSQL)\b/gi,
    cloudDevOps: /\b(AWS|Azure|GCP|Docker|Kubernetes|CI\/CD|Linux|DevOps)\b/gi,
    testing: /\b(Selenium|Cypress|Playwright|JUnit|PyTest|Jest|Testing)\b/gi,
};

export function extractSkills(jdText: string): ExtractedSkills {
    const extracted: ExtractedSkills = {
        coreCS: [],
        languages: [],
        web: [],
        data: [],
        cloud: [],
        testing: [],
        other: [],
    };

    if (!jdText) return extracted;

    const findMatches = (regex: RegExp) => {
        const matches = [...jdText.matchAll(regex)].map(m => m[0]);
        const uniqueLower = Array.from(new Set(matches.map(m => m.toLowerCase())));
        return uniqueLower.map(l => {
            const orig = matches.find(m => m.toLowerCase() === l);
            return orig || l;
        });
    };

    extracted.coreCS = findMatches(SKILL_DICTIONARY.coreCS);
    extracted.languages = findMatches(SKILL_DICTIONARY.languages);
    extracted.web = findMatches(SKILL_DICTIONARY.web);
    extracted.data = findMatches(SKILL_DICTIONARY.data);
    extracted.cloud = findMatches(SKILL_DICTIONARY.cloudDevOps);
    extracted.testing = findMatches(SKILL_DICTIONARY.testing);

    // Default behavior if no skills detected
    const totalSkills = extracted.coreCS.length + extracted.languages.length + extracted.web.length + extracted.data.length + extracted.cloud.length + extracted.testing.length;
    if (totalSkills === 0) {
        extracted.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    return extracted;
}

export function calculateReadinessScore(company: string, role: string, jdText: string, skills: ExtractedSkills): number {
    let score = 35; // Base score

    let categoriesPresent = 0;
    if (skills.coreCS.length > 0) categoriesPresent++;
    if (skills.languages.length > 0) categoriesPresent++;
    if (skills.web.length > 0) categoriesPresent++;
    if (skills.data.length > 0) categoriesPresent++;
    if (skills.cloud.length > 0) categoriesPresent++;
    if (skills.testing.length > 0) categoriesPresent++;
    if (skills.other && skills.other.length > 0 && categoriesPresent === 0) {
        categoriesPresent = 1; // Give some weight for 'other'
    }

    // +5 per category, max 30
    score += Math.min(categoriesPresent * 5, 30);

    if (company && company.trim().length > 0) score += 10;
    if (role && role.trim().length > 0) score += 10;
    if (jdText && jdText.length > 800) score += 10;

    return Math.min(score, 100);
}

export function inferCompanyIntel(companyName: string): CompanyIntel {
    const name = companyName ? companyName.trim() : "Unknown Company";
    const lowerName = name.toLowerCase();

    // Heuristic Lists
    const enterpriseKeywords = ['amazon', 'infosys', 'tcs', 'wipro', 'google', 'microsoft', 'meta', 'apple', 'netflix', 'cognizant', 'ibm', 'accenture', 'capgemini', 'oracle', 'cisco', 'deloitte'];
    const midSizeKeywords = ['zoho', 'freshworks', 'postman', 'browserstack', 'swiggy', 'zomato', 'razorpay', 'cred', 'meesho', 'zerodha'];

    let size: 'Startup (<200)' | 'Mid-size (200-2000)' | 'Enterprise (2000+)' = 'Startup (<200)';
    let hiringFocus = 'Practical problem solving + stack depth';

    if (enterpriseKeywords.some(k => lowerName.includes(k))) {
        size = 'Enterprise (2000+)';
        hiringFocus = 'Structured DSA + core CS fundamentals';
    } else if (midSizeKeywords.some(k => lowerName.includes(k))) {
        size = 'Mid-size (200-2000)';
        hiringFocus = 'Strong coding ability + domain context + shipping speed';
    }

    // Heuristically infer industry if obviously available
    let industry = "Technology Services";
    if (lowerName.includes('bank') || lowerName.includes('finance') || lowerName.includes('capital')) industry = "FinTech / Banking";
    else if (lowerName.includes('health') || lowerName.includes('med')) industry = "HealthTech";
    else if (lowerName.includes('retail') || lowerName.includes('mart') || lowerName.includes('shop')) industry = "E-Commerce / Retail";

    return {
        name: name,
        industry,
        size,
        hiringFocus
    };
}

export function generateRoundMapping(skills: ExtractedSkills, intel: CompanyIntel) {
    const hasTech = skills.web.length > 0 || skills.data.length > 0 || skills.cloud.length > 0;
    let rounds: { roundTitle: string; focusAreas: string[]; whyItMatters: string }[] = [];
    let checklist: { roundTitle: string; items: string[] }[] = [];

    if (intel.size === 'Enterprise (2000+)') {
        rounds = [
            {
                roundTitle: "Round 1: Online Test",
                whyItMatters: "Enterprises use high-volume automated filtering to test raw logical floor and baseline speed.",
                focusAreas: ["Aptitude", "DSA"]
            },
            {
                roundTitle: "Round 2: Technical (DSA + Core CS)",
                whyItMatters: "Focuses on your foundational computer science knowledge and ability to write optimal code without IDE assistance.",
                focusAreas: ["Core CS", "Algorithm Optimization"]
            },
            {
                roundTitle: "Round 3: Tech + Projects",
                whyItMatters: "Evaluates your hands-on experience and architectural understanding applied to scale.",
                focusAreas: ["Projects", "System Design"]
            },
            {
                roundTitle: "Round 4: Managerial / HR",
                whyItMatters: "Assesses culture fit, leadership principles, and long-term retention likelihood.",
                focusAreas: ["Behavioral", "Culture Fit"]
            }
        ];
        checklist = [
            {
                roundTitle: "Round 1: Online Test",
                items: [
                    "Complete 2 Mock Aptitude tests",
                    "Practice standard arrays/strings algorithms (Easy/Medium)",
                    "Review Quantitative Aptitude formulas"
                ]
            },
            {
                roundTitle: "Round 2: Technical (DSA + Core CS)",
                items: [
                    "Revise Big O Time & Space Complexities",
                    "Solve 5 Medium level problems on Trees & Graphs",
                    "Review OS (Threading) and DBMS (Normalization) principles"
                ]
            },
            {
                roundTitle: "Round 3: Tech + Projects",
                items: [
                    "Prepare structured introductions for your top 2 projects",
                    "Review System Design basics (Scaling, Load Balancing)",
                    hasTech ? `Deep dive into: ${[...skills.web, ...skills.cloud].slice(0, 3).join(", ")}` : "Prepare to discuss your primary language in depth"
                ]
            },
            {
                roundTitle: "Round 4: Managerial / HR",
                items: [
                    "Format behavioral answers using the STAR method",
                    "Prepare answer for 'Why this company?'",
                    "Have 3 thoughtful questions ready to ask the interviewer"
                ]
            }
        ];
    } else {
        rounds = [
            {
                roundTitle: "Round 1: Practical coding",
                whyItMatters: "Startups prioritize immediate shipping capability over theoretical knowledge.",
                focusAreas: ["Hands-on Coding", "Speed"]
            },
            {
                roundTitle: "Round 2: System discussion",
                whyItMatters: "Evaluates how you collaborate with existing team members and how you reason about architectural decisions.",
                focusAreas: ["System Architecture", "Collaboration"]
            },
            {
                roundTitle: "Round 3: Culture fit",
                whyItMatters: "Startups look for high agency, passion vectors, and alignment with the core mission.",
                focusAreas: ["Agency", "Mission Alignment"]
            }
        ];
        checklist = [
            {
                roundTitle: "Round 1: Practical coding",
                items: [
                    hasTech ? `Build a small CRUD module using ${skills.web[0] || 'your core stack'}` : "Practice rapid problem solving",
                    "Review your personal Git workflow",
                    "Familiarize yourself with writing tests for your code"
                ]
            },
            {
                roundTitle: "Round 2: System discussion",
                items: [
                    "Prepare to aggressively defend your tech choices on your resume",
                    "Review edge case handling and data validation",
                    "Practice thinking aloud while solving problems"
                ]
            },
            {
                roundTitle: "Round 3: Culture fit",
                items: [
                    "Research the product and market deeply",
                    "Prepare to discuss times you showed extreme ownership",
                    "Formulate strong opinions on industry trends"
                ]
            }
        ];
    }
    return { roundMapping: rounds, checklist };
}

export function generatePlan(skills: ExtractedSkills) {
    const hasFrontend = skills.web.some(s => /react|next/i.test(s));
    const hasBackend = skills.web.some(s => /node|express/i.test(s)) || skills.data.length > 0;

    return [
        { day: 'Day 1-2', focus: 'Foundations', tasks: ['Review Basics', 'Core CS Fundamentals'] },
        { day: 'Day 3-4', focus: 'Deep Dive', tasks: ['Intensive DSA', 'Coding Practice'] },
        { day: 'Day 5', focus: 'Alignment', tasks: [`Project Alignment: ${hasFrontend ? 'Frontend Review' : (hasBackend ? 'API/Database Review' : 'Core Logic Review')}`] },
        { day: 'Day 6', focus: 'Mock Interviews', tasks: ['Mock Technical', 'Behavioral Prep'] },
        { day: 'Day 7', focus: 'Revision', tasks: ['Final Revision', 'Weak Area Mitigation'] },
    ];
}

export function generateQuestions(skills: ExtractedSkills) {
    let q: string[] = [];

    if (skills.web.some(s => /react/i.test(s))) q.push("Explain state management options in React and when to use Context API vs Redux.");
    if (skills.data.some(s => /sql/i.test(s))) q.push("Explain indexing in SQL databases and in what scenarios it can negatively impact performance.");
    if (skills.coreCS.some(s => /dsa/i.test(s)) || skills.languages.length > 0) q.push("How would you optimize search in a highly scaled, sorted dataset?");
    if (skills.cloud.some(s => /docker/i.test(s))) q.push("Explain the difference between a Virtual Machine and a Docker container.");
    if (skills.cloud.some(s => /ci\/cd|aws|azure/i.test(s))) q.push("Describe a continuous integration pipeline and its benefits.");
    if (skills.languages.some(s => /java|c\+\+|c#/i.test(s))) q.push("Explain Object-Oriented Programming principles: Polymorphism, Inheritance, Encapsulation, and Abstraction.");
    if (skills.testing.length > 0) q.push(`How do you approach writing tests for a complex feature using frameworks like ${skills.testing[0] || 'Jest'}?`);

    if (skills.other && skills.other.length > 0) {
        q.push("Can you describe a challenging project you have worked on?");
        q.push("How do you communicate technical requirements to non-technical stakeholders?");
    }

    const generals = [
        "What is the most challenging technical problem you've solved recently?",
        "Describe a time you had to learn a new technology quickly.",
        "How do you ensure the code you write is maintainable?",
        "Explain what happens when you type a URL into a browser.",
        "How do you handle disagreements with team members on technical designs?",
        "Describe a situation where a project failed and what you learned."
    ];

    q = [...q, ...generals];
    return q.slice(0, 10);
}

export function analyzeJob(company: string, role: string, jdText: string): AnalysisRecord {
    const extractedSkills = extractSkills(jdText);
    const score = calculateReadinessScore(company, role, jdText, extractedSkills);
    const plan7Days = generatePlan(extractedSkills);
    const questions = generateQuestions(extractedSkills);

    const companyIntel = inferCompanyIntel(company);
    const { roundMapping, checklist } = generateRoundMapping(extractedSkills, companyIntel);

    const skillConfidenceMap: Record<string, 'know' | 'practice'> = {};
    let skillCount = 0;
    Object.values(extractedSkills).forEach(categorySkills => {
        categorySkills.forEach((skill: string) => {
            skillConfidenceMap[skill] = 'practice';
            skillCount++;
        });
    });

    // Initial finalScore should reflect that all skills are "practice" (-2 each)
    // Formula: baseScore + (knowCount * 2) - (practiceCount * 2)
    // Since knowCount = 0 and practiceCount = skillCount:
    let initialFinalScore = score - (skillCount * 2);
    initialFinalScore = Math.max(0, Math.min(100, initialFinalScore));

    const now = new Date().toISOString();

    return {
        id: crypto.randomUUID(),
        createdAt: Date.now(),
        company: company || "",
        role: role || "",
        jdText,
        extractedSkills,
        skillConfidenceMap,
        companyIntel,
        plan7Days,
        roundMapping,
        checklist,
        questions,
        baseScore: score,
        finalScore: initialFinalScore,
        updatedAt: now
    };
}
