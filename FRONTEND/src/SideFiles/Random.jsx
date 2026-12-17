
import { Link } from "react-router-dom";
import "./css/random.css";
function Random() {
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
    </main>
  );
}
export default Random;
