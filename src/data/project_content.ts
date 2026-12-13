export interface ProjectContent {
    title?: string;
    problem: string;
    solution: string;
    result: string;
    technologies: string[];
}

export const projectContent: Record<string, ProjectContent> = {
    Analise_numeros: {
        title: "Number Analysis",
        problem: "A list of values needs a clear statistical summary.",
        solution: "A Python routine calculates the mean, minimum, maximum, and even values, then displays the results.",
        result: "[ADD METRIC]",
        technologies: ["Python"]
    },
    ApiLog: {
        title: "API Log Analyzer",
        problem: "Raw activity logs make unusual request patterns difficult to review.",
        solution: "A FastAPI service analyzes request frequency, sensitive endpoints, and access patterns. Suspicion scoring is a work in progress.",
        result: "Add measured detection quality: [ADD METRIC]",
        technologies: ["Python", "FastAPI", "REST API", "JSON"]
    },
    "banco-capital-client": {
        title: "Banco Capital Client",
        problem: "[ADD VERIFIED PROBLEM]",
        solution: "The repository provides a Python shell entry point. Add verified details about the client workflow.",
        result: "[ADD METRIC]",
        technologies: ["Python", "CLI"]
    },
    boraler: {
        title: "Reading Library",
        problem: "Readers need one place to discover books and organize their reading.",
        solution: "A virtual library combines local authentication, Open Library search, reading progress, notes, highlights, and personal collections.",
        result: "[ADD METRIC]",
        technologies: ["JavaScript", "Open Library API"]
    },
    CloudSystem: {
        title: "CloudSystem",
        problem: "Visitors need a clear overview of Cloud System services and contact information.",
        solution: "A Flask website presents the service information through responsive pages built with HTML, CSS, and JavaScript.",
        result: "[ADD METRIC]",
        technologies: ["Python", "Flask", "HTML", "CSS", "JavaScript"]
    },
    "Exercicio_F.D.P": {
        title: "Programming Fundamentals",
        problem: "Programming fundamentals require practice through small, focused problems.",
        solution: "A collection of Python exercises applies core programming concepts.",
        result: "[ADD METRIC]",
        technologies: ["Python"]
    },
    FINANCEPRO: {
        title: "FinancePro",
        problem: "Personal finances need a practical way to track expenses and profit.",
        solution: "A JavaFX desktop application organizes basic finance-management workflows.",
        result: "[ADD METRIC]",
        technologies: ["Java", "JavaFX"]
    },
    Genesis: {
        title: "Exoplanet Analysis",
        problem: "Comparing exoplanet data makes it difficult to identify promising candidates.",
        solution: "A Python project analyzes the PS dataset and ranks candidates with Gaussian probability models, using Earth as a reference.",
        result: "Add validation details for the ranking: [ADD METRIC]",
        technologies: ["Python", "Data analysis", "Probability"]
    },
    HandreyBot: {
        title: "Discord Music Bot",
        problem: "Discord communities need simple controls for shared music playback.",
        solution: "An educational Python bot supports playlist and playback commands in a Discord server.",
        result: "[ADD METRIC]",
        technologies: ["Python", "Discord", "YouTube"]
    },
    HandreyGama: {
        title: "Developer Profile",
        problem: "Visitors need a concise overview of a developer's focus and work.",
        solution: "A GitHub profile README presents technical interests, selected projects, and portfolio links.",
        result: "[ADD METRIC]",
        technologies: ["Markdown", "GitHub"]
    },
    OldPortifolio: {
        title: "Previous Portfolio",
        problem: "A developer needs a clear place to present skills, education, and projects.",
        solution: "A personal website combines portfolio content, responsive navigation, and GitHub project data.",
        result: "[ADD METRIC]",
        technologies: ["HTML", "CSS", "JavaScript", "GitHub API"]
    },
    PhoneMassShoterPy: {
        title: "Recruiting Follow-up Tool",
        problem: "Recruiting teams need to organize candidate follow-ups and avoid duplicate contacts.",
        solution: "A layered Python application connects contact records, WhatsApp API messaging, Supabase storage, and status tracking.",
        result: "[ADD METRIC]",
        technologies: ["Python", "Z-API", "Supabase"]
    },
    Portifolio: {
        title: "Portfolio Website",
        problem: "Project work and technical strengths need a single, easy-to-navigate showcase.",
        solution: "A responsive React and TypeScript portfolio presents work, education, and a live GitHub repository carousel.",
        result: "[ADD METRIC]",
        technologies: ["React", "TypeScript", "Chakra UI", "GSAP"]
    },
    PyGamesStore: {
        title: "PyGamesStore",
        problem: "A game catalog needs a structured way to manage store entries.",
        solution: "A Django project explores a manageable online store for games.",
        result: "[ADD METRIC]",
        technologies: ["Python", "Django"]
    },
    pykvision: {
        title: "Pykvision",
        problem: "Working with Hikvision ISAPI requires repeated HTTP, authentication, and XML handling.",
        solution: "A Python library wraps device requests, Digest Authentication, XML parsing, and typed device data.",
        result: "Add verified device coverage or usage data: [ADD METRIC]",
        technologies: ["Python", "Hikvision ISAPI", "HTTP", "XML"]
    },
    VibeNet: {
        title: "VibeNet",
        problem: "A retro social-network concept needs dynamic profiles, posts, and a timeline.",
        solution: "A browser-based simulation loads sample users and content from JSONPlaceholder and presents them in a 2000s-inspired interface.",
        result: "[ADD METRIC]",
        technologies: ["HTML", "CSS", "JavaScript", "JSONPlaceholder API"]
    }
};

export const fallbackProjectContent: ProjectContent = {
    problem: "Add a verified description of the problem this project addresses.",
    solution: "Add a concise summary of the implementation and its key technologies.",
    result: "[ADD METRIC]",
    technologies: []
};
