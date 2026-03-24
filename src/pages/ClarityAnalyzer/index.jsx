import React, { useState } from "react";
import axios from "axios";
import Header from "../../components/header";
import Footer from "../../components/footer";
import jsPDF from "jspdf";

const ImageAnalysis = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const addNotification = (message) => {
    setNotifications((prev) => [...prev, message]);
    try {
      const storedNotifications =
        JSON.parse(localStorage.getItem("notifications")) || [];
      storedNotifications.push(message);
      localStorage.setItem(
        "notifications",
        JSON.stringify(storedNotifications)
      );
    } catch (err) {
      console.error("Error updating localStorage notifications:", err);
    }

    // Dispatch an event to update notifications globally
    window.dispatchEvent(new Event("notifications-updated"));
  };
  const onFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };
  const onFileUpload = async () => {
    if (!selectedFile) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("image", selectedFile);

    setLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const response = await axios.post(
        "http://localhost:5001/analyze-image", // Make sure this URL matches the Flask endpoint
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setAnalysisResult(response.data);
    } catch (err) {
      console.error(err);
      setError("Error occurred while analyzing the image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const generatePDF = () => {
    if (!analysisResult || !selectedFile) {
      alert("No analysis result or image available to generate a PDF.");
      return;
    }

    const doc = new jsPDF({ unit: "mm", format: "letter" });

    doc.setFontSize(16);
    doc.text("Image Analysis Report", 20, 20);

    doc.setFontSize(12);
    let yOffset = 30;

    const reader = new FileReader();
    reader.onload = (event) => {
      const imgData = event.target.result;
      const imgWidth = 100; // Set fixed width for the image
      const imgHeight = (imgWidth * 75) / 100; // Maintain aspect ratio
      doc.addImage(imgData, "JPEG", 20, yOffset, imgWidth, imgHeight);

      yOffset += imgHeight + 10;
      doc.text(
        `Height: ${analysisResult.pixel_analysis.height}px`,
        20,
        yOffset
      );
      yOffset += 10;
      doc.text(`Width: ${analysisResult.pixel_analysis.width}px`, 20, yOffset);
      yOffset += 10;
      doc.text(
        `Mean Pixel Value: ${analysisResult.pixel_analysis.mean_pixel_value}`,
        20,
        yOffset
      );
      yOffset += 10;

      doc.save("image_analysis_report.pdf");

      // Notify user of download
      addNotification("PDF 'image_analysis_report.pdf' has been downloaded.");
    };

    reader.readAsDataURL(selectedFile);
  };
  const handleBack = () => {
    setSelectedFile(null);
    setAnalysisResult(null);
  };

  return (
    <>
      <Header notifications={notifications} />
      <div style={styles.container}>
        {!analysisResult ? (
          <>
            <h2 style={styles.heading}>Image Analysis</h2>
            <input
              type="file"
              onChange={onFileChange}
              style={styles.fileInput}
            />
            <div style={styles.buttonContainer}>
              <button
                onClick={onFileUpload}
                disabled={loading}
                style={styles.button}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    styles.buttonHover.backgroundColor)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    styles.button.backgroundColor)
                }
              >
                {loading ? "Analyzing..." : "Analyze Image"}
              </button>
            </div>
            {loading && <p style={styles.loadingText}>Analyzing...</p>}
            {error && <p style={styles.error}>{error}</p>}
          </>
        ) : (
          <>
            <img
              src={URL.createObjectURL(selectedFile)}
              alt="Selected Preview"
              style={styles.imagePreview}
            />
            <div style={styles.result}>
              <h3 style={styles.heading1}>Analysis Results:</h3>
              <p style={styles.data}>
                <strong style={styles.head}>Height:</strong>{" "}
                {analysisResult.pixel_analysis.height}
                px
              </p>
              <p style={styles.data}>
                <strong style={styles.head}>Width:</strong>{" "}
                {analysisResult.pixel_analysis.width}px
              </p>
              <p style={styles.data}>
                <strong style={styles.head}>Mean Pixel Value:</strong>{" "}
                {analysisResult.pixel_analysis.mean_pixel_value}
              </p>
              <p style={styles.data}>
                <strong style={styles.head}>
                  Standard Deviation of Pixel Value:
                </strong>{" "}
                {analysisResult.pixel_analysis.std_pixel_value}
              </p>
              <h4 style={styles.subheading}>Sharpness:</h4>
              <p style={styles.data}>
                <strong style={styles.head}>Value:</strong>{" "}
                {analysisResult.sharpness.value}
              </p>
              <p style={styles.data}>
                <strong style={styles.head}>Status:</strong>{" "}
                {analysisResult.sharpness.status}
              </p>
              <h4 style={styles.subheading}>Quality Analysis:</h4>
              <p style={styles.data}>
                <strong style={styles.head}>Approximate Quality Score:</strong>{" "}
                {analysisResult.quality_analysis.approx_quality_score}
              </p>
              <p style={styles.data}>
                <strong style={styles.head}>Status:</strong>{" "}
                {analysisResult.quality_analysis.status}
              </p>
              <h4 style={styles.subheading}>Distortion Analysis:</h4>
              <p style={styles.data}>
                <strong style={styles.head}>Laplacian Variance:</strong>{" "}
                {analysisResult.distortion_analysis.laplacian_variance}
              </p>
              <p style={styles.data}>
                <strong style={styles.head}>Status:</strong>{" "}
                {analysisResult.distortion_analysis.status}
              </p>
            </div>
            <div style={styles.buttonContainer}>
              <button
                onClick={handleBack}
                style={{
                  ...styles.backbutton,
                  backgroundColor: styles.backbutton.backgroundColor,
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "#d32f2f"; // Hover color
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor =
                    styles.backbutton.backgroundColor;
                }}
              >
                Back
              </button>

              <button
                onClick={generatePDF}
                style={{ ...styles.button, marginLeft: "16px" }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    styles.buttonHover.backgroundColor)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    styles.button.backgroundColor)
                }
              >
                Download PDF Report
              </button>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "24px",
    color: "#333",
    minHeight: "78vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  heading: {
    fontSize: "40px",
    color: "#61dafb",
    padding: "10px",
  },
  fileInput: {
    marginBottom: "24px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    backgroundColor: "#ffffff",
    fontSize: "16px",
    cursor: "pointer",
  },
  button: {
    padding: "12px 24px",
    fontSize: "18px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s ease-in-out",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    margin: "0 7px 20px 0", // Adjust margin to space out buttons
  },
  backbutton: {
    padding: "12px 24px",
    borderRadius: "8px",
    backgroundColor: "#f44336", // Default button color
    color: "white",
    fontSize: "18px",
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s ease-in", // Smooth transition
  },
  buttonDisabled: {
    backgroundColor: "#c0c0c0",
    cursor: "not-allowed",
  },
  buttonHover: {
    backgroundColor: "#0056b3",
    transition: "all 0.3s ease-in",
    transform: "scale(1.1)", // Slightly increases the size
  },
  loadingText: {
    marginTop: "16px",
    fontSize: "18px",
    color: "#007bff",
    fontWeight: "600",
  },
  error: {
    color: "#e74c3c",
    marginTop: "16px",
    fontWeight: "600",
  },
  result: {
    borderRadius: "12px",
    boxShadow: "0 6px 12px rgba(0,0,0,0.3)",
    border: "1px solid #ddd",
    marginTop: "20px",
    marginLeft: "10px",
    textAlign: "left",
    display: "inline-block",
    maxWidth: "100%",
    padding: "5px",
  },
  imagePreview: {
    marginTop: "20px",
    maxWidth: "100%",
    height: "auto",
    borderRadius: "12px",
    boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
    border: "1px solid #ddd",
  },

  buttonContainer: {
    marginTop: "2rem",
  },
  heading1: {
    fontSize: "24px",
    color: "#61dafb",
  },
  data: {
    color: "white",
  },
  head: {
    color: "#61dafb",
  },
  subheading: {
    color: "#61dafb",
  },
};

export default ImageAnalysis;
