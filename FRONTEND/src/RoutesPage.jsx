import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useState } from "react";
import { MotionConfig } from "motion/react";

import App from "./App.jsx";
import GA from "./GA.jsx";
import TeamModal from "./Team.jsx";
import Header from "./components/Header.jsx";
import Nav from "./components/Nav.jsx";
const Bug = lazy(() => import("./SideFiles/Bug.jsx"));
const CL = lazy(() => import("./SideFiles/Changelog.jsx"));
const PP = lazy(() => import("./SideFiles/PP.tsx"));
const Sug = lazy(() => import("./SideFiles/Sug.jsx"));
const Tut = lazy(() => import("./SideFiles/Tut.tsx"));
const Program = lazy(() => import("./SideFiles/Program.jsx"));
const Problems = lazy(() => import("./SideFiles/Problems.jsx"));
const Random = lazy(() => import("./SideFiles/Random.jsx"));

const Daily = lazy(() => import("./SideFiles/Daily.jsx"));
const Tune = lazy(() => import("./SideFiles/Tune.jsx"));
const LabDesktop = lazy(() => import("./mocks/lab-desktop/index.jsx"));


// The Robot Lab fills the screen, so the site header and nav would sit on top of it.
function SiteChrome() {
  if (useLocation().pathname.startsWith("/lab")) return null;
  return (
    <>
      <Header />
      <Nav />
    </>
  );
}

function RoutesPage() {
  const [team, setTeam] = useState(() => !localStorage.getItem("teamNumber"));
  const handleSubmit = async (num) => {
    setTeam(false);
    try {
      const resp = await fetch("https://frc-programming-practice.onrender.com/alert",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ numReq: num }),
        }
      )
      const data = await resp.json();
      if (resp.ok) {
        localStorage.setItem("teamNumber", num);
        console.log("Number logged")
      } else {
        alert(data.message);
        console.log(data.message)
      }
    } catch (error) {
      console.error(error);
      alert("Error submitting team number");
    }
  };
  return (
    <BrowserRouter basename="/Perscript">
      <GA />
      {team && <TeamModal onSubmit={handleSubmit} />}
      <MotionConfig reducedMotion="user">
        <div className="app-content" inert={team ? true : undefined} aria-hidden={team ? "true" : undefined}>
          <SiteChrome />
          <Suspense fallback={<main className="route-loading" aria-live="polite">Loading practice tools…</main>}>
            <Routes>
              <Route path="/" element={<App />} />
              <Route path="/debug/" element={<Bug />} />
              <Route path="/debug/:language/:difficulty/" element={<Bug />} />
              <Route path="/debug/:language/:difficulty/:mode/" element={<Bug />} />
              <Route path="/privacy-policy/" element={<PP />} />
              <Route path="/suggestion/" element={<Sug />} />
              <Route path="*" element={<Random />} />
              <Route path="/reference/" element={<Tut />} />
              <Route path="/reference/oop/" element={<Tut section="oop" />} />
              <Route path="/reference/motors/" element={<Tut section="motors" />} />
              <Route path="/reference/robot-structure/" element={<Tut section="structure" />} />

              <Route path="/problems" element={<Problems />} />
              <Route path="/program/:lang/:problemLink/" element={<Program />} />
              <Route path="/program/" element={<Program />} />
              <Route path="/program/pid-lab/" element={<Program />} />
              <Route path="/program/elastic/" element={<Program />} />
              <Route path="/program/desktop/" element={<Program />} />
              <Route path="/lab/" element={<div style={{ position: "fixed", inset: 0, zIndex: 200, background: "#09090b" }}><LabDesktop /></div>} />
              <Route path="/daily-challenge/" element={<Daily />} />
              <Route path="/change-log/" element={<CL />} />
            </Routes>
          </Suspense>
        </div>
      </MotionConfig>
    </BrowserRouter>
  );
}

export default RoutesPage;
