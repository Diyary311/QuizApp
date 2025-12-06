import React from 'react'

function Finish({ points, Max_Points, dispatch }) {
    const percentage = (points / Max_Points) * 100;

    // Determine emoji and message based on score
    let emoji, message, performanceClass;

    if (percentage === 100) {
        emoji = "🏆";
        message = "Perfect Score! You're a Quiz Master!";
        performanceClass = "perfect";
    } else if (percentage >= 80) {
        emoji = "🎉";
        message = "Excellent Work! Outstanding Performance!";
        performanceClass = "excellent";
    } else if (percentage >= 60) {
        emoji = "😊";
        message = "Good Job! Keep It Up!";
        performanceClass = "good";
    } else if (percentage >= 40) {
        emoji = "🤔";
        message = "Not Bad! Room for Improvement!";
        performanceClass = "average";
    } else {
        emoji = "💪";
        message = "Keep Practicing! You'll Do Better!";
        performanceClass = "needs-practice";
    }

    return (
        <div className="finish-container">
            <div className={`finish-card ${performanceClass}`}>
                {/* Emoji Animation */}
                <div className="finish-emoji">{emoji}</div>

                {/* Performance Message */}
                <h2 className="finish-title">{message}</h2>

                {/* Score Display */}
                <div className="finish-score">
                    <div className="score-circle">
                        <div className="score-percentage">{Math.round(percentage)}%</div>
                        <div className="score-label">Score</div>
                    </div>
                </div>

                {/* Points Details */}
                <div className="finish-details">
                    <p className="points-text">
                        You scored <strong>{points}</strong> out of <strong>{Max_Points}</strong> points
                    </p>
                </div>

                {/* Restart Button */}
                <button
                    className="btn btn-restart"
                    onClick={() => dispatch({ type: 'restart' })}
                >
                    🔄 Restart Quiz
                </button>
            </div>
        </div>
    )
}

export default Finish