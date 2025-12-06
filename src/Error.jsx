function Error() {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="error-container">
      <div className="error-wrapper">
        {/* Error Icon */}
        <div className="error-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path d="M12 8V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="16" r="1" fill="currentColor" />
          </svg>
        </div>

        {/* Error Title */}
        <h2 className="error-title">Oops! Something Went Wrong</h2>

        {/* Error Description */}
        <p className="error-description">
          We couldn't fetch the quiz questions from the server. This might be a temporary issue.
        </p>

        {/* Error Details */}
        <div className="error-details">
          <h3>Possible Causes:</h3>
          <ul>
            <li>The server might not be running</li>
            <li>Network connection issues</li>
            <li>The API endpoint is unavailable</li>
          </ul>
        </div>

        {/* Troubleshooting Steps */}
        <div className="error-steps">
          <h3>What You Can Do:</h3>
          <ol>
            <li>Check if the server is running on <code>localhost:8000</code></li>
            <li>Verify your internet connection</li>
            <li>Try refreshing the page</li>
            <li>Contact support if the problem persists</li>
          </ol>
        </div>

        {/* Action Buttons */}
        <div className="error-actions">
          <button className="btn btn-retry" onClick={handleRetry}>
            <span className="retry-icon">↻</span>
            Retry
          </button>
        </div>

        {/* Error Code */}
        <p className="error-code">Error Code: FETCH_FAILED</p>
      </div>
    </div>
  );
}

export default Error;
