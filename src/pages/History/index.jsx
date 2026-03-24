import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, CircularProgress, Button } from "@mui/material";
import Header from "../../components/header";
import Footer from "../../components/footer";

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/history");
      setHistory(response.data);
    } catch (error) {
      setError("Error fetching history: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const clearHistory = async () => {
    try {
      await axios.delete("http://localhost:8000/api/delete");
      setHistory([]);
    } catch (error) {
      setError("Error clearing history: " + error.message);
    }
  };

  return (
    <>
      <Header />
      <div style={styles.box}>
        <Box style={styles.container}>
          <Typography variant="h4" style={styles.title}>
            Search History
          </Typography>
          {loading ? (
            <Box style={styles.loaderContainer}>
              <CircularProgress />
            </Box>
          ) : error ? (
            <Typography style={styles.errorText}>{error}</Typography>
          ) : (
            <>
              <ul style={styles.list}>
                {history.length > 0 ? (
                  history
                    .slice(0)
                    .reverse()
                    .map((prompt, index) => (
                      <li key={index} style={styles.listItem}>
                        <Typography variant="body1">{prompt}</Typography>
                      </li>
                    ))
                ) : (
                  <Typography style={styles.noHistory}>
                    No history found
                  </Typography>
                )}
              </ul>

              {history.length > 0 && (
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={clearHistory}
                  style={styles.clearButton}
                >
                  Clear History
                </Button>
              )}
            </>
          )}
        </Box>
      </div>
      <Footer />
    </>
  );
};

const styles = {
  box: {
    minHeight: "74vh",
  },
  container: {
    padding: "2rem",
    maxWidth: "800px",
    margin: "20px auto",
    borderRadius: "12px",
    boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#f5f5f5",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    overflow: "hidden",
  },
  title: {
    marginBottom: "1.5rem",
    color: "#333",
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "'Roboto', sans-serif",
  },
  loaderContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "60vh",
  },
  errorText: {
    color: "red",
    textAlign: "center",
  },
  list: {
    listStyleType: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    padding: "1rem",
    margin: "0.5rem 0",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
    boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  },
  noHistory: {
    textAlign: "center",
    color: "#777",
    fontStyle: "italic",
  },
  clearButton: {
    display: "block",
    margin: "1rem auto",
  },
};

export default History;
