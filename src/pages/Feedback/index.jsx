import React, { useState, useEffect } from "react";
import StarRatingComponent from "react-star-rating-component";
import { makeStyles } from "@mui/styles";
import Header from "../../components/header";
import Footer from "../../components/footer";

// Forbidden/profanity words list (You can extend this list as needed)
const forbiddenWords = ["badword1", "badword2", "badword3"];

const useStyles = makeStyles({
  feedbackContainer: {
    width: "60%",
    minHeight: "30pc !important",
    margin: "0 auto",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    fontFamily: "'Arial', sans-serif",
  },
  feedbackForm: {
    marginBottom: "30px",
  },
  formGroup: {
    marginBottom: "20px",
  },
  title: {
    marginBottom: "10px",
    fontSize: "18px",
    color: "#333",
  },
  commentBox: {
    width: "100%",
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ddd",
    fontSize: "14px",
    resize: "vertical",
  },
  reportLabel: {
    display: "flex",
    alignItems: "center",
    fontSize: "14px",
    color: "#333",
  },
  reportSelect: {
    marginTop: "10px",
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ddd",
    fontSize: "14px",
    width: "100%",
  },
  submitButton: {
    padding: "10px 20px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
    "&:hover": {
      backgroundColor: "#0056b3",
    },
  },
  removeButton: {
    padding: "10px 20px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
    "&:hover": {
      backgroundColor: "#c82333",
    },
    marginTop: "20px",
  },
  feedbackList: {
    marginTop: "20px",
  },
  feedbackItem: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    marginBottom: "10px",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
  },
  feedbackText: {
    margin: "5px 0",
    fontSize: "14px",
    color: "#555",
  },
  errorMessage: {
    color: "red",
    fontSize: "14px",
    marginBottom: "10px",
  },
});

const MIN_WORD_COUNT = 2;
const MAX_WORD_COUNT = 50;

const containsForbiddenWords = (text) => {
  return forbiddenWords.some((word) =>
    text.toLowerCase().includes(word.toLowerCase())
  );
};

const validateComment = (text) => {
  // Check for forbidden/profane words
  if (containsForbiddenWords(text)) {
    return "Your comment contains inappropriate language.";
  }

  // Check comment length
  if (text.trim().length < 5) {
    return "Comment should be at least 5 characters long.";
  }

  // Check comment length for maximum limit
  if (text.length > 300) {
    return "Comment should not exceed 300 characters.";
  }

  // Check word count
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount < MIN_WORD_COUNT) {
    return `Comment should be at least ${MIN_WORD_COUNT} words long.`;
  }

  if (wordCount > MAX_WORD_COUNT) {
    return `Comment should not exceed ${MAX_WORD_COUNT} words.`;
  }

  return ""; // No errors
};

