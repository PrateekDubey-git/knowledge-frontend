import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllArticles } from "../api/articleApi";

const CATEGORIES = ["All", "Tech", "AI", "Backend", "Frontend", "DevOps"];

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetchArticles();
  }, [search, category]);

  const fetchArticles = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (category && category !== "All") params.category = category;
      const res = await getAllArticles(params);
      setArticles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📚 Knowledge Hub</h1>

      <div style={styles.filterRow}>
        <input
          style={styles.search}
          placeholder="🔍 Search articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div style={styles.categories}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat === "All" ? "" : cat)}
              style={{
                ...styles.catBtn,
                background:
                  category === cat || (cat === "All" && !category)
                    ? "#7c6af7"
                    : "#eee",
                color:
                  category === cat || (cat === "All" && !category)
                    ? "#fff"
                    : "#333",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.grid}>
        {articles.length === 0 ? (
          <p>No articles found.</p>
        ) : (
          articles.map((article) => (
            <Link
              to={`/article/${article.id}`}
              key={article.id}
              style={styles.cardLink}
            >
              <div style={styles.card}>
                <span style={styles.category}>{article.category}</span>
                <h3 style={styles.title}>{article.title}</h3>
                <p style={styles.summary}>
                  {article.summary || "No summary available"}
                </p>
                <div style={styles.meta}>
                  <span>✍️ {article.author}</span>
                  <span>
                    {new Date(article.created_at).toLocaleDateString()}
                  </span>
                </div>
                {article.tags && (
                  <div style={styles.tags}>
                    {article.tags.split(",").map((tag) => (
                      <span key={tag} style={styles.tag}>
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: "1100px", margin: "0 auto", padding: "32px 16px" },
  heading: { fontSize: "32px", marginBottom: "24px" },
  filterRow: { marginBottom: "24px" },
  search: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "16px",
    marginBottom: "12px",
    boxSizing: "border-box",
  },
  categories: { display: "flex", gap: "8px", flexWrap: "wrap" },
  catBtn: {
    padding: "6px 16px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px",
  },
  cardLink: { textDecoration: "none", color: "inherit" },
  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    transition: "transform 0.2s",
    cursor: "pointer",
  },
  category: {
    background: "#ede9fe",
    color: "#7c6af7",
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "12px",
  },
  title: { margin: "12px 0 8px", fontSize: "18px" },
  summary: { color: "#666", fontSize: "14px", lineHeight: "1.5" },
  meta: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px",
    color: "#999",
    margin: "12px 0 8px",
  },
  tags: { display: "flex", gap: "6px", flexWrap: "wrap" },
  tag: {
    background: "#f0f0f0",
    padding: "2px 8px",
    borderRadius: "10px",
    fontSize: "12px",
  },
};

export default Home;
