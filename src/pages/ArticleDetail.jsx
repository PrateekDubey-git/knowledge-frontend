import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getArticleById, deleteArticle } from "../api/articleApi";
import { useAuth } from "../context/AuthContext";

const ArticleDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    getArticleById(id).then((res) => setArticle(res.data));
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Delete this article?")) {
      await deleteArticle(id);
      navigate("/dashboard");
    }
  };

  if (!article) return <p style={{ padding: "32px" }}>Loading...</p>;

  return (
    <div style={styles.container}>
      <span style={styles.category}>{article.category}</span>
      <h1 style={styles.title}>{article.title}</h1>
      <div style={styles.meta}>
        <span>✍️ {article.author}</span>
        <span>🕒 {new Date(article.created_at).toLocaleDateString()}</span>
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
      <div
        style={styles.content}
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      {user && user.id === article.author_id && (
        <div style={styles.actions}>
          <button
            onClick={() => navigate(`/edit/${article.id}`)}
            style={styles.editBtn}
          >
            Edit
          </button>
          <button onClick={handleDelete} style={styles.deleteBtn}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { maxWidth: "800px", margin: "0 auto", padding: "32px 16px" },
  category: {
    background: "#ede9fe",
    color: "#7c6af7",
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "13px",
  },
  title: { fontSize: "32px", margin: "16px 0 8px" },
  meta: {
    display: "flex",
    gap: "20px",
    color: "#999",
    fontSize: "14px",
    marginBottom: "12px",
  },
  tags: { display: "flex", gap: "6px", marginBottom: "24px" },
  tag: {
    background: "#f0f0f0",
    padding: "2px 8px",
    borderRadius: "10px",
    fontSize: "12px",
  },
  content: { lineHeight: "1.8", fontSize: "16px", color: "#333" },
  actions: { display: "flex", gap: "12px", marginTop: "32px" },
  editBtn: {
    padding: "10px 24px",
    background: "#7c6af7",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    padding: "10px 24px",
    background: "#ff4d4f",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default ArticleDetail;
