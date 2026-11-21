
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ImagePlus,
  Send,
  Save,
  ArrowLeft,
  Eye
} from "lucide-react";

const categories = [
  "Lifestyle",
  "Design",
  "Culture",
  "Wellness"
];

export default function Write() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("Lifestyle");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const createSlug = (value) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const getUserArticles = () => {
    try {
      return JSON.parse(
        localStorage.getItem("brandknew-user-articles") || "[]"
      );
    } catch {
      return [];
    }
  };

  const buildArticle = (status) => {
    const paragraphs = content
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);

    return {
      id: Date.now(),
      slug: `${createSlug(title)}-${Date.now()}`,
      title: title.trim(),
      excerpt: excerpt.trim(),
      author: author.trim(),
      category,
      image: image.trim() ||
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200",
      content: paragraphs,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      }),
      readTime: `${Math.max(
        1,
        Math.ceil(content.trim().split(/\s+/).length / 200)
      )} min read`,
      featured: false,
      status
    };
  };

  const saveDraft = () => {
    if (!title.trim()) {
      setMessage("Add a title before saving your draft.");
      return;
    }

    const drafts = JSON.parse(
      localStorage.getItem("brandknew-drafts") || "[]"
    );

    const draft = buildArticle("draft");

    const newArticle = buildArticle("published");

const existing = JSON.parse(
  localStorage.getItem("brandknew-user-articles") || "[]"
);

localStorage.setItem(
  "brandknew-user-articles",
  JSON.stringify([newArticle, ...existing])
);

window.dispatchEvent(new Event("articlesUpdated"));

navigate(`/article/${newArticle.slug}`);

    setMessage("Your draft has been saved.");
  };

  const publishArticle = (event) => {
    event.preventDefault();

    if (!title.trim() || !excerpt.trim() || !author.trim() || !content.trim()) {
      setMessage("Please complete all required fields.");
      return;
    }

    if (content.trim().split(/\s+/).length < 30) {
      setMessage("Your story needs at least 30 words before publishing.");
      return;
    }

    const newArticle = buildArticle("published");
    const existing = getUserArticles();

    localStorage.setItem(
      "brandknew-user-articles",
      JSON.stringify([newArticle, ...existing])
    );

    window.dispatchEvent(new Event("articlesUpdated"));

    navigate(`/article/${newArticle.slug}`);
  };

  return (
    <section className="write-page">
      <div className="container write-container">

        <div className="write-topbar">
          <button
            className="write-back"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={15} /> Back
          </button>

          <span className="write-brand-label">
            BRANDKNEW EDITORIAL STUDIO
          </span>
        </div>

        <div className="write-heading">
          <span className="eyebrow">Your voice matters</span>
          <h1>Write a story.</h1>
          <p>
            Every meaningful story begins with an idea.
            Give yours a place to live.
          </p>
        </div>

        <form className="write-form" onSubmit={publishArticle}>

          <div className="write-main">
            <div className="form-group">
              <label htmlFor="article-title">Story title *</label>

              <input
                id="article-title"
                className="form-control write-title-input"
                placeholder="Give your story a title..."
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="article-excerpt">Short introduction *</label>

              <textarea
                id="article-excerpt"
                className="form-control write-excerpt-input"
                placeholder="A short introduction that makes people want to read..."
                value={excerpt}
                onChange={(event) => setExcerpt(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="article-content">Your story *</label>

              <textarea
                id="article-content"
                className="form-control write-content-input"
                placeholder={
                  "Start writing here...\n\nSeparate paragraphs with a blank line."
                }
                value={content}
                onChange={(event) => setContent(event.target.value)}
                required
              />

              <div className="editor-word-count">
                {content.trim()
                  ? content.trim().split(/\s+/).length
                  : 0}{" "}
                words
              </div>
            </div>

            <div className="write-preview-note">
              <Eye size={17} />
              <span>
                Your story will appear as an editorial article
                when published.
              </span>
            </div>
          </div>

          <aside className="write-sidebar">
            <div className="write-sidebar-card">
              <h3>Story details</h3>

              <div className="form-group">
                <label htmlFor="article-author">Author name *</label>

                <input
                  id="article-author"
                  className="form-control"
                  placeholder="Your name"
                  value={author}
                  onChange={(event) => setAuthor(event.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="article-category">Category</label>

                <select
                  id="article-category"
                  className="form-control"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="article-image">Cover image URL</label>

                <div className="image-url-input">
                  <ImagePlus size={17} />

                  <input
                    id="article-image"
                    className="form-control"
                    placeholder="Paste image URL"
                    value={image}
                    onChange={(event) => setImage(event.target.value)}
                  />
                </div>
              </div>

              {image && (
                <div className="write-image-preview">
                  <img
                    src={image}
                    alt="Cover preview"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              )}

              <div className="write-publish-actions">
                <button
                  type="button"
                  className="btn btn-outline write-save-button"
                  onClick={saveDraft}
                >
                  <Save size={15} /> Save draft
                </button>

                <button
                  type="submit"
                  className="btn write-publish-button"
                >
                  Publish story <Send size={15} />
                </button>
              </div>

              {message && (
                <p className="write-message" role="status">
                  {message}
                </p>
              )}
            </div>

            <div className="write-guidelines">
              <span className="eyebrow">A little guidance</span>
              <h4>Write with intention.</h4>
              <p>
                Choose a clear headline, introduce your idea
                thoughtfully and give every paragraph room to breathe.
              </p>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
