
import { useState, useEffect } from "react";
import "./css/cl.css";
import FeedbackPopover from "../components/FeedbackPopover.js";
import Footer from "../components/Footer.js";
import { Link } from "react-router-dom";

const changelog = [
  {
    version: "V4.0.0",
    date: "December 17, 2026",
    title: "V4 Released",
    description: "Expansion of programming problems & new frontend.",
    type: "Major",
    updates: [
      {
        category: "New",
        items: [
          "58 programming problems added, especially full subsystems and SparkMAX.",
        ],
      },
      {
        category: "Improved",
        items: [
          "Completely redesigned frontend.",
          "Updated problems, with questions fixed/removed. Routes also have been changed, so your problem might be there, just different link.",
          "Fixed routing and a 404 page for invalid routes.",
        ],
      },
      {
        category: "Bugs",
        items: [
          "Bugs: None! If you find one, leave a suggestion (on home page)!",
        ],
      },
      {
        category: "Known Issues",
        items: [
          "VIM is no longer supported. I'm working on fixing this!",
          "Telemetry (Smartdashboard) is outdated although it's spread throughout this site!",
          "TalonFX: Most problems still use set() instead of setThrottle().",
          "No footer on Changelog.jsx and Problems.jsx"
        ],
      },
    ],
  },
  {
    version: "V4.1.0",
    date: "December 22, 2026",
    title: "Debugging Page Improved",
    description: "Expansion of the debugging page.",
    type: "Major",
    updates: [
      {
        category: "New",
        items: [
          "Debugging Page fully revamped to include find the line and rewrite code questions.",
        ],
      },
      {
        category: "Improved",
        items: [
          "Debugging Page improved.",
          "Login System now supports debugging and saves progress",
        ],
      },
      {
        category: "Bugs",
        items: [
          "Bugs: None! If you find one, leave a suggestion",
        ],
      },
      {
        category: "Known Issues",
        items: [
          "**Same as Before, haven't fixed it yet sorry**",
          "VIM is no longer supported. I'm working on fixing this!",
          "Telemetry (Smartdashboard) is outdated although it's spread throughout this site!",
          "TalonFX: Most problems still use set() instead of setThrottle().",
          "No footer on Changelog.jsx and Problems.jsx"
        ],
      },
    ],
  },
];


const categoryStyles = {
  New: "new",
  Improved: "improved",
  Bugs: "bugs",
  Removed: "removed",
  Security: "security",
  "Known Issues": "known-issues",
};

export default function Changelog() {
  const [expanded, setExpanded] = useState({
    "V4.0.0": true,
  });

  const toggleRelease = (version) => {
    setExpanded((prev) => ({
      ...prev,
      [version]: !prev[version],
    }));
  };
  useEffect(() => {
    document.title = "Perscript | Change Log";
  });
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <main className="changelog-page">
      <div className="changelog-container">

        <header className="changelog-header">
          <h1>Changelog</h1>
          <p>Follow the latest updates and changes to Perscript.</p>
        </header>

        <div className="changelog-current">
          <div>
            <span className="changelog-current-label">
              CURRENT VERSION
            </span>
            <h3>{changelog[1]?.version}</h3>
          </div>

          <span className="changelog-status">
            Latest release
          </span>
        </div>

        <section className="changelog-history">
          <div className="changelog-section-heading">
            <h2>Release history</h2>
          </div>

          {[...changelog].reverse().map((release) => {
            const isExpanded = !!expanded[release.version];

            return (
              <article
                className="changelog-release"
                key={release.version}
              >
                <button
                  className="changelog-release-header"
                  onClick={() => toggleRelease(release.version)}
                  aria-expanded={isExpanded}
                >
                  <div className="changelog-release-info">
                    <div className="changelog-release-meta">
                      <span className="changelog-version">
                        {release.version}
                      </span>

                      <span className="changelog-date">
                        {release.date}
                      </span>

                      <span
                        className={`changelog-type ${release.type.toLowerCase()}`}
                      >
                        {release.type}
                      </span>
                    </div>

                    <h3>{release.title}</h3>
                    <p>{release.description}</p>
                  </div>

                  <span className="changelog-expand">
                    {isExpanded ? "−" : "+"}
                  </span>
                </button>

                {isExpanded && (
                  <div className="changelog-release-content">
                    {release.updates.map((group) => (
                      <section
                        className="changelog-category"
                        key={group.category}
                      >
                        <div className="changelog-category-heading">
                          <span
                            className={`changelog-category-tag ${categoryStyles[group.category] || ""
                              }`}
                          >
                            {group.category}
                          </span>
                        </div>

                        <ul>
                          {group.items.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
          <FeedbackPopover />
        </section>

        <footer className="changelog-footer">
          <p>If you would like to contribute please visit the <a className="special-github"
            href="https://github.com/Snakestongue/Perscript"
            target="_blank"
            rel="noopener noreferrer"
          >Github</a> and feel free to make a pull request!
          </p>
          <p>If you find another issue/bug please leave a suggestion.</p>
        </footer>

      </div>

    </main>
  );
}