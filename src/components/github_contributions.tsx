import { Box, Flex, Link, Text } from "@chakra-ui/react";
import { ActivityCalendar } from "react-activity-calendar";
import { LuFlame, LuFolderGit2, LuTrophy, LuUsersRound } from "react-icons/lu";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Contribution {
    date: string;
    count: number;
    level: number;
}

interface ContributionsResponse {
    total: {
        lastYear: number;
    };
    contributions: Contribution[];
}

interface GitHubProfileStats {
    public_repos: number;
    followers: number;
    languages: { name: string; repositories: number }[];
}

const contributionColors = [
    "rgba(255, 255, 255, 0.06)",
    "#55307A",
    "#7F39BB",
    "#A855F7",
    "#FB7039"
];

function isContributionsResponse(value: unknown): value is ContributionsResponse {
    if (typeof value !== "object" || value === null) return false;

    const response = value as Record<string, unknown>;
    if (typeof response.total !== "object" || response.total === null) return false;

    const total = response.total as Record<string, unknown>;
    return (
        typeof total.lastYear === "number" &&
        Number.isFinite(total.lastYear) &&
        Array.isArray(response.contributions) &&
        response.contributions.every((entry: unknown) => {
            if (typeof entry !== "object" || entry === null) return false;
            const contribution = entry as Record<string, unknown>;
            return (
                typeof contribution.date === "string" &&
                /^\d{4}-\d{2}-\d{2}$/.test(contribution.date) &&
                typeof contribution.count === "number" &&
                Number.isInteger(contribution.count) &&
                contribution.count >= 0 &&
                typeof contribution.level === "number" &&
                Number.isInteger(contribution.level) &&
                contribution.level >= 0 &&
                contribution.level < contributionColors.length
            );
        })
    );
}

function isGitHubProfile(value: unknown): value is Pick<GitHubProfileStats, "public_repos" | "followers"> {
    if (typeof value !== "object" || value === null) return false;

    const profile = value as Record<string, unknown>;
    return ["public_repos", "followers"].every(
        (key) => typeof profile[key] === "number" && Number.isInteger(profile[key]) && profile[key] >= 0
    );
}

function isGitHubRepositories(value: unknown): value is { language: string | null }[] {
    return (
        Array.isArray(value) &&
        value.every((repository: unknown) => {
            if (typeof repository !== "object" || repository === null) return false;
            const language = (repository as Record<string, unknown>).language;
            return typeof language === "string" || language === null;
        })
    );
}

function getStreaks(contributions: Contribution[]) {
    let longest = 0;
    let streak = 0;

    contributions.forEach(({ count }) => {
        streak = count > 0 ? streak + 1 : 0;
        longest = Math.max(longest, streak);
    });

    let current = 0;
    let index = contributions.length - 1;
    const lastContribution = contributions[index];
    const today = new Date().toISOString().slice(0, 10);
    if (lastContribution?.date === today && lastContribution.count === 0) index -= 1;

    while (index >= 0 && contributions[index].count > 0) {
        current += 1;
        index -= 1;
    }

    return { current, longest };
}

