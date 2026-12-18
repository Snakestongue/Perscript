
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Random from "./SideFiles/Random.jsx";
import Footer from "./components/Footer.js";
import FeedbackPopover from "./components/FeedbackPopover.js";
// import MotorShowcase from "./components/MotorShowcase.jsx";

import "./home.css";

gsap.registerPlugin(ScrollTrigger);

const subsystems = {
  Shooter: {
    label: "VELOCITY CONTROL",
    title: "Shooter",
    description:
      "Learn how to program shooters with PID & Feedforward.",
    code: "shooterMotor.set(speed);",
    link: "/program/java/full-shooter-subsystem/",
    number: "1",
    details: ["PID", "Feedforward", "MotionMagic"],
  },
  Intake: {
    label: "GAME PIECE ACQUISITION",
    title: "Intake",
    description:
      "Learn how to program intakes with Commands & Sensors.",
    code: "intake.runIntake();",
    link: "/program/java/full-intake-subsystem/",
    number: "2",
    details: ["Commands", "Triggers", "Sensors"],
  },
  Elevator: {
    label: "MECHANISM CONTROL",
    title: "Elevator",
    description:
      "Learn how to program elevators with Limit Switches & Constants.",
    code: "elevatorMotor.stopMotor();",
    link: "/program/java/full-elevator-subsystem/",
    number: "3",
    details: ["Limit switches", "Constants", "Conditionals"],
  },
  Arm: {
    label: "POSITION CONTROL",
    title: "Arm",
    description:
      "Learn how to program arms with Constants & Encoders.",
    code: "armMotor.setVoltage(v);",
    link: "/program/java/full-arm-subsystem/",
    number: "44",
    details: ["Commands", "Encoders", "Feedforward"],
  },
};

const tracks = [
  {
    number: "1",
    title: "Programming practice",
    description:
      "Write Java, C++, and Python tolsve solve exercises.",
    action: "Explore problems",
    to: "/problems",
    tag: "PRACTICE",
    detail: "58 coding exercises",
  },
  {
    number: "2",
    title: "Debugging",
    description:
      "Find mistakes and understand why code fails.",
    action: "Start debugging",
    to: "/debug",
    detail: "60 programming questions",
  },
  {
    number: "3",
    title: "Reference",
    description:
      "Learn how motors, sensors and command-based programming is used in real robot code.",
    action: "Browse tutorials",
    to: "/reference/",
    detail: "Guides and documentation",
  },
  {
    number: "04",
    title: "Daily challenge",
    description:
      "Test your knowledge with a new programming challenge every day.",
    action: "Take the challenge",
    to: "/daily-challenge",
    detail: "A new challenge every day",
  },
];

