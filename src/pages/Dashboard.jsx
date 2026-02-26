import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getMyArticles, deleteArticle } from "../api/articleApi";

const Dashboard = () => {
  const [articles, setArticles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyArticles();
  }, []);

  const fetchMyArticles = async () => {
    try {
      const res = await getMyArticles();
      setArticles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this article?")) {
      await deleteArticle(id);
      fetchMyArticles();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>My Articles</h2>
        <button onClick={() => navigate("/create")} style={styles.newBtn}>
          + New Article
        </button>
      </div>

      {articles.length === 0 ? (
        <p>
          No articles yet. <Link to="/create">Create one!</Link>
        </p>
      ) : (
        articles.map((article) => (
          <div key={article.id} style={styles.card}>
            <div>
              <h3 style={styles.title}>{article.title}</h3>
              <p style={styles.meta}>
                {article.category} •{" "}
                {new Date(article.created_at).toLocaleDateString()}
              </p>
            </div>
            <div style={styles.actions}>
              <button
                onClick={() => navigate(`/edit/${article.id}`)}
                style={styles.editBtn}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(article.id)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  container: { maxWidth: "800px", margin: "0 auto", padding: "32px 16px" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },
  newBtn: {
    padding: "10px 20px",
    background: "#7c6af7",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#fff",
    padding: "16px 20px",
    borderRadius: "10px",
    marginBottom: "12px",
    boxShadow: "0 1px 6px rgba(0,0,0,0.08)",
  },
  title: { margin: "0 0 4px", fontSize: "16px" },
  meta: { color: "#999", fontSize: "13px", margin: 0 },
  actions: { display: "flex", gap: "8px" },
  editBtn: {
    padding: "6px 16px",
    background: "#7c6af7",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    padding: "6px 16px",
    background: "#ff4d4f",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Dashboard;
