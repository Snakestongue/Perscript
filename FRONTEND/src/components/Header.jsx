
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Show, SignInButton, SignUpButton, UserButton, useAuth } from "@clerk/react";
import Auth from "./Auth.jsx";
import "./css/header.css";

// Sliding Animation
const menuVariants = {
  initial: (direction) => ({
    x: direction * 24,
    opacity: 0,
  }),
  active: { x: 0, opacity: 1 },
  exit: (direction) => ({
    x: direction * -24,
    opacity: 0,
  }),
};

// The items in the nav except the login stuff
const navItems = [
  { label: "Practice", index: 0 },
  { label: "Debug", index: 1 },
  { label: "Reference", index: 2 },
  { label: "Daily Challenge", index: 3 },
];

//self-explanatory, it's all the content for head-hover
const menuData = {
  0: {
    title: "Practice workspace",
    description: "Build your FRC programming skills through hands-on practice.",
    links: [
      {
        to: "/problems",
        title: "Coding Problems",
        description: "Java, Python, and C++ programming challenges.",
      },
      {
        to: "/program/pid-lab/",
        title: "PID Tuning Lab",
        description: "Explore PID and Feedforward constants.",
      },
      {
        to: "/program/elastic/",
        title: "Elastic Dashboard Lab",
        description: "Explore the Elastic dashboard.",
      },
      {
        to: "/lab/",
        title: "Robot Lab",
        description: "Explore real robot code, PathPlanner, and Driver Station.",
      },
    ],
    cta: "/problems",
    ctaText: "Try practicing",
  },

  1: {
    title: "Debugging drills",
    description: "Learn to identify and fix common programming mistakes.",
    links: [
      {
        to: "/debug/java/all/mcq",
        title: "Multiple Choice",
        description: "Identify bugs in Java code through multiple-choice questions.",
      },
      {
        to: "/debug/java/all/line",
        title: "Find the Line",
        description: "Locate faulty lines in Java code.",
      },
      {
        to: "/debug/java/all/fix",
        title: "Fix the Code",
        description: "Rewrite Java code to correct programming errors.",
      },
    ],
    cta: "/debug",
    ctaText: "Try debugging",
  },

  2: {
    title: "Reference library",
    description: "Understand the concepts behind the code.",
    links: [
      {
        to: "/reference/oop",
        title: "Object-oriented programming",
        description: "Learn constructors, methods, and objects.",
      },
      {
        to: "/reference/motors",
        title: "Motor controllers",
        description: "Learn about SparkMAX and TalonFX.",
      },
      {
        to: "/reference/robot-structure",
        title: "Robot structure",
        description: "Learn how commands, constants, and triggers work.",
      },
    ],
    cta: "/reference",
    ctaText: "Browse reference",
  },

  3: {
    title: "Daily Challenge",
    description: "A new programming challenge every day.",
    links: [
      {
        to: "/daily-challenge",
        title: "Today's challenge",
        description: "Test your programming skills.",
      },
    ],
    cta: "/daily-challenge",
    ctaText: "Try challenge",
  },
};
function Header() {
  const location = useLocation();
  const activeIndex =
    location.pathname.startsWith("/program") ||
      location.pathname.startsWith("/problems")
      ? 0
      : location.pathname.startsWith("/debug")
        ? 1
        : location.pathname.startsWith("/reference")
          ? 2
          : location.pathname.startsWith("/daily")
            ? 3
            : -1;
  const [menuIndex, setMenuIndex] = useState(null);
  const [direction, setDirection] = useState(1);
  const lastMenuIndex = useRef(activeIndex >= 0 ? activeIndex : 0);
  function openMenu(index) {
    setDirection(index >= lastMenuIndex.current ? 1 : -1);
    lastMenuIndex.current = index;
    setMenuIndex(index);
  }
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setMenuIndex(null);
      }
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);
  useEffect(() => {
    setMenuIndex(null);
  }, [location.key]);

  function triggerProps(index) {
    return {
      type: "button",
      className: `ps-header-nav-link ${activeIndex === index ? "ps-header-nav-link-active" : ""
        }`,
      "aria-expanded": menuIndex === index,
      "aria-controls": "ps-header-mega-menu",
      onPointerEnter: () => openMenu(index),
      onFocus: () => openMenu(index),
      onClick: () =>
        setMenuIndex((current) => current === index ? null : index),
    };
  }

  return (
    <header className="ps-header">
      <div className="ps-header-inner">
        <Auth />
        <Link
          to="/"
          className="ps-header-brand"
          aria-label="FRC Programming Practice home"
        >
          <span className="ps-header-brand-name">
            <img src="IMG/image.png" alt="" />
            Perscript
          </span>
        </Link>
        <div
          className="ps-header-navigation"
          onPointerLeave={() => setMenuIndex(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setMenuIndex(null);
            }
          }}
        >
          <nav
            className="ps-header-nav"
            aria-label="Primary navigation">
            <div className="ps-header-nav-items">
              {navItems.map(({ label, index }) => (
                <button key={index} {...triggerProps(index)}>
                  {label}

                  {index === 1 && (
                    <span className="ps-header-new-badge">NEW</span>
                  )}

                  {activeIndex === index && (
                    <motion.span
                      layoutId="ps-header-active-indicator"
                      className="ps-header-active-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 35,
                      }}
                    />
                  )}
                </button>
              ))}
            </div>
            <div className="ps-header-auth">
              <Show when="signed-out">
                <SignInButton forceRedirectUrl={`${window.location.origin}/Perscript/`}>
                  <button className="ps-header-login">
                    Log in
                  </button>
                </SignInButton>
                <SignUpButton forceRedirectUrl={`${window.location.origin}/Perscript/`}>
                  <button className="ps-header-signup">Get started </button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <UserButton />
              </Show>
            </div>
          </nav>
          <AnimatePresence>
            {menuIndex !== null && menuData[menuIndex] && (
              <motion.div
                id="ps-header-mega-menu"
                className="ps-header-dropdown"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.16 }}>
                <AnimatePresence
                  initial={false}
                  mode="wait"
                  custom={direction}>
                  <motion.div
                    key={menuIndex}
                    className="ps-header-dropdown-content"
                    custom={direction}
                    variants={menuVariants}
                    initial="initial"
                    animate="active"
                    exit="exit"
                    transition={{ duration: 0.2 }}>
                    <HeaderMegaMenu data={menuData[menuIndex]} />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

function HeaderMegaMenu({ data }) {
  return (
    <div className="ps-header-mega-layout">

      <div className="ps-header-mega-heading">
        <h3>{data.title}</h3>
        <p>{data.description}</p>
      </div>
      <div className="ps-header-mega-links">
        {data.links.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="ps-header-mega-link">
            <strong>{item.title}</strong>
            <span>{item.description}</span>
          </Link>
        ))}
      </div>
      <Link
        to={data.cta}
        className="ps-header-mega-cta">
        {data.ctaText}
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
export default Header;
