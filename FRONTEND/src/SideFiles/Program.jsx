
import { useAuth } from "@clerk/react";
import { lazy, Suspense, useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import problems from "../JSON/problems.json";
import Footer from "../components/Footer.js";
import { attachLint } from "../codeLint.js";
import {
  registerJavaIntelliSense,
  attachJavaHelpers,
} from "../lang/javaProvider.js";
import Tune from "./Tune.jsx";
import "./css/program.css";

const ElasticLesson = lazy(() => import("../mocks/elastic/index.jsx"));

const exerciseGroups = [
  { id: "lesson-OOP", label: "OOP", problems: problems.slice(0, 4) },
  { id: "lesson-basics", label: "FRC Basics", problems: problems.slice(4, 8) },
  { id: "lesson-core-patterns", label: "Core patterns", problems: problems.slice(8, 16) },
  { id: "lesson-command-based", label: "Command based", problems: problems.slice(16, 22) },
  { id: "lesson-difficult", label: "Difficult", problems: problems.slice(22, 27) },
  { id: "lesson-V3", label: "V3 Commands", problems: problems.slice(27, 31) },
  { id: "lesson-spark-max", label: "SparkMax", problems: problems.slice(31, 33) },
  { id: "lesson-vision", label: "Vision", problems: problems.slice(33, 36) },
];

const languages = [
  { value: "java", label: "Java" },
  { value: "python", label: "Python" },
  { value: "c++", label: "C++" },
];

const monacoLangMap = {
  "c++": "cpp",
};

// Only show languages with both starter and solution code.
function getSupportedLanguages(problem) {
  return languages.filter(
    ({ value }) =>
      typeof problem?.starterCode?.[value] === "string" &&
      typeof problem?.solutionCode?.[value] === "string"
  );
}

function normalizeLang(value, problem) {
  const supported = getSupportedLanguages(problem);

  return supported.some((language) => language.value === value)
    ? value
    : supported[0]?.value || "java";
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

function Program() {
  const { lang, problemLink } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { isLoaded, isSignedIn, getToken } = useAuth();

  // Initial problem and language
  const initialProblem =
    problems.find((p) => String(p.link) === problemLink) || problems[0];

  const [selectedProblem, setSelectedProblem] = useState(initialProblem);

  const [currentLang, setCurrentLang] = useState(() =>
    normalizeLang(lang, initialProblem)
  );

  const supportedLanguages = getSupportedLanguages(selectedProblem);

  // Editor and problem state
  const [userCode, setUserCode] = useState(
    selectedProblem.starterCode[currentLang] || ""
  );

  const [loadedCodeKey, setLoadedCodeKey] = useState(null);
  const codeKey = `${selectedProblem.link}:${currentLang}`;

  const [completedProblems, setCompletedProblems] = useState([]);
  const [checkResults, setCheckResults] = useState([]);

  // AI Assist
  const [aiContent, setAiContent] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // UI state
  const [hintVisible, setHintVisible] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const selectedProblemIndex = problems.findIndex(
    (problem) => problem.id === selectedProblem.id
  );

  // Tool routes
  const isPid = location.pathname.endsWith("/program/pid-lab/");
  const isElastic = location.pathname.endsWith("/program/elastic/");
  const isDesktop = location.pathname.endsWith("/program/desktop/");

  const isTool = isPid || isElastic || isDesktop;

  // Page title
  useEffect(() => {
    document.title = isPid
      ? "Perscript · PID Tuning Lab"
      : isElastic
        ? "Perscript · Elastic Dashboard"
        : isDesktop
          ? "Perscript · Robot Lab Desktop"
          : "Perscript · " + selectedProblem.title;
  }, [isPid, isElastic, isDesktop, selectedProblem.title]);

  // Scroll to top when navigating
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  // Load completed problems
  useEffect(() => {
    if (!isLoaded || !isSignedIn) {
      setCompletedProblems([]);
      return;
    }

    const loadCompletions = async () => {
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

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load completions");
        }

        setCompletedProblems(data.completedProblems);
      } catch (error) {
        console.error("COMPLETION ERROR:", error);
      }
    };

    loadCompletions();
  }, [isLoaded, isSignedIn, getToken]);

  // Sync problem and language with URL
  useEffect(() => {
    const match = problems.find(
      (p) => String(p.link) === problemLink
    );

    const targetProblem = match || selectedProblem;

    if (match && match.id !== selectedProblem.id) {
      setSelectedProblem(match);
    }

    const normalizedLang = normalizeLang(lang, targetProblem);

    if (normalizedLang !== currentLang) {
      setCurrentLang(normalizedLang);
    }
  }, [problemLink, lang]);

  // Ensure selected language is supported by the current problem
  useEffect(() => {
    if (
      supportedLanguages.some(
        (language) => language.value === currentLang
      )
    ) {
      return;
    }

    const fallbackLang = supportedLanguages[0]?.value || "java";

    setCurrentLang(fallbackLang);

    navigate(`/program/${fallbackLang}/${selectedProblem.link}`, {
      replace: true,
    });
  }, [selectedProblem, currentLang]);

  // Load saved code
  useEffect(() => {
    let cancelled = false;

    async function loadCode() {
      setLoadedCodeKey(null);

      if (!isLoaded) return;

      if (!isSignedIn) {
        setUserCode(selectedProblem.starterCode[currentLang] || "");
        setLoadedCodeKey(codeKey);
        return;
      }

      try {
        const token = await getToken();

        const params = new URLSearchParams({
          slug: selectedProblem.link,
          language: currentLang,
        });

        const response = await fetch(
          `${import.meta.env.VITE_LINK}/saved-code?${params}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load code");
        }

        if (!cancelled) {
          setUserCode(
            data.code ?? selectedProblem.starterCode[currentLang] ?? ""
          );

          setLoadedCodeKey(codeKey);
        }
      } catch (error) {
        console.error("LOADING CODE FAILED:", error);

        if (!cancelled) {
          setUserCode(selectedProblem.starterCode[currentLang] || "");
          setLoadedCodeKey(codeKey);
        }
      }
    }

    loadCode();

    return () => {
      cancelled = true;
    };
  }, [
    codeKey,
    isLoaded,
    isSignedIn,
    getToken,
    selectedProblem,
    currentLang,
  ]);

  // Autosave code
  useEffect(() => {
    if (
      !isLoaded ||
      !isSignedIn ||
      loadedCodeKey !== codeKey
    ) {
      return;
    }

    const saveTimeout = setTimeout(async () => {
      try {
        const token = await getToken();

        const response = await fetch(
          `${import.meta.env.VITE_LINK}/saved-code`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              slug: selectedProblem.link,
              title: selectedProblem.title,
              language: currentLang,
              code: userCode,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to save code");
        }
      } catch {
        console.error("AUTOSAVE FAILED");
      }
    }, 1000);

    return () => clearTimeout(saveTimeout);
  }, [
    userCode,
    loadedCodeKey,
    codeKey,
    isLoaded,
    isSignedIn,
    getToken,
    selectedProblem.link,
    selectedProblem.title,
    currentLang,
  ]);

  // Handle URL hash navigation
  useEffect(() => {
    if (!location.hash) return;

    const group = exerciseGroups.find(
      ({ id }) => `#${id}` === location.hash
    );

    const firstProblem = group?.problems[0];

    if (firstProblem) {
      setSelectedProblem(firstProblem);
    }

    const frame = requestAnimationFrame(() => {
      document
        .getElementById(group ? "browser-editor" : location.hash.slice(1))
        ?.scrollIntoView({ block: "start" });
    });

    return () => cancelAnimationFrame(frame);
  }, [location.hash, location.key]);

  // Scroll to editor when opening a problem directly
  useEffect(() => {
    if (!problemLink) return;

    const frame = requestAnimationFrame(() => {
      document
        .getElementById("browser-editor")
        ?.scrollIntoView({ block: "start" });
    });

    return () => cancelAnimationFrame(frame);
  }, [problemLink]);

  // Select a problem
  function selectProblem(problem) {
    const nextLang = normalizeLang(currentLang, problem);

    setSelectedProblem(problem);
    setCurrentLang(nextLang);

    navigate(`/program/${nextLang}/${problem.link}`, {
      replace: false,
    });
  }

  // Change programming language
  function changeLang(newLang) {
    if (
      !supportedLanguages.some(
        (language) => language.value === newLang
      )
    ) {
      return;
    }

    setCurrentLang(newLang);

    navigate(`/program/${newLang}/${selectedProblem.link}`, {
      replace: false,
    });
  }

  // Share problem link
  async function shareLink() {
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");

    const url = `${window.location.origin}${base}/program/${currentLang}/${selectedProblem.link}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Perscript · ${selectedProblem.title}`,
          text: selectedProblem.description,
          url,
        });

        return;
      } catch {
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);

      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1500);
    } catch (error) {
      console.error("Copy failed", error);
    }
  }

  // Share code
  async function shareCode() {
    const code = userCode || "";

    if (!code.trim()) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${selectedProblem.title} — my ${currentLang} solution`,
          text: code,
        });

        return;
      } catch {
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(code);

      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1500);
    } catch (error) {
      console.error("Copy failed", error);
    }
  }

  // Escape regular expressions for code checks
  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Run problem checks
  async function runChecks() {
    const code = (userCode || "").toLowerCase();

    const results = selectedProblem.checks[currentLang].map((check) => {
      let passed = true;

      if (check.type === "includes") {
        passed = code.includes(check.value.toLowerCase());
      }

      if (check.type === "count") {
        const escaped = escapeRegExp(check.value);

        const count = (
          code.match(new RegExp(escaped, "gi")) || []
        ).length;

        passed = count >= check.min;
      }

      return {
        message: check.message,
        passed,
      };
    });

    setCheckResults(results);

    if (
      results.length > 0 &&
      results.every((check) => check.passed)
    ) {
      if (!isLoaded || !isSignedIn) return;

      try {
        const token = await getToken();

        const response = await fetch(
          `${import.meta.env.VITE_LINK}/completions`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              slug: selectedProblem.link,
              title: selectedProblem.title,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to save completion");
        }

        setCompletedProblems((previous) =>
          previous.includes(selectedProblem.link)
            ? previous
            : [...previous, selectedProblem.link]
        );
      } catch (error) {
        console.error("SAVING COMPLETION FAILED:", error);
      }
    }
  }

  // AI Assist
  async function submitToAI() {
    if (!userCode?.trim()) {
      setAiContent("Add code in the editor before asking for help.");
      return;
    }

    setAiLoading(true);
    setAiContent("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_LINK}/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            content: userCode,
            language: currentLang,
            problem: selectedProblem.title,
            correctAnswer: selectedProblem.solutionCode[currentLang],
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "AI request failed");
      }

      setAiContent(data.result);
    } catch (error) {
      console.error(error);

      setAiContent(
        "AI Assist is unavailable right now. Run the built-in checks or try again later."
      );
    } finally {
      setAiLoading(false);
    }
  }

  return (
    <div className="site-page practice-page" id="overall-program">
      <main id="main-content" className="workspace-layout">

        {isTool ? (
          <section className="workspace-tool">
            {isPid ? (
              <Tune embedded />
            ) : isElastic ? (
              <Suspense fallback={<p>Loading lesson...</p>}>
                <ElasticLesson />
              </Suspense>
            ) : (
              <div className="tool-intro">
                <h1>Robot Lab</h1>
                <p>Write it, deploy it, see it.</p>
                <Link to="/lab">Enter Robot Lab</Link>
              </div>
            )}
          </section>
        ) : (
          <>
            {/* LEFT: Instructions */}
            <aside className="workspace-instructions">
              <div className="instruction-top">
                <Link to="/problems" className="back-to-problems">
                  ← All problems
                </Link>

                <span className="exercise-number">
                  EXERCISE {String(selectedProblemIndex + 1).padStart(2, "0")}
                </span>

                <h1>{selectedProblem.title}</h1>

                <p className="exercise-description">
                  {selectedProblem.description}
                </p>
              </div>

              {selectedProblem.hints?.length > 0 && (
                <div className="instruction-hint">
                  <button
                    type="button"
                    onClick={() => setHintVisible((value) => !value)}
                    aria-expanded={hintVisible}
                  >
                    {hintVisible ? "Hide hint −" : "Need a hint? +"}
                  </button>

                  {hintVisible && (
                    <p>{selectedProblem.hints[0]}</p>
                  )}
                </div>
              )}

              <div className="instruction-navigation">
                <span>
                  Exercise {selectedProblemIndex + 1} of {problems.length}
                </span>

                <div>
                  <button
                    type="button"
                    disabled={selectedProblemIndex === 0}
                    onClick={() =>
                      selectProblem(problems[selectedProblemIndex - 1])
                    }
                    className="hover:cursor-pointer"
                  >
                    ← Previous
                  </button>

                  <button
                    type="button"
                    disabled={selectedProblemIndex === problems.length - 1}
                    onClick={() =>
                      selectProblem(problems[selectedProblemIndex + 1])
                    }
                    className="hover:cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </aside>

            {/* CENTER: Editor */}
            <section className="workspace-editor" id="browser-editor">
              <div className="editor-topbar">
                <div className="editor-file">
                  <span className="file-indicator" />

                  index.
                  {currentLang === "java"
                    ? "java"
                    : currentLang === "python"
                      ? "py"
                      : "cpp"}
                </div>

                <div
                  className={`editor-completion ${
                    completedProblems.includes(selectedProblem.link)
                      ? "completed"
                      : "incomplete"
                  }`}
                >
                  {completedProblems.includes(selectedProblem.link) ? (
                    <>
                      <span className="completion-check">✓</span>
                      <span>Completed</span>
                    </>
                  ) : (
                    <>
                      <span className="completion-circle">○</span>
                      <span>Not completed</span>
                    </>
                  )}
                </div>

                <div className="editor-language">
                  <select
                    aria-label="Programming language"
                    value={currentLang}
                    disabled={supportedLanguages.length <= 1}
                    onChange={(event) => changeLang(event.target.value)}
                  >
                    {supportedLanguages.map((language) => (
                      <option
                        key={language.value}
                        value={language.value}
                      >
                        {language.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="editor-frame workspace-editor-frame">
                <Editor
                  height="100%"
                  language={monacoLangMap[currentLang] ?? currentLang}
                  theme="frc-practice"
                  value={userCode}
                  onChange={(value) => setUserCode(value || "")}
                  beforeMount={defineEditorTheme}
                  onMount={(editor, monaco) => {
                    attachLint(monaco, editor);
                    registerJavaIntelliSense(monaco);
                    attachJavaHelpers(editor, { monaco });
                  }}
                  options={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 14,
                    lineHeight: 22,
                    bracketPairColorization: { enabled: true },
                    fixedOverflowWidgets: true,
                    parameterHints: {
                      enabled: true,
                      cycle: true,
                    },
                    hover: {
                      enabled: true,
                      delay: 250,
                      sticky: true,
                    },
                    suggest: {
                      showStatusBar: true,
                      preview: true,
                    },
                    minimap: { enabled: false },
                    padding: { top: 20, bottom: 20 },
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                  }}
                />
              </div>

              {/* Editor toolbar */}
              <div className="workspace-toolbar">
                <div className="toolbar-left">
                  <button
                    type="button"
                    onClick={() => {
                      setUserCode(
                        selectedProblem.starterCode[currentLang] || ""
                      );
                      setCheckResults([]);
                      setHintVisible(false);
                    }}
                    className="hover:cursor-pointer"
                  >
                    Reset
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setUserCode(
                        selectedProblem.solutionCode[currentLang] || ""
                      )
                    }
                    className="hover:cursor-pointer"
                  >
                    Show answer
                  </button>
                </div>

                <div className="toolbar-right">
                  <button
                    type="button"
                    onClick={shareLink}
                    className="hover:cursor-pointer"
                  >
                    {copiedLink ? "Copied!" : "Share"}
                  </button>

                  <button
                    type="button"
                    onClick={shareCode}
                    className="hover:cursor-pointer"
                  >
                    {copiedCode ? "Copied!" : "Share code"}
                  </button>
                </div>
              </div>
            </section>

            {/* RIGHT: Workspace tools */}
            <aside className="workspace-sidebar">
              <section className="workspace-panel checks-panel">
                <div className="workspace-panel-heading">
                  <h2>Checks</h2>

                  <span>
                    {checkResults.length > 0
                      ? `${checkResults.filter((check) => check.passed).length}/${checkResults.length}`
                      : "Not run"}
                  </span>
                </div>

                <div className="workspace-panel-content">
                  {checkResults.length > 0 ? (
                    <ul className="workspace-check-list" aria-live="polite">
                      {checkResults.map((check, index) => (
                        <li
                          key={`${check.message}-${index}`}
                          data-passed={check.passed}
                        >
                          <span>
                            {check.passed ? "✓" : "×"}
                          </span>

                          {check.message}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="workspace-empty">
                      Your test results will appear here after running checks.
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  className="panel-action mt-auto !bg-[#7AADFF] !text-black"
                  onClick={runChecks}
                >
                  <b>Run checks</b>
                </button>
              </section>

              <section className="workspace-panel ai-panel">
                <div className="workspace-panel-heading">
                  <h2>AI Assist</h2>
                  <span>AI</span>
                </div>

                <div className="workspace-panel-content ai-response">
                  {aiLoading
                    ? "Reviewing your code..."
                    : aiContent ||
                      "Need help? Ask AI to explain your code or give you a hint."}
                </div>

                <button
                  type="button"
                  className="panel-action"
                  onClick={submitToAI}
                  disabled={aiLoading}
                >
                  {aiLoading ? "Thinking..." : "Ask AI →"}
                </button>
              </section>
            </aside>
          </>
        )}
      </main>

      {!isTool && (
        <div className="workspace-progress">
          <span>
            {completedProblems.length} problems completed
          </span>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min(
                  100,
                  (completedProblems.length / problems.length) * 100
                )}%`,
              }}
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Program;
