
import { useEffect, useMemo, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Editor } from "@monaco-editor/react";
import { useAuth } from "@clerk/react";

import problems from "../JSON/debugProblems.json";
import lineProblems from "../JSON/lineProblems.json";
import fixProblems from "../JSON/fix.json";
import Footer from "../components/Footer.js";
import "./css/bug.css";

const API_BASE = (import.meta.env.VITE_LOCAL || "").replace(/\/$/, "");

const languages = [
  { value: "java", label: "Java" },
  { value: "python", label: "Python" },
  { value: "c++", label: "C++" },
];

const monacoLanguages = {
  java: "java",
  python: "python",
  "c++": "cpp",
};

const difficulties = ["all", "easy", "medium", "hard"];

const modes = [
  {
    id: "mcq",
    number: "1",
    title: "Multiple choice",
    description: "Identify the issue from a set of answers.",
  },
  {
    id: "line",
    number: "2",
    title: "Find the line",
    description: "Locate the faulty line in the code.",
  },
  {
    id: "fix",
    number: "3",
    title: "Fix the code",
    description: "Rewrite the code to correct the issue.",
  },
];

function normalizeCheckText(value) {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .trim();
}

function evaluateChecks(code, checks = []) {
  const source = String(code ?? "").replace(/\r\n/g, "\n");
  const normalizedSource = normalizeCheckText(source);

  return checks.map((check) => {
    let passed = false;

    try {
      if (check.type === "includes") {
        passed = normalizedSource.includes(
          normalizeCheckText(check.value)
        );
      } else if (check.type === "notIncludes") {
        passed = !normalizedSource.includes(
          normalizeCheckText(check.value)
        );
      } else if (check.type === "regex") {
        passed = new RegExp(
          check.value,
          check.flags || "m"
        ).test(source);
      } else if (check.type === "includesAny") {
        passed = (check.values || []).some((value) =>
          normalizedSource.includes(normalizeCheckText(value))
        );
      }
    } catch (error) {
      console.error("Invalid fix.json check:", check, error);
    }

    return { ...check, passed };
  });
}

