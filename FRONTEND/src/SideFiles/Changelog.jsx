
import { useState } from "react";
import "./css/cl.css";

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
    ],
  },
];

const categoryStyles = {
  New: "new",
  Improved: "improved",
  Bugs: "bugs",
  Removed: "removed",
  Security: "security",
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
            <h3>{changelog[0]?.version}</h3>
          </div>

          <span className="changelog-status">
            Latest release
          </span>
        </div>

        <section className="changelog-history">
          <div className="changelog-section-heading">
            <h2>Release history</h2>
          </div>

          {changelog.map((release) => {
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
                            className={`changelog-category-tag ${
                              categoryStyles[group.category] || ""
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
        </section>

        <footer className="changelog-footer">
          <p>More improvements are on the way.</p>
        </footer>

      </div>
    </main>
  );
}