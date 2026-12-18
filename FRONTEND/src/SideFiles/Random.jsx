
import { Link } from "react-router-dom";
import "./css/random.css";
import { useEffect } from "react";
import Footer from "../components/Footer.js";
function Random() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, []);
  useEffect(() => {
    document.title = "Perscript | Not Found";
  });
  return (
    <main className="not-found">
      <div className="not-found-content">
        <span className="not-found-code">404</span>

        <h1 className="pnf">Page not found.</h1>

        <p>
          This page doesn't exist or may have been moved.
        </p>

        <Link to="/" className="not-found-home">
          Back to home <span>→</span>
        </Link>
      </div>
      <Footer />
    </main>
    
  );
}
export default Random;
