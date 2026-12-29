import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="placeholder-page">
      <div className="container">
        <span className="placeholder-page__label">Error</span>
        <h1 className="placeholder-page__title">404 - Page Not Found</h1>
        <p className="placeholder-page__description">
          The page you are looking for does not exist.
        </p>
        <Link className="placeholder-link" to="/">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