const Feedback = () => {
  const classes = useStyles();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [report, setReport] = useState(false);
  const [reportType, setReportType] = useState("");
  const [feedbackList, setFeedbackList] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0); // Store the last submitted timestamp

  // Load feedback from localStorage when component mounts
  useEffect(() => {
    const savedFeedback = localStorage.getItem("feedbackList");
    if (savedFeedback) {
      const parsedFeedback = JSON.parse(savedFeedback);
      setFeedbackList(parsedFeedback);
      calculateAverageRating(parsedFeedback); // Calculate average rating
    }
  }, []);

  // Handle star rating change
  const onStarClick = (nextValue) => {
    setRating(nextValue);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Clear any previous errors
    setError("");

    // Cooldown check (1 minute)
    const currentTime = Date.now();
    if (currentTime - lastSubmittedAt < 60000) {
      setError("You can only submit feedback once every minute.");
      return;
    }

    // Validate comment
    const commentError = validateComment(comment);
    if (commentError) {
      setError(commentError);
      return;
    }

    // Check if rating is provided
    if (rating === 0) {
      setError("Please provide a rating before submitting.");
      return;
    }

    // If "Report" is checked, ensure a report type is selected
    if (report && !reportType) {
      setError("Please select a report type.");
      return;
    }

    // Set submitting state to true to disable button
    setIsSubmitting(true);

    const newFeedback = {
      rating,
      comment: comment.trim(),
      report,
      reportType: report ? reportType : null,
    };

    const updatedFeedbackList = [...feedbackList, newFeedback];
    setFeedbackList(updatedFeedbackList);

    // Save feedback to localStorage
    localStorage.setItem("feedbackList", JSON.stringify(updatedFeedbackList));

    // Recalculate average rating
    calculateAverageRating(updatedFeedbackList);

    // Clear the form fields after submission
    setRating(0);
    setComment("");
    setReport(false);
    setReportType("");

    // Reset submitting state
    setIsSubmitting(false);
    setLastSubmittedAt(currentTime); // Store the current time as the last submission time
  };

  // Handle removing all feedback
  const handleRemoveFeedback = () => {
    setFeedbackList([]); // Clear the feedback list in state
    localStorage.removeItem("feedbackList"); // Remove feedback from localStorage
    setAverageRating(0); // Reset average rating
  };

  // Function to calculate average rating
  const calculateAverageRating = (feedbacks) => {
    if (feedbacks.length === 0) {
      setAverageRating(0);
      return;
    }
    const totalRating = feedbacks.reduce(
      (sum, feedback) => sum + feedback.rating,
      0
    );
    const avgRating = totalRating / feedbacks.length;
    setAverageRating(avgRating.toFixed(1)); // Set to 1 decimal place
  };

  return (
    <>
      <Header />
      <div className={classes.feedbackContainer}>
        {/* Display combined average rating */}
        <div className={classes.formGroup}>
          <h3 className={classes.title}>Combined Average Rating:</h3>
          <StarRatingComponent
            name="averageRating"
            starCount={5}
            value={parseFloat(averageRating)}
            editing={false} // Non-editable
            starColor="#FFD700"
            emptyStarColor="#DDDDDD"
          />
          <p>{averageRating} / 5</p>
        </div>

        {/* Error message display */}
        {error && <p className={classes.errorMessage}>{error}</p>}

        <form onSubmit={handleSubmit} className={classes.feedbackForm}>
          <div className={classes.formGroup}>
            <h3 className={classes.title}>Rate Us:</h3>
            <StarRatingComponent
              name="rate1"
              starCount={5}
              value={rating}
              onStarClick={onStarClick}
              starColor="#FFD700"
              emptyStarColor="#DDDDDD"
            />
          </div>
          <div className={classes.formGroup}>
            <h3 className={classes.title}>Leave a Comment:</h3>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your feedback here..."
              rows="4"
              cols="50"
              className={classes.commentBox}
              maxLength="300" // Enforce a maximum character limit
            />
          </div>
          <div className={classes.formGroup}>
            <h3 className={classes.title}>Report an Issue:</h3>
            <label className={classes.reportLabel}>
              <input
                type="checkbox"
                checked={report}
                onChange={(e) => setReport(e.target.checked)}
                className={classes.reportCheckbox}
              />
              <span>Report</span>
            </label>
            {report && (
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className={classes.reportSelect}
              >
                <option value="">Select an issue</option>
                <option value="Bug">Bug</option>
                <option value="Content Issue">Content Issue</option>
                <option value="Other">Other</option>
              </select>
            )}
          </div>
          <button
            type="submit"
            className={classes.submitButton}
            disabled={isSubmitting} // Disable button while submitting
          >
            Submit Feedback
          </button>
        </form>

        <div className={classes.feedbackList}>
          <h3 className={classes.title}>Submitted Feedback</h3>
          {feedbackList.length > 0 ? (
            <>
              {feedbackList.map((feedback, index) => (
                <div key={index} className={classes.feedbackItem}>
                  <p className={classes.feedbackText}>
                    Rating: {feedback.rating} / 5
                  </p>
                  <p className={classes.feedbackText}>
                    Comment: {feedback.comment}
                  </p>
                  <p className={classes.feedbackText}>
                    Report:{" "}
                    {feedback.report ? `Yes (${feedback.reportType})` : "No"}
                  </p>
                </div>
              ))}
              {/* Remove Button */}
              <button
                className={classes.removeButton}
                onClick={handleRemoveFeedback}
              >
                Remove All Feedback
              </button>
            </>
          ) : (
            <p className={classes.feedbackText}>No feedback submitted yet.</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Feedback;