function App() {
  const root = useRef(null);
  const [selected, setSelected] = useState("Shooter");

  const active = subsystems[selected];

  useEffect(() => {
    document.title = "Perscript | Learn FRC Programming";

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // HERO ENTRANCE
        gsap.from(".hero-copy > *", {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
        });

        gsap.from(".hero-dashboard", {
          x: 35,
          opacity: 0,
          scale: 0.97,
          duration: 1.1,
          delay: 0.25,
          ease: "power3.out",
        });

        gsap.from(".hero-bottomline", {
          y: 15,
          opacity: 0,
          duration: 0.7,
          delay: 0.7,
        });

        // FLOATING HERO ELEMENTS
        gsap.to(".floating-card-one", {
          y: -9,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".floating-card-two", {
          y: 9,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // SECTION REVEALS
        gsap.utils.toArray(".reveal").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        // CODE EDITOR
        gsap.from(".code-line", {
          opacity: 0,
          x: -12,
          stagger: 0.1,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".code-demo",
            start: "top 80%",
            once: true,
          },
        });

        // LEARNING CARDS
        // LEARNING CARDS
        gsap.from(".path-card", {
          y: 20,
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".paths-grid",
            start: "top 90%",
            once: true,
          },
        });

        // PID GRAPH
        gsap.fromTo(
          ".graph-line",
          { strokeDashoffset: 700 },
          {
            strokeDashoffset: 0,
            duration: 2.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".lab-visual",
              start: "top 80%",
              once: true,
            },
          }
        );

        return () => { };
      });

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, []);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <div ref={root} className="perscript-home">
      <main>
        <section className="engineering-hero">
          <div className="hero-grid" aria-hidden="true" />

          <div className="hero-inner">
            <div className="hero-copy">
              <h1>
                Learn FRC programming.
                <span>Like really learn it.</span>
              </h1>

              <p className="hero-description">
                Write code in Java, C++ or Python to transform your skills before build season.
              </p>

              <div className="hero-actions">
                <Link to="/problems" className="primary-action">
                  Start practicing <span>↗</span>
                </Link>

                <Link to="/reference" className="secondary-action">
                  Explore the reference <span>→</span>
                </Link>
              </div>
            </div>
            <div className="hero-dashboard">
              <div className="dashboard-content">
                <div className="dashboard-heading">
                  <div>
                    <h2 className="rs">Robot Simulation</h2>
                  </div>
                </div>

                {/* the field component thingy */}
                <div className="robot-diagram frc-simulation">
                  <div className="field-grid" />
                  <div className="frc-field">
                    <div className="field-boundary">
                      <div className="field-blue-zone" />
                      <div className="field-red-zone" />
                      <div className="field-center-line" />
                      <div className="field-center-circle" />

                      <div className="field-community field-community-blue">
                        <span>BLUE ALLIANCE</span>
                      </div>

                      <div className="field-community field-community-red">
                        <span>RED ALLIANCE</span>
                      </div>

                      <div className="field-structure structure-left">
                        <div />
                        <div />
                        <div />
                      </div>

                      <div className="field-structure structure-right">
                        <div />
                        <div />
                        <div />
                      </div>

                      <div className="field-line field-line-one" />
                      <div className="field-line field-line-two" />
                    </div>
                  </div>

                  <div className="frc-robot">
                    <div className="robot-shadow" />
                    <div className="swerve-wheel wheel-fl">
                      <div />
                    </div>
                    <div className="swerve-wheel wheel-fr">
                      <div />
                    </div>
                    <div className="swerve-wheel wheel-bl">
                      <div />
                    </div>
                    <div className="swerve-wheel wheel-br">
                      <div />
                    </div>
                    <div className="robot-chassis">
                      <div className="chassis-frame">
                        <div className="chassis-crossbar" />
                        <div className="chassis-crossbar crossbar-two" />

                        <div className="chassis-electronics">
                          <span>353</span>
                          <small>POBOTS</small>
                        </div>

                        <div className="chassis-motor motor-one" />
                        <div className="chassis-motor motor-two" />
                        <div className="chassis-motor motor-three" />
                        <div className="chassis-motor motor-four" />
                        <div className="robot-intake">
                          <div className="intake-roller" />
                          <div className="intake-roller roller-two" />
                          <div className="intake-support" />
                        </div>
                        <div className="robot-elevator">
                          <div className="elevator-rail rail-left" />
                          <div className="elevator-rail rail-right" />
                          <div className="elevator-crossbar" />
                          <div className="elevator-top" />
                        </div>
                      </div>
                    </div>
                    <div className="robot-number">353</div>
                  </div>
                  <div className="robot-position">
                    ROBOT POSITION
                  </div>
                  <div className="field-coordinates">
                    <span>X <b>042.8</b></span>
                    <span>Y <b>018.4</b></span>
                  </div>
                  <div className="driver-station">
                    <div className="ds-header">
                      <div className="ds-status">
                        <span />
                        DRIVER STATION
                      </div>
                      <span className="ds-connected">CONNECTED</span>
                    </div>
                    <div className="ds-main">
                      <div className="ds-mode">
                        <small>ROBOT MODE</small>
                        <strong>TELEOP</strong>
                      </div>
                      <div className="ds-timer">
                        <small>MATCH TIME</small>
                        <strong>01:24</strong>
                      </div>
                    </div>
                    <div className="ds-footer">
                      <span><i /> JOYSTICK 1</span>
                      <span><i /> ROBORIO</span>
                      <span><i /> ENABLED</span>
                    </div>
                  </div>
                  <div className="field-legend">
                    <span><i /> BLUE ALLIANCE</span>
                    <span><i /> ROBOT
                    </span>
                  </div>
                </div>
                <div className="dashboard-metrics">
                  <div className="metric-card">
                    <span>DRIVE OUTPUT</span>
                    <strong>82.4<small>%</small></strong>
                    <div className="metric-track">
                      <i style={{ width: "82%" }} />
                    </div>
                  </div>
                  <div className="metric-card">
                    <span>BATTERY</span>
                    <strong>12.6<small>V</small></strong>
                    <div className="metric-track">
                      <i style={{ width: "91%" }} />
                    </div>
                  </div>
                  <div className="metric-card">
                    <span>LOOP TIME</span>
                    <strong>20<small>ms</small></strong>
                    <div className="metric-track">
                      <i style={{ width: "65%" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="floating-card floating-card-one">
                <span className="floating-icon">⌁</span>
                <div>
                  <strong>PID CONTROL</strong>
                  <small>Position tracking</small>
                </div>
                <span className="floating-check">✓</span>
              </div>
              <div className="floating-card floating-card-two">
                <span className="floating-icon">{"</>"}</span>
                <div>
                  <strong>JAVA</strong>
                  <small>Command based</small>
                </div>
                <span className="floating-check">✓</span>
              </div>
              <p className="disclaimer">This does not exist in this platform. It's just a visual.</p>
            </div>
          </div>
        </section>
        {/* <MotorShowcase /> */}
        <section className="subsystem-section">
          <div className="section-inner">
            <div className="section-heading reveal">
              <h2>Every mechanism runs with a program.</h2>
              <p>
                Explore the subsystems that make a robot run.
              </p>
            </div>
            <div className="subsystem-explorer reveal">
              <div className="subsystem-tabs">
                {Object.keys(subsystems).map((name, index) => (
                  <button
                    key={name}
                    onClick={() => setSelected(name)}
                    className={
                      selected === name
                        ? "subsystem-tab active"
                        : "subsystem-tab"
                    }>
                    <span>0{index + 1}</span>
                    {name}
                    <span className="tab-arrow">↗</span>
                  </button>
                ))}
              </div>
              <div className="subsystem-detail" key={selected}>
                <h3><b>{active.title}</b></h3>
                <p>{active.description}</p>

                <div className="subsystem-features">
                  {active.details.map((detail) => (
                    <span key={detail}>
                      {detail}
                    </span>
                  ))}
                </div>

                <div className="subsystem-code">
                  <span>JAVA</span>
                  <code>{active.code}</code>
                  <span className="code-copy-icon">↗</span>
                </div>
                <Link to={active.link} className="text-link">
                  Explore this problem <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="code-section">
          <div className="section-inner code-layout">

            <div className="code-demo reveal">
              <div className="code-window-header">
                <div className="window-dots">
                  <i /><i /><i />
                </div>
                <span>Intake.java</span>
                <span className="editor-language">JAVA</span>
              </div>

              <div className="code-window-body">
                <div className="code-line">
                  <span>01</span>
                  <code><i>package</i> frc.robot.subsystems;</code>
                </div>
                <div className="code-line">
                  <span>02</span>
                  <code><i>import</i> com.ctre.phoenix6.hardware.TalonFX;</code>
                </div>
                <div className="code-line">
                  <span>03</span>
                  <code />
                </div>
                <div className="code-line">
                  <span>04</span>
                  <code><i>public class</i> Intake {"{"}</code>
                </div>
                <div className="code-line">
                  <span>05</span>
                  <code>  <i>private final</i> TalonFX motor = <i>new</i> TalonFX(<b>1</b>);</code>
                </div>
                <div className="code-line">
                  <span>06</span>
                  <code />
                </div>
                <div className="code-line">
                  <span>07</span>
                  <code>  <i>public void</i> setSpeed(<i>double</i> speed) {"{"}</code>
                </div>
                <div className="code-line">
                  <span>08</span>
                  <code>    motor.set(speed);</code>
                </div>
                <div className="code-line">
                  <span>09</span>
                  <code>  {"}"}</code>
                </div>
                <div className="code-line">
                  <span>10</span>
                  <code>{"}"}</code>
                </div>
              </div>
            </div>
            <div className="code-copy reveal special-section">
              <h2>Don't just read about programming.</h2>
              <p>
                Practice the same concepts used in real FRC robot projects from dashboards to subsystems.
              </p>
              <div className="code-benefits special-section">
                <span><i /> Interactive code editor</span>
                <span><i /> Pathplanner and Elastic</span>
                <span><i /> PID and Feedforward Lab</span>
              </div>
              <Link to="/problems" className="text-link">
                Start programming <span>→</span>
              </Link>
            </div>
          </div>
        </section>
        <section className="paths-section">
          <div className="section-inner">
            <div className="section-heading reveal">
              <h2>Everything starts with code.</h2>
              <p>
                Everything you need to learn and practice with
                FRC programming.
              </p>
            </div>
            <div className="paths-grid">
              {tracks.map((track) => (
                <Link
                  to={track.to}
                  className="path-card">
                  <h3>{track.title}</h3>
                  <p>{track.description}</p>
                  <span className="path-detail">{track.detail}</span>
                  <div className="path-card-bottom">
                    {track.action}
                    <span>↗</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="lab-section">
          <div className="section-inner lab-inner reveal">
            <div>
              <h2>Start testing in the labs.</h2>
              <p>
                Experiment with PID tuning, Elastic, Pathplanner and real robot code.
                Understand how your robot code translate
                into real movement.
              </p>
              <div className="code-benefits">
                <span><i /> PID tuning lab</span>
                <span><i /> Dashboard experimentation</span>
                <span><i /> Real robot code</span>
              </div>
              <div className="button-lab">
                <Link to="/lab" className="primary-action">
                  Explore Robot Lab <span>↗</span>
                </Link>
                <Link to="program/pid-lab/" className="primary-action pa2">
                  Explore PID Tuner <span>↗</span>
                </Link>
              </div>
            </div>
            <div className="lab-visual">
              <div className="lab-visual-top">
                <div>
                  <span>PID TUNING</span>
                  <strong>Position controller</strong>
                </div>
                <span className="lab-live"><i /> RUNNING</span>
              </div>
              <div className="lab-stats-row">
                <div className="lab-stat">
                  <span>kP</span>
                  <strong>0.42</strong>
                  <small>PROPORTIONAL GAIN</small>
                </div>
                <div className="lab-stat">
                  <span>kI</span>
                  <strong>0.01</strong>
                  <small>INTEGRAL GAIN</small>
                </div>
                <div className="lab-stat">
                  <span>kD</span>
                  <strong>0.08</strong>
                  <small>DERIVATIVE GAIN</small>
                </div>
              </div>
              <div className="lab-graph">
                <div className="graph-label">POSITION / TIME</div>
                <svg viewBox="0 0 420 180" role="img" aria-label="Illustrative PID response curve">
                  <path d="M0 145 H420 M0 95 H420 M0 45 H420" />
                  <path
                    className="graph-line"
                    d="M0 145 C45 145 50 15 115 35 S180 95 235 75 S300 85 350 82 S390 82 420 82"
                  />
                  <path
                    className="graph-target"
                    d="M0 82 H420"
                  />
                </svg>
              </div>
              <div className="lab-stat-bottom">
                <span>SETPOINT <b>80.0</b></span>
                <span>OUTPUT <b>79.8</b></span>
                <span className="lab-connected"><i /> CONNECTED</span>
              </div>
            </div>
          </div>
        </section>
        <section className="final-section">
          <div className="final-grid" aria-hidden="true" />

          <div className="final-content reveal">
            <h2>
              Your next robot
              <br />
              <span>starts with code.</span>
            </h2>
            <Link to="/problems" className="primary-action !mt-8">
              Start practicing <span>↗</span>
            </Link>
          </div>
        </section>
        <FeedbackPopover />
      </main>
      <Footer />
    </div>
  );
}

export default App;
