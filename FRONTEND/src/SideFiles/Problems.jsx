
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import problems from "../JSON/problems.json";
import "./css/problems.css";
import { useAuth } from "@clerk/react";
import Footer from "../components/Footer.js";
const categories = [
    { name: "Introduction to Object Oriented Programming", start: 0, end: 5 },
    { name: "FRC Version of Object Oriented Programming", start: 5, end: 9 },
    { name: "Advanced Patterns", start: 8, end: 14 },
    { name: "Method Based Subsystems", start: 14, end: 19 },
    { name: "Command Based Subsystems", start: 19, end: 24 },
    { name: "SparkMax", start: 24, end: 40 },
    { name: "Difficult Problems", start: 40, end: 46 },
    { name: "Version 3 Commands", start: 46, end: 50 },
    { name: "Vision Problems", start: 50, end: 53 },
    { name: "Full Subsystems (Java Only)", start: 53, end: 58 },
];

function getCategory(index) {
    return (
        categories.find(
            (category) => index >= category.start && index < category.end
        )?.name || "Other"
    );
}

export default function Problems() {
    console.log("FIRST PROBLEM JSON:", JSON.stringify(problems[0], null, 2));
    console.log("CHECKS TYPE:", typeof problems[0].checks);
    console.log("IS CHECKS ARRAY:", Array.isArray(problems[0].checks));
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const categorizedProblems = useMemo(
        () =>
            problems.map((problem, index) => ({
                ...problem,
                category: getCategory(index)
            })),
        []
    );

    const filteredProblems = useMemo(() => {
        return categorizedProblems.filter((problem) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                problem.title?.toLowerCase().includes(searchText) ||
                problem.description?.toLowerCase().includes(searchText);

            const matchesCategory =
                activeCategory === "All" ||
                problem.category === activeCategory;

            return matchesSearch && matchesCategory
        });
    }, [categorizedProblems, search, activeCategory]);
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth",
        });
    }, []);
    const { isLoaded, isSignedIn, getToken } = useAuth();
    const [completedProblems, setCompletedProblems] = useState([]);
    const [completionsLoaded, setCompletionsLoaded] = useState(false);
    useEffect(() => {
        if (!isLoaded) return;
        if (!isSignedIn) {
            setCompletedProblems([]);
            setCompletionsLoaded(true);
            return;
        }
        let cancelled = false;
        async function fetchCompletions() {
            try {
                const token = await getToken();
                const response = await fetch(
                    `${import.meta.env.VITE_LINK}/completions`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                if (!response.ok) {
                    throw new Error("Failed to fetch completions");
                }
                const data = await response.json();
                if (!cancelled) {
                    setCompletedProblems(data.completedProblems || []);
                }
            } catch (error) {
                console.error("Error fetching completions:", error);
            } finally {
                if (!cancelled) {
                    setCompletionsLoaded(true);
                }
            }
        }

        fetchCompletions();

        return () => {
            cancelled = true;
        };
    }, [isLoaded, isSignedIn, getToken]);

    useEffect(() => {
        document.title = "Perscript | Programming Problems";
    });
    return (
        <main className="problems-page">
            <header className="problems-header">
                <div>
                    <h1>Coding Problems</h1>
                    <p className="problems-subtitle">
                        Practice programming through hands-on challenges.
                        Choose a problem and start coding.
                    </p>
                    <p className="problems-subtitle !mt-2">
                        <i>Login to save your progress.</i>
                    </p>
                </div>

                <div className="problems-total">
                    <span>{problems.length}</span>
                    <p>Total problems</p>
                </div>
            </header>

            <section className="problems-controls">
                <div className="problems-search">
                    <span className="search-icon">⌕</span>
                    <input
                        type="text"
                        placeholder="Search problems..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        className="!rounded-lg"
                    />
                </div>

                <div className="problems-filters">
                    <div className="filter-group">
                        <label>Category</label>
                        <select
                            value={activeCategory}
                            onChange={(event) => setActiveCategory(event.target.value)}
                        >
                            <option value="All">All categories</option>
                            {categories.map((category) => (
                                <option key={category.name} value={category.name}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>


                </div>
            </section>

            <div className="problems-results">
                <span>
                    Showing <strong>{filteredProblems.length}</strong> of{" "}
                    <strong>{problems.length}</strong> problems
                </span>

                {(search || activeCategory !== "All") && (
                    <button
                        className="clear-filters"
                        onClick={() => {
                            setSearch("");
                            setActiveCategory("All");
                        }}
                    >
                        Clear filters
                    </button>
                )}
            </div>

            <section className="problems-grid">
                {filteredProblems.map((problem) => {


                    return (
                        <Link
                            to={`/program/java/${problem.link}`}
                            className="problem-card-link"
                            key={problem.link}
                        >
                            <article className="problem-card">
                                <div className="problem-card-top">
                                    <span className="problem-category">
                                        {problem.category}
                                    </span>
                                    {completionsLoaded && (
                                        <span
                                            className={`completion-status ${completedProblems.includes(problem.link)
                                                ? "is-completed"
                                                : "is-incomplete"
                                                }`}
                                        >{completedProblems.includes(problem.link) ? (
                                            <>
                                                <span>✓</span> Completed
                                            </>
                                        ) : (
                                            <>
                                                <span>○</span> Not completed
                                            </>
                                        )}
                                        </span>
                                    )}

                                    {!completionsLoaded && (
                                        <span className="completion-status is-loading">
                                            Checking...
                                        </span>
                                    )}
                                </div>

                                <h2>{problem.title}</h2>

                                <p className="problem-description">
                                    {problem.description}
                                </p>

                                <div className="problem-card-footer">
                                    <span className="problem-difficulty">
                                        Programming Challenge
                                    </span>

                                    <span className="problem-open">
                                        Open problem →
                                    </span>
                                </div>
                            </article>
                        </Link>
                    );
                })}
            </section>
            <section className="robot-labs-section">
                <div className="section-heading">
                    <h1>Robot Lab</h1>
                    <p className="!mb-6">Explore interactive tools used in FRC programming.</p>
                </div>

                <div className="problems-grid">
                    <Link to="/program/pid-lab/" className="problem-card-link">                        <article className="problem-card">
                        <div className="problem-card-top">
                            <span className="problem-category">PID Tuning</span>
                            <span className="problem-language">Interactive Lab</span>
                        </div>
                        <h2>PID Tuning Lab</h2>
                        <p className="problem-description">
                            Experiment with PID constants and motor control.
                        </p>
                        <div className="problem-card-footer">
                            <span className="problem-difficulty">Robot Lab</span>
                            <span className="problem-open">Open Lab <span>→</span></span>
                        </div>
                    </article>
                    </Link>

                    <Link to="/program/elastic/" className="problem-card-link">
                        <article className="problem-card">
                            <div className="problem-card-top">
                                <span className="problem-category">Dashboard</span>
                                <span className="problem-language">Interactive Lab</span>
                            </div>
                            <h2>Elastic Dashboard Lab</h2>
                            <p className="problem-description">
                                Learn dashboard organization and robot telemetry.
                            </p>
                            <div className="problem-card-footer">
                                <span className="problem-difficulty">Robot Lab</span>
                                <span className="problem-open">Open Lab <span>→</span></span>
                            </div>
                        </article>
                    </Link>

                    <Link to="/lab/" className="problem-card-link">
                        <article className="problem-card">
                            <div className="problem-card-top">
                                <span className="problem-category">Robot Simulation</span>
                                <span className="problem-language">Interactive Lab</span>
                            </div>
                            <h2>Robot Lab</h2>
                            <p className="problem-description">
                                Explore robot code, PathPlanner, dashboards, and Driver Station.
                            </p>
                            <div className="problem-card-footer">
                                <span className="problem-difficulty">Robot Lab</span>
                                <span className="problem-open">Open Lab <span>→</span></span>
                            </div>
                        </article>
                    </Link>
                </div>
            </section>
            {filteredProblems.length === 0 && (
                <div className="problems-empty">
                    <h2>No problems found</h2>
                    <p>Try changing your search or filters.</p>
                    <button
                        onClick={() => {
                            setSearch("");
                            setActiveCategory("All");
                        }}
                    >
                        Reset filters
                    </button>
                </div>
            )}
        </main>
    );
}
