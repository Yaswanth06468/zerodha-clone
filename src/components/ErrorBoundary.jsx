import { Component } from 'react';
import { Link } from 'react-router-dom';
import './ErrorBoundary.css';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <section className="error-boundary" aria-labelledby="error-boundary-title">
          <div className="container">
            <div className="error-boundary__card" role="alert">
              <span className="error-boundary__badge">Unexpected Error</span>
              <h1 id="error-boundary-title" className="error-boundary__title">
                Something Went Wrong
              </h1>
              <p className="error-boundary__description">
                We encountered an unexpected issue while displaying this view.
                You can try loading it again or return safely to the homepage.
              </p>
              <div className="error-boundary__actions">
                <button
                  type="button"
                  className="error-boundary__btn error-boundary__btn--primary"
                  onClick={this.handleReset}
                >
                  Try Again
                </button>
                <Link
                  to="/"
                  className="error-boundary__btn error-boundary__btn--secondary"
                  onClick={this.handleReset}
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
