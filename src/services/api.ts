export interface GitHubRepository {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    language: string | null;
    topics: string[];
}

function isGitHubRepository(value: unknown): value is GitHubRepository {
    if (typeof value !== "object" || value === null) return false;

    const repository = value as Record<string, unknown>;
    return (
        typeof repository.id === "number" &&
        typeof repository.name === "string" &&
        (typeof repository.description === "string" || repository.description === null) &&
        typeof repository.html_url === "string" &&
        (typeof repository.language === "string" || repository.language === null) &&
        Array.isArray(repository.topics) &&
        repository.topics.every((topic) => typeof topic === "string")
    );
}

export default async function GetRepos(): Promise<GitHubRepository[]> {
    const response = await fetch("https://api.github.com/users/HandreyGama/repos");
    if (!response.ok) {
        throw new Error(`GitHub repository request failed with status ${response.status}.`);
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data) || !data.every(isGitHubRepository)) {
        throw new Error("GitHub returned an unexpected repository response.");
    }

    return data;
}