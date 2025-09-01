import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function News() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const responseIndia = await fetch(
          "https://newsapi.org/v2/everything?q=finance OR stock OR market&language=en&domains=livemint.com,moneycontrol.com,economictimes.indiatimes.com&sortBy=publishedAt&pageSize=10&apiKey=b4a4a5215b2c445799c9f4901d073bd5"
        );
        const responseUSA = await fetch(
          "https://newsapi.org/v2/everything?q=finance OR stock OR market&language=en&domains=cnbc.com,bloomberg.com,wsj.com&sortBy=publishedAt&pageSize=10&apiKey=b4a4a5215b2c445799c9f4901d073bd5"
        );
        const dataIndia = await responseIndia.json();
        const dataUSA = await responseUSA.json();
        const combinedArticles = [
          ...(dataIndia.articles || []),
          ...(dataUSA.articles || []),
        ];
        if (combinedArticles.length > 0) {
          setArticles(combinedArticles);
        } else {
          setArticles([]);
        }
      } catch (error) {
        console.error("Error fetching news:", error);
        setArticles([]);
      }
      setLoading(false);
    };

    fetchNews();
    const interval = setInterval(fetchNews, 300000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (articles.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % articles.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [articles]);

  if (loading)
    return (
      <h2 style={{ textAlign: "center", color: "#05626e" }}>
        Loading market news...
      </h2>
    );

  return (
    <div className="news-container" style={{ padding: "20px" }}>
      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "8px 16px",
          backgroundColor: "#05626e",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ← Back to Dashboard
      </button>

      <h1
        style={{
          marginBottom: "20px",
          textAlign: "center",
          color: "#05626e",
        }}
      >
        Market News
      </h1>

      {articles.length === 0 ? (
        <h3 style={{ textAlign: "center", color: "#05626e" }}>
          ⚠️ No news available right now. Please try again later.
        </h3>
      ) : (
        <div
          className="news-card"
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            background: "#fff",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          {articles[currentIndex].urlToImage && (
            <img
              src={articles[currentIndex].urlToImage}
              alt={articles[currentIndex].title}
              style={{
                width: "100%",
                height: "250px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
          )}
          <h3
            style={{ margin: "10px 0", fontSize: "20px", color: "#05626e" }}
          >
            {articles[currentIndex].title}
          </h3>
          <p style={{ fontSize: "15px", color: "#444" }}>
            {articles[currentIndex].description ||
              "Click below to read full article"}
          </p>
          <a
            href={articles[currentIndex].url}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              padding: "8px 12px",
              backgroundColor: "#05626e",
              color: "#fff",
              borderRadius: "5px",
              fontSize: "14px",
              textDecoration: "none",
              marginTop: "10px",
            }}
          >
            Read More
          </a>
        </div>
      )}
    </div>
  );
}

export default News;