function Bug() {
  const {
    language: languageParam,
    difficulty: difficultyParam,
    mode: modeParam
  } = useParams();
  const navigate = useNavigate();

  const { isLoaded, isSignedIn, getToken } = useAuth();





  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;

    async function testClerkAuth() {
      try {
        const token = await getToken();

        console.log("TOKEN EXISTS:", Boolean(token));

        const response = await fetch(`${API_BASE}/clerk-test`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("CLERK TEST STATUS:", response.status);
        console.log("CLERK TEST RESPONSE:", await response.json());
      } catch (error) {
        console.error("CLERK TEST ERROR:", error);
      }
    }

    testClerkAuth();
  }, [isLoaded, isSignedIn, getToken]);







  const [language, setLanguage] = useState("java");
  const [difficulty, setDifficulty] = useState("all");
  const [activeMode, setActiveMode] = useState("mcq");

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [lineSelections, setLineSelections] = useState({});
  const [codeAnswers, setCodeAnswers] = useState({});
  const [showHints, setShowHints] = useState({});

  const [activeFixIndex, setActiveFixIndex] = useState(0);
  const [copiedId, setCopiedId] = useState(null);
  const [debugLoaded, setDebugLoaded] = useState(false);

  const codeSaveTimers = useRef({});
  async function saveDebugSubmission(data) {
    if (!isLoaded || !isSignedIn) return;

    if (!API_BASE) {
      console.error("link errror.");
      return;
    }

    try {
      const token = await getToken();

      const response = await fetch(
        `${API_BASE}/debug/submissions`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(
          error.message || `Save failed: ${response.status}`
        );
      }

      return await response.json();
    } catch (error) {
      console.error("Debug save error:", error);
    }
  }
  useEffect(() => {
    if (!isLoaded) return;

    let cancelled = false;

    async function loadDebugSubmissions() {
      setDebugLoaded(false);

      if (!isSignedIn) {
        setAnswers({});
        setLineSelections({});
        setCodeAnswers({});
        setSubmitted({});
        setDebugLoaded(true);
        return;
      }

      try {
        if (!API_BASE) {
          throw new Error("link error.");
        }

        const token = await getToken();

        const response = await fetch(
          `${API_BASE}/debug/submissions`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          const error = await response.json().catch(() => ({}));
          throw new Error(
            error.message || "Failed to load debug submissions"
          );
        }

        const data = await response.json();

        if (cancelled) return;

        const savedAnswers = {};
        const savedLines = {};
        const savedCode = {};
        const savedSubmitted = {};

        (data.submissions || []).forEach((submission) => {
          const {
            exerciseId,
            mode,
            language: savedLanguage,
            answer,
            selectedLine,
            code,
            correct,
          } = submission;

          if (mode === "mcq") {
            const id = `mcq-${savedLanguage}-${exerciseId}`;

            if (answer !== null && answer !== undefined) {
              savedAnswers[id] = answer;
            }

            if (correct) {
              savedSubmitted[id] = {
                correct: true,
                message: "Previously completed!",
              };
            }
          }

          if (mode === "line") {
            const id = `line-${savedLanguage}-${exerciseId}`;

            if (selectedLine !== null && selectedLine !== undefined) {
              savedLines[id] = selectedLine;
            }

            if (correct) {
              savedSubmitted[id] = {
                correct: true,
                message: "Previously completed!",
              };
            }
          }

          if (mode === "fix") {
            const id = `fix-${savedLanguage}-${exerciseId}`;

            if (code !== null && code !== undefined) {
              savedCode[id] = code;
            }

            if (correct) {
              const fixProblem = (fixProblems?.problems || []).find(
                (problem) =>
                  String(problem.id) === String(exerciseId)
              );

              const checks = evaluateChecks(
                code ?? "",
                fixProblem?.checks?.[savedLanguage] || []
              );

              savedSubmitted[id] = {
                correct: true,
                checks,
                message: "Previously completed!",
              };
            }
          }
        });

        setAnswers(savedAnswers);
        setLineSelections(savedLines);
        setCodeAnswers(savedCode);
        setSubmitted(savedSubmitted);
      } catch (error) {
        if (!cancelled) {
          console.error("Debug load error:", error);
        }
      } finally {
        if (!cancelled) {
          setDebugLoaded(true);
        }
      }
    }

    loadDebugSubmissions();

    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, getToken]);

  // Clean up pending autosaves.
  useEffect(() => {
    return () => {
      Object.values(codeSaveTimers.current).forEach(clearTimeout);
    };
  }, []);
  const shareProblem = async (problem) => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");

    const url = `${window.location.origin}${base}/debug/${problem.language}/${problem.difficulty}/${encodeURIComponent(problem.title)}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Perscript Debugging Practice — ${problem.title}`,
          text: problem.question || problem.description || "",
          url,
        });
      } catch {
        // User cancelled sharing.
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        setCopiedId(problem.title);
        setTimeout(() => setCopiedId(null), 1500);
      } catch (error) {
        console.error("Copy failed:", error);
      }
    }
  }
  useEffect(() => {
    const validLanguage = languages.some(
      (item) => item.value === languageParam
    );

    const validDifficulty = difficulties.includes(difficultyParam);
    const validMode = modes.some((item) => item.id === modeParam);

    if (validLanguage) setLanguage(languageParam);
    if (validDifficulty) setDifficulty(difficultyParam);
    if (validMode) setActiveMode(modeParam);
  }, [languageParam, difficultyParam, modeParam]);

  useEffect(() => {
    const label =
      languages.find((item) => item.value === language)?.label ||
      "Debugging";

    document.title = `Perscript · ${label} Debugging Lab`;
  }, [language]);

  useEffect(() => {
    setActiveFixIndex(0);
  }, [language, difficulty]);
  const mcqProblems = useMemo(() => {
    return problems.filter((problem) => {
      const matchesLanguage = problem.language === language;

      const matchesDifficulty =
        difficulty === "all" ||
        problem.difficulty === difficulty;

      return (
        matchesLanguage &&
        matchesDifficulty &&
        (problem.type === "mcq" || problem.type === "predict")
      );
    });
  }, [language, difficulty]);

  const lineExercises = useMemo(() => {
    return (lineProblems?.problems || []).filter(
      (problem) =>
        difficulty === "all" ||
        problem.difficulty === difficulty
    );
  }, [difficulty]);

  const fixExercises = useMemo(() => {
    return (fixProblems?.problems || []).filter(
      (problem) =>
        difficulty === "all" ||
        problem.difficulty === difficulty
    );
  }, [difficulty]);
  const mcqTasks = mcqProblems.map((problem) => ({
    id: `mcq-${language}-${problem.id ?? problem.title}`,
  }));

  const lineTasks = lineExercises.map((problem) => ({
    id: `line-${language}-${problem.id}`,
  }));

  const fixTasks = fixExercises.map((problem) => ({
    id: `fix-${language}-${problem.id}`,
  }));

  const allTasks = [...mcqTasks, ...lineTasks, ...fixTasks];

  const completedCount = allTasks.filter(
    (task) => submitted[task.id]?.correct
  ).length;

  const totalCount = allTasks.length;

  const progress = totalCount
    ? Math.round((completedCount / totalCount) * 100)
    : 0;

  function updateRoute(
    nextLanguage = language,
    nextDifficulty = difficulty,
    nextMode = activeMode
  ) {
    setLanguage(nextLanguage);
    setDifficulty(nextDifficulty);
    setActiveMode(nextMode);

    navigate(
      `/debug/${nextLanguage}/${nextDifficulty}/${nextMode}`,
      { replace: true }
    );
  }
  function setAnswer(id, problem, value) {
    setAnswers((previous) => ({
      ...previous,
      [id]: value,
    }));

    setSubmitted((previous) => ({
      ...previous,
      [id]: previous[id]?.correct ? previous[id] : null,
    }));

    saveDebugSubmission({
      exerciseId: String(problem.id ?? problem.title),
      mode: "mcq",
      language,
      answer: String(value),
    });
  }

  function submitMCQ(problem) {
    const id = `mcq-${language}-${problem.id ?? problem.title}`;

    const correct = answers[id] === problem.CC;

    setSubmitted((previous) => ({
      ...previous,
      [id]: {
        correct,
        message: correct
          ? "Correct!"
          : problem.whyCorrect || "Review the code and try again.",
      },
    }));

    saveDebugSubmission({
      exerciseId: String(problem.id ?? problem.title),
      mode: "mcq",
      language,
      answer: String(answers[id]),
      correct,
    });
  }
  function selectLine(id, problem, lineNumber) {
    setLineSelections((previous) => ({
      ...previous,
      [id]: lineNumber,
    }));

    setSubmitted((previous) => ({
      ...previous,
      [id]: previous[id]?.correct ? previous[id] : null,
    }));

    saveDebugSubmission({
      exerciseId: String(problem.id),
      mode: "line",
      language,
      selectedLine: lineNumber,
    });
  }

  function submitLine(problem) {
    const id = `line-${language}-${problem.id}`;

    const selectedLine = Number(lineSelections[id]);
    const correctLine = Number(problem.answerLine?.[language]);

    const correct = selectedLine === correctLine;

    setSubmitted((previous) => ({
      ...previous,
      [id]: {
        correct,
        message: correct
          ? "You found the line containing the bug."
          : `Not quite. Recheck the code and try again. ${problem.hint || ""}`.trim(),
      },
    }));

    saveDebugSubmission({
      exerciseId: String(problem.id),
      mode: "line",
      language,
      selectedLine,
      correct,
    });
  }

  function updateFixCode(id, problem, newCode) {
    setCodeAnswers((previous) => ({
      ...previous,
      [id]: newCode,
    }));

    setSubmitted((previous) => ({
      ...previous,
      [id]: previous[id]?.correct ? previous[id] : null,
    }));

    clearTimeout(codeSaveTimers.current[id]);

    codeSaveTimers.current[id] = setTimeout(() => {
      saveDebugSubmission({
        exerciseId: String(problem.id),
        mode: "fix",
        language,
        code: newCode,
      });
    }, 700);
  }

  function submitFix(problem) {
    const id = `fix-${language}-${problem.id}`;

    const currentCode =
      codeAnswers[id] ?? problem.starterCode?.[language] ?? "";

    const results = evaluateChecks(
      currentCode,
      problem.checks?.[language] || []
    );

    const correct =
      results.length > 0 &&
      results.every((check) => check.passed);

    setSubmitted((previous) => ({
      ...previous,
      [id]: {
        correct,
        checks: results,
        message: correct
          ? "All code checks passed. Nice work!"
          : `${results.filter((check) => check.passed).length} of ${results.length} checks passed. Review the feedback below.`,
      },
    }));

    clearTimeout(codeSaveTimers.current[id]);

    saveDebugSubmission({
      exerciseId: String(problem.id),
      mode: "fix",
      language,
      code: currentCode,
      correct,
    });
  }
  function renderFeedback(id, explanation) {
    const result = submitted[id];

    if (!result) return null;

    return (
      <div
        className={`dbg-feedback ${result.correct ? "is-correct" : "is-incorrect"}`}
        role="status"
      >
        <p>{result.message}</p>

        {result.correct && explanation && (
          <p className="dbg-explanation">{explanation}</p>
        )}
      </div>
    );
  }
  function renderMCQ() {
    return (
      <div className="dbg-question-list">
        {mcqProblems.map((problem) => {
          const id = `mcq-${language}-${problem.id ?? problem.title}`;

          const choices = [
            problem.choice1,
            problem.choice2,
            problem.choice3,
            problem.choice4,
          ].filter(Boolean);

          const result = submitted[id];

          return (
            <article className="dbg-exercise-card" key={id}>
              <div className="dbg-card-top">
                <span className="dbg-question-number">
                  QUESTION {problem.id}
                </span>

                <div className="dbg-card-actions-card">
                  <span className={`dbg-difficulty ${problem.difficulty}`}>
                    {problem.difficulty}
                  </span>

                  <button
                    className="dbg-share-btn"
                    onClick={() => shareProblem(problem)}
                  >
                    <i className="fa-solid fa-share-nodes" />
                    {copiedId === problem.title ? "Copied!" : "↗ Share"}
                  </button>
                </div>
              </div>

              <h3>{problem.question}</h3>

              {problem.sampleCode && (
                <pre className="dbg-code">
                  <code>{problem.sampleCode}</code>
                </pre>
              )}

              <div className="dbg-choice-list">
                {choices.map((choice, index) => (
                  <label
                    key={`${id}-choice-${index}`}
                    className={`dbg-choice ${answers[id] === choice ? "selected" : ""
                      }`}
                  >
                    <input
                      type="radio"
                      name={id}
                      checked={answers[id] === choice}
                      onChange={() => setAnswer(id, problem, choice)}
                      disabled={!!result?.correct || !debugLoaded}
                    />

                    <span className="dbg-choice-letter">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span>{choice}</span>
                  </label>
                ))}
              </div>

              <div className="dbg-card-actions">
                <button
                  className="dbg-primary-button"
                  onClick={() => submitMCQ(problem)}
                  disabled={
                    !answers[id] ||
                    !!result?.correct ||
                    !debugLoaded
                  }
                >
                  Check answer
                </button>
              </div>

              {renderFeedback(id, problem.whyCorrect)}
            </article>
          );
        })}

        {!mcqProblems.length && (
          <div className="dbg-empty">
            <h3>No questions found</h3>
            <p>
              There are no multiple-choice questions for this filter yet.
            </p>
          </div>
        )}
      </div>
    );
  }
  function renderLineExercises() {
    if (!lineExercises.length) return <EmptyExercise />;

    return (
      <div className="dbg-question-list">
        {lineExercises.map((problem) => {
          const id = `line-${language}-${problem.id}`;

          const selectedLine = lineSelections[id];
          const code = problem.code?.[language] || "";
          const codeLines = code.split(/\r?\n/);
          const result = submitted[id];

          return (
            <article className="dbg-exercise-card" key={id}>
              <div className="dbg-card-top">
                <span className="dbg-question-number">
                  EXERCISE {problem.id}
                </span>

                <span className={`dbg-difficulty ${problem.difficulty}`}>
                  {problem.difficulty}
                </span>
              </div>

              <h3>{problem.title}</h3>

              <p className="dbg-prompt">
                {problem.prompt || problem.description}
              </p>

              <p className="dbg-instruction">
                Select the line containing the error.
              </p>

              <div className="dbg-line-code">
                {codeLines.map((line, index) => {
                  const lineNumber = index + 1;

                  return (
                    <button
                      type="button"
                      key={`${id}-line-${lineNumber}`}
                      className={`dbg-code-line ${Number(selectedLine) === lineNumber ? "selected" : ""
                        }`}
                      onClick={() =>
                        selectLine(id, problem, lineNumber)
                      }
                      aria-pressed={Number(selectedLine) === lineNumber}
                      disabled={!!result?.correct || !debugLoaded}
                    >
                      <span className="dbg-line-number">
                        {lineNumber}
                      </span>

                      <code>{line || " "}</code>
                    </button>
                  );
                })}
              </div>

              <div className="dbg-card-actions-hint">
                <button
                  type="button"
                  className="dbg-text-button-show-hint"
                  onClick={() =>
                    setShowHints((previous) => ({
                      ...previous,
                      [id]: !previous[id],
                    }))
                  }
                >
                  {showHints[id] ? "Hide hint" : "Show hint"}
                </button>

                <button
                  className="dbg-primary-button"
                  onClick={() => submitLine(problem)}
                  disabled={
                    selectedLine === undefined ||
                    !!result?.correct ||
                    !debugLoaded
                  }
                >
                  Check selected line
                </button>
              </div>

              {renderFeedback(id, problem.explanation)}

              {showHints[id] && (
                <div className="dbg-hint">
                  <span>HINT</span>
                  <p>{problem.hint}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    );
  }
  function renderFixExercises() {
    if (!fixExercises.length) return <EmptyExercise />;

    const safeIndex = Math.min(
      activeFixIndex,
      fixExercises.length - 1
    );

    const problem = fixExercises[safeIndex];

    const id = `fix-${language}-${problem.id}`;

    const startingCode = problem.starterCode?.[language] || "";

    const currentCode = codeAnswers[id] ?? startingCode;

    const result = submitted[id];

    const completedFixCount = fixExercises.filter((item) =>
      submitted[`fix-${language}-${item.id}`]?.correct
    ).length;

    return (
      <div className="dbg-question-list">
        <nav
          className="dbg-fix-selector"
          aria-label="Choose a fix the code exercise"
        >
          <div className="dbg-fix-selector-heading">
            <div>
              <strong>Choose a challenge</strong>
            </div>

            <span className="dbg-fix-selector-progress">
              {completedFixCount} / {fixExercises.length} completed
            </span>
          </div>

          <div className="dbg-fix-selector-list">
            {fixExercises.map((item, index) => {
              const itemId = `fix-${language}-${item.id}`;

              const isCompleted = !!submitted[itemId]?.correct;
              const isActive = index === safeIndex;

              return (
                <button
                  type="button"
                  key={itemId}
                  className={`dbg-fix-number ${isActive ? "is-active" : ""
                    } ${isCompleted ? "is-completed" : ""}`}
                  onClick={() => setActiveFixIndex(index)}
                  aria-label={`Exercise ${index + 1}: ${item.title}${isCompleted ? ", completed" : ""
                    }`}
                  aria-current={isActive ? "step" : undefined}
                  aria-pressed={isActive}
                  title={item.title}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>

                  {isCompleted && (
                    <span
                      className="dbg-fix-number-check"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        <article className="dbg-exercise-card dbg-single-exercise">
          <div className="dbg-card-top">
            <span className="dbg-question-number">
              EXERCISE {problem.id}
            </span>

            <span className={`dbg-difficulty ${problem.difficulty}`}>
              {problem.difficulty}
            </span>
          </div>

          <h3>{problem.title}</h3>

          <p className="dbg-prompt">
            {problem.prompt || problem.description}
          </p>

          <p className="dbg-instruction">
            Edit the code to fix the bug. Keep the rest of the code intact.
          </p>

          <div className="dbg-editor-frame workspace-editor-frame dbg-fix-monaco">
            <Editor
              height="380px"
              language={monacoLanguages[language] || "java"}
              theme="frc-practice"
              beforeMount={defineEditorTheme}
              value={currentCode}
              onChange={(value) =>
                updateFixCode(id, problem, value ?? "")
              }
              options={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 14,
                lineHeight: 22,
                bracketPairColorization: { enabled: true },
                fixedOverflowWidgets: true,
                parameterHints: { enabled: true, cycle: true },
                hover: { enabled: true, delay: 250, sticky: true },
                suggest: { showStatusBar: true, preview: true },
                minimap: { enabled: false },
                padding: { top: 20, bottom: 20 },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 4,
                insertSpaces: true,
                wordWrap: "off",
                readOnly: !debugLoaded,
              }}
            />
          </div>

          <div className="dbg-editor-footer">
            <div className="dbg-card-actions dbg-fix-navigation">
              <button
                type="button"
                className="dbg-primary-button"
                onClick={() =>
                  setActiveFixIndex((index) => Math.max(0, index - 1))
                }
                disabled={safeIndex === 0}
              >
                Previous exercise
              </button>

              <button
                className="dbg-primary-button"
                onClick={() => submitFix(problem)}
                disabled={!!result?.correct || !debugLoaded}
              >
                Check solution
              </button>

              <button
                type="button"
                className="dbg-primary-button"
                onClick={() =>
                  setShowHints((previous) => ({
                    ...previous,
                    [id]: !previous[id],
                  }))
                }
              >
                {showHints[id] ? "Hide solution" : "Show solution"}
              </button>

              <button
                type="button"
                className="dbg-primary-button"
                onClick={() =>
                  setActiveFixIndex((index) =>
                    Math.min(fixExercises.length - 1, index + 1)
                  )
                }
                disabled={safeIndex === fixExercises.length - 1}
              >
                Next exercise
              </button>
            </div>

            {renderFeedback(id, problem.explanation)}

            {result?.checks?.length > 0 && (
              <div className="dbg-check-results" aria-live="polite">
                <div className="dbg-question-number">
                  CODE CHECKS
                </div>

                {result.checks.map((check, index) => (
                  <div
                    className={`dbg-check-result ${check.passed ? "is-passed" : "is-failed"
                      }`}
                    key={`${id}-check-${index}`}
                  >
                    <span className="dbg-check-icon" aria-hidden="true">
                      {check.passed ? "✓" : "X"}
                    </span>

                    <span>{check.message}</span>
                  </div>
                ))}
              </div>
            )}

            {showHints[id] && (
              <div className="dbg-hint">
                <span>HINT</span>
                <p>{problem.hint}</p>

                <strong>Reference solution</strong>

                <pre className="dbg-code dbg-solution">
                  <code>
                    {problem.solutionCode?.[language] ||
                      "No solution available."}
                  </code>
                </pre>
              </div>
            )}
          </div>
        </article>
      </div>
    );
  }
  function renderModePlaceholder(mode) {
    const descriptions = {
      explain:
        "This mode will let you explain the bug in your own words and receive AI-powered feedback.",
      output:
        "This mode will ask you to predict program output and diagnose unexpected behavior.",
    };

    return (
      <div className="dbg-empty">
        <h3>{mode.title} is being prepared</h3>
        <p>{descriptions[mode.id]}</p>
        <p>
          The exercise data for this mode has not been connected yet.
          The mode is intentionally disabled until its JSON file and
          checking logic are ready.
        </p>
      </div>
    );
  }

  const activeLanguageLabel =
    languages.find((item) => item.value === language)?.label || "Java";

  const activeModeDetails = modes.find(
    (mode) => mode.id === activeMode
  );

  if (!isLoaded || !debugLoaded) {
    return (
      <div className="site-page">
        <main className="dbg-page" id="main-content">
          <div className="dbg-empty">
            <h3>Loading Debugging Lab...</h3>
            <p>Restoring your saved progress.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="site-page">
      <main className="dbg-page" id="main-content">
        <header className="dbg-header">
          <div>
            <h1>
              Debugging Lab.
            </h1>
            <p>
              Learn to identify and fix bugs in real code.
            </p>
          </div>

          <div className="dbg-progress">
            <div className="dbg-progress-heading">
              <span>OVERALL PROGRESS</span>
              <strong>{progress}%</strong>
            </div>

            <div
              className="dbg-progress-track"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Debugging exercise progress"
            >
              <span style={{ width: `${progress}%` }} />
            </div>

            <small>
              {completedCount} of {totalCount} connected exercises completed
            </small>
          </div>
        </header>

        <section className="dbg-toolbar">
          <div
            className="dbg-language-switch"
            aria-label="Programming language"
          >
            {languages.map((item) => (
              <button
                type="button"
                key={item.value}
                className={language === item.value ? "active" : ""}
                onClick={() => updateRoute(item.value, difficulty)}
                aria-pressed={language === item.value}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="dbg-filter">
            <label htmlFor="dbg-difficulty">Difficulty</label>

            <select
              id="dbg-difficulty"
              value={difficulty}
              onChange={(event) =>
                updateRoute(language, event.target.value)
              }
            >
              {difficulties.map((item) => (
                <option key={item} value={item}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </section>

        <section className="dbg-layout">
          <aside className="dbg-sidebar">
            <div className="dbg-sidebar-heading">
              <span>EXERCISES</span>
            </div>

            {modes.map((mode) => (
              <button
                type="button"
                key={mode.id}
                className={`dbg-mode-button ${activeMode === mode.id ? "active" : ""
                  }`}
                onClick={() => updateRoute(language, difficulty, mode.id)}
                 aria-current={
                  activeMode === mode.id ? "page" : undefined
                }
              >
                <span className="dbg-mode-number">
                  {mode.number}
                </span>

                <span className="dbg-mode-copy">
                  <strong>{mode.title}</strong>
                  <small>{mode.description}</small>
                </span>

                <span className="dbg-mode-arrow" aria-hidden="true">
                  ›
                </span>
              </button>
            ))}
          </aside>

          <section className="dbg-workspace">
            <div className="dbg-workspace-heading">
              <div>
                <span>
                  {activeLanguageLabel.toUpperCase()} / DEBUGGING
                </span>
                <h2>{activeModeDetails?.title || "Practice"}</h2>
              </div>

              <span className="dbg-exercise-count">
                {activeMode === "mcq"
                  ? `${mcqProblems.length} QUESTIONS`
                  : activeMode === "line"
                    ? `${lineExercises.length} EXERCISES`
                    : `${fixExercises.length} EXERCISES`}
              </span>
            </div>

            {activeMode === "mcq" && renderMCQ()}
            {activeMode === "line" && renderLineExercises()}
            {activeMode === "fix" && renderFixExercises()}
          </section>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function defineEditorTheme(monaco) {
  monaco.editor.defineTheme("frc-practice", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "77777F", fontStyle: "italic" },
      { token: "keyword", foreground: "7AADFF" },
      { token: "keyword.control", foreground: "7AADFF" },
      { token: "type", foreground: "C5B9D9" },
      { token: "type.identifier", foreground: "C5B9D9" },
      { token: "identifier", foreground: "E4E4E7" },
      { token: "function", foreground: "B8CADB" },
      { token: "string", foreground: "D6BFC7" },
      { token: "string.escape", foreground: "E0C99A" },
      { token: "number", foreground: "F0B35A" },
      { token: "operator", foreground: "C8C8CD" },
      { token: "annotation", foreground: "AFC9B3" },
      { token: "delimiter", foreground: "AFAFB6" },
    ],
    colors: {
      "editor.background": "#0B0B0D",
      "editor.foreground": "#EDEDEF",
      "editorCursor.foreground": "#D8E8DA",
      "editor.lineHighlightBackground": "#141416",
      "editor.selectionBackground": "#FFFFFF24",
      "editor.selectionHighlightBackground": "#FFFFFF12",
      "editorLineNumber.foreground": "#707077",
      "editorLineNumber.activeForeground": "#B8B8BE",
      "editorBracketHighlight.foreground1": "#D0B5F2",
      "editorBracketHighlight.foreground2": "#C3A5E8",
      "editorBracketHighlight.foreground3": "#B595D8",
      "editorBracketHighlight.foreground4": "#A584C8",
      "editorBracketHighlight.foreground5": "#9675B8",
      "editorBracketHighlight.foreground6": "#8768A8",
    },
  });
}

function EmptyExercise() {
  return (
    <div className="dbg-empty">
      <h3>No exercises found</h3>
      <p>Try another difficulty to continue practicing.</p>
    </div>
  );
}

export default Bug;