export default function GitHubContributions() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [data, setData] = useState<ContributionsResponse | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [profileStats, setProfileStats] = useState<GitHubProfileStats | null>(null);
    const [profileError, setProfileError] = useState<string | null>(null);
    const [profileLoading, setProfileLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        async function loadContributions() {
            try {
                const response = await fetch(
                    "https://github-contributions-api.jogruber.de/v4/HandreyGama?y=last",
                    { signal: controller.signal }
                );
                if (!response.ok) {
                    throw new Error(`Contribution request failed with status ${response.status}.`);
                }

                const result: unknown = await response.json();
                if (!isContributionsResponse(result)) {
                    throw new Error("GitHub returned an unexpected contributions response.");
                }

                setData(result);
            } catch (requestError) {
                if (controller.signal.aborted) return;
                setError(
                    requestError instanceof Error
                        ? requestError.message
                        : "GitHub contributions could not be loaded."
                );
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        void loadContributions();
        return () => controller.abort();
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function loadProfileStats() {
            try {
                const [profileResponse, repositoriesResponse] = await Promise.all([
                    fetch("https://api.github.com/users/HandreyGama", { signal: controller.signal }),
                    fetch("https://api.github.com/users/HandreyGama/repos?per_page=100", {
                        signal: controller.signal
                    })
                ]);
                if (!profileResponse.ok || !repositoriesResponse.ok) {
                    const status = !profileResponse.ok
                        ? profileResponse.status
                        : repositoriesResponse.status;
                    throw new Error(`Profile request failed with status ${status}.`);
                }

                const [profileResult, repositoriesResult]: [unknown, unknown] = await Promise.all([
                    profileResponse.json(),
                    repositoriesResponse.json()
                ]);
                if (!isGitHubProfile(profileResult) || !isGitHubRepositories(repositoriesResult)) {
                    throw new Error("GitHub returned an unexpected profile response.");
                }

                const languageCounts = new Map<string, number>();
                repositoriesResult.forEach(({ language }) => {
                    if (language) languageCounts.set(language, (languageCounts.get(language) ?? 0) + 1);
                });
                const languages = [...languageCounts.entries()]
                    .map(([name, repositories]) => ({ name, repositories }))
                    .sort((first, second) => second.repositories - first.repositories)
                    .slice(0, 3);

                setProfileStats({ ...profileResult, languages });
            } catch (requestError) {
                if (controller.signal.aborted) return;
                setProfileError(
                    requestError instanceof Error
                        ? requestError.message
                        : "GitHub profile statistics could not be loaded."
                );
            } finally {
                if (!controller.signal.aborted) setProfileLoading(false);
            }
        }

        void loadProfileStats();
        return () => controller.abort();
    }, []);

    const streaks = data ? getStreaks(data.contributions) : null;
    const stats = [
        {
            label: "Current streak",
            value: streaks ? `${streaks.current} ${streaks.current === 1 ? "day" : "days"}` : null,
            icon: LuFlame,
            gradient: true
        },
        {
            label: "Longest streak",
            value: streaks ? `${streaks.longest} ${streaks.longest === 1 ? "day" : "days"}` : null,
            icon: LuTrophy,
            gradient: true
        },
        { label: "Public repositories", value: profileStats?.public_repos, icon: LuFolderGit2, gradient: true },
        { label: "Followers", value: profileStats?.followers, icon: LuUsersRound, gradient: true }
    ];

    useGSAP(() => {
        const section = sectionRef.current;
        if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.fromTo(
            section.querySelectorAll<HTMLElement>(".github-activity-reveal"),
            { autoAlpha: 0, y: 16 },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 90%",
                    once: true
                }
            }
        );
    }, { scope: sectionRef });

    return (
        <Flex
            ref={sectionRef}
            as="section"
            id="github-activity"
            width="100%"
            justifyContent="center"
            paddingX={{ base: "6%", lg: "1%" }}
            paddingY={{ base: 6, lg: 8 }}
        >
            <Box
                width="100%"
                maxWidth="1280px"
                minWidth="0"
            >
                <Flex
                    alignItems={{ base: "flex-start", sm: "center" }}
                    justifyContent="space-between"
                    direction={{ base: "column", sm: "row" }}
                    gap={2}
                    marginBottom={{ base: 4, md: 5 }}
                >
                    <Text
                        className="github-activity-reveal"
                        color="white"
                        fontSize="clamp(1.15rem, 1.8vw, 1.5rem)"
                        fontWeight="semibold"
                        fontFamily="var(--font-display)"
                    >
                        {data
                            ? `${data.total.lastYear} contributions in the last year`
                            : "GitHub Contributions"}
                    </Text>
                    <Link
                        className="github-activity-reveal"
                        href="https://github.com/HandreyGama"
                        target="_blank"
                        rel="noopener noreferrer"
                        color="purple.200"
                        fontSize="sm"
                        _hover={{ color: "orange.300", textDecoration: "none" }}
                    >
                        View GitHub profile
                    </Link>
                </Flex>

                <Flex
                    direction={{ base: "column", xl: "row" }}
                    alignItems={{ base: "stretch", lg: "center" }}
                    gap={{ base: 5, xl: 5 }}
                >
                    <Box flex="1" minWidth="0" width="100%">
                        {loading && (
                            <Text role="status" color="gray.400" minHeight="6rem" fontSize="sm">
                                Loading contribution activity…
                            </Text>
                        )}
                        {error && (
                            <Text role="alert" color="orange.200" minHeight="6rem" fontSize="sm">
                                Could not load GitHub contributions: {error}
                            </Text>
                        )}
                        {data && (
                            <ActivityCalendar
                                data={data.contributions}
                                blockSize={14}
                                blockMargin={2}
                                blockRadius={2}
                                colorScheme="dark"
                                fontSize={13}
                                showColorLegend
                                showTotalCount={false}
                                showWeekdayLabels={["mon", "wed", "fri"]}
                                theme={{ dark: contributionColors }}
                                tooltips={{
                                    activity: {
                                        text: ({ count, date }) =>
                                            `${count} contribution${count === 1 ? "" : "s"} on ${date}`
                                    }
                                }}
                                style={{ color: "#B8AFBF", fontFamily: "var(--font-body)" }}
                            />
                        )}
                    </Box>
                    <Box
                        as="ul"
                        width={{ base: "100%", xl: "330px" }}
                        flexShrink={0}
                        display="grid"
                        gridTemplateColumns={{
                            base: "repeat(2, minmax(0, 1fr))",
                            md: "repeat(4, minmax(0, 1fr))",
                            xl: "repeat(2, minmax(0, 1fr))"
                        }}
                        columnGap={{ base: 4, md: 6 }}
                        rowGap={{ base: 4, md: 5 }}
                        listStyle="none"
                        margin={0}
                        padding={0}
                    >
                        {stats.map((stat) => (
                            <Flex
                                as="li"
                                key={stat.label}
                                className="github-activity-reveal"
                                alignItems="center"
                                gap={{ base: 2, md: 3 }}
                                minWidth="0"
                            >
                                <stat.icon size={22} color="#C084FC" aria-hidden="true" />
                                <Box minWidth="0">
                                    <Text
                                        color="white"
                                        className={stat.gradient ? "text-gradient" : undefined}
                                        fontSize={{ base: "lg", md: "2xl" }}
                                        fontWeight="bold"
                                        lineHeight="1.1"
                                        fontFamily="var(--font-display)"
                                        whiteSpace="nowrap"
                                    >
                                        {typeof stat.value === "number"
                                            ? stat.value.toLocaleString()
                                            : stat.value ?? (profileLoading || loading ? "…" : "—")}
                                    </Text>
                                    <Text color="gray.400" fontSize="sm" lineHeight="1.3" marginTop={1}>
                                        {stat.label}
                                    </Text>
                                </Box>
                            </Flex>
                        ))}
                        {profileStats && (
                            <Box gridColumn="1 / -1" paddingTop={1}>
                                <Text color="gray.400" fontSize="sm" marginBottom={2}>
                                    Top languages by public repositories
                                </Text>
                                <Flex gap={{ base: 3, md: 4 }} wrap="wrap">
                                    {profileStats.languages.map(({ name, repositories }) => (
                                        <Text
                                            key={name}
                                            color="purple.100"
                                            fontSize="sm"
                                            fontFamily="var(--font-display)"
                                        >
                                            {name} <Text as="span" color="gray.400" fontFamily="var(--font-body)" fontSize="xs">({repositories})</Text>
                                        </Text>
                                    ))}
                                </Flex>
                            </Box>
                        )}
                        {profileError && (
                            <Text as="li" role="alert" gridColumn="1 / -1" color="orange.200" fontSize="xs">
                                Profile stats unavailable: {profileError}
                            </Text>
                        )}
                    </Box>
                </Flex>
            </Box>
        </Flex>
    );
}
