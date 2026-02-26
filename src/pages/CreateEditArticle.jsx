import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createArticle,
  updateArticle,
  getArticleById,
} from "../api/articleApi";
import { improveContent, generateSummary, suggestTags } from "../api/aiApi";

const CATEGORIES = ["Tech", "AI", "Backend", "Frontend", "DevOps"];

const CreateEditArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "Tech",
    tags: "",
    summary: "",
  });
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState("");

  useEffect(() => {
    if (isEdit) {
      getArticleById(id).then((res) => {
        const a = res.data;
        setForm({
          title: a.title,
          content: a.content,
          category: a.category,
          tags: a.tags,
          summary: a.summary,
        });
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await updateArticle(id, form);
      } else {
        await createArticle(form);
      }
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Error saving article");
    }
  };

  const handleImprove = async () => {
    setAiLoading(true);
    setAiMessage("");
    try {
      const res = await improveContent({
        content: form.content,
        title: form.title,
      });
      setForm({ ...form, content: res.data.improvedContent });
      setAiMessage("✅ Content improved!");
    } catch (err) {
      setAiMessage("❌ AI error. Try again.");
    }
    setAiLoading(false);
  };

  const handleSummary = async () => {
    setAiLoading(true);
    setAiMessage("");
    try {
      const res = await generateSummary({ content: form.content });
      setForm({ ...form, summary: res.data.summary });
      setAiMessage("✅ Summary generated!");
    } catch (err) {
      setAiMessage("❌ AI error. Try again.");
    }
    setAiLoading(false);
  };

  const handleTags = async () => {
    setAiLoading(true);
    setAiMessage("");
    try {
      const res = await suggestTags({ content: form.content });
      setForm({ ...form, tags: res.data.tags });
      setAiMessage("✅ Tags suggested!");
    } catch (err) {
      setAiMessage("❌ AI error. Try again.");
    }
    setAiLoading(false);
  };

  return (
    <div style={styles.container}>
      <h2>{isEdit ? "Edit Article" : "Create New Article"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          style={styles.input}
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />

        <select
          style={styles.input}
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

        <textarea
          style={{ ...styles.input, height: "250px", resize: "vertical" }}
          placeholder="Write your article content here..."
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />

        {/* AI Buttons */}
        <div style={styles.aiRow}>
          <button
            type="button"
            onClick={handleImprove}
            style={styles.aiBtn}
            disabled={aiLoading}
          >
            {aiLoading ? "⏳ Loading..." : "🤖 Improve with AI"}
          </button>
          <button
            type="button"
            onClick={handleSummary}
            style={styles.aiBtn}
            disabled={aiLoading}
          >
            {aiLoading ? "⏳ Loading..." : "📝 Generate Summary"}
          </button>
          <button
            type="button"
            onClick={handleTags}
            style={styles.aiBtn}
            disabled={aiLoading}
          >
            {aiLoading ? "⏳ Loading..." : "🏷️ Suggest Tags"}
          </button>
        </div>
        {aiMessage && <p style={styles.aiMsg}>{aiMessage}</p>}

        <input
          style={styles.input}
          placeholder="Tags (comma separated)"
          value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
        />

        <textarea
          style={{ ...styles.input, height: "80px", resize: "vertical" }}
          placeholder="Summary"
          value={form.summary}
          onChange={(e) => setForm({ ...form, summary: e.target.value })}
        />

        <button style={styles.submitBtn} type="submit">
          {isEdit ? "✏️ Update Article" : "🚀 Publish Article"}
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: { maxWidth: "800px", margin: "0 auto", padding: "32px 16px" },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "1px solid #ddd",
    boxSizing: "border-box",
    fontSize: "15px",
    fontFamily: "inherit",
  },
  aiRow: { display: "flex", gap: "12px", margin: "16px 0", flexWrap: "wrap" },
  aiBtn: {
    padding: "10px 18px",
    background: "#7c6af7",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
  aiMsg: { color: "green", fontWeight: "bold", marginBottom: "8px" },
  submitBtn: {
    width: "100%",
    padding: "12px",
    background: "#1e1e2e",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "8px",
  },
};

export default CreateEditArticle;
