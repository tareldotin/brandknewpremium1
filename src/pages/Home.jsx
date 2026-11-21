
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ArticleCard from "../components/ArticleCard";
import Newsletter from "../components/Newsletter";
import useArticles from "../data/useArticles";


export default function Home() {
  const articles = useArticles();

  const featuredArticle =
    articles.find((article) => article.featured) || articles[0];

  const latestArticles = articles
    .filter((article) => article.id !== featuredArticle?.id)
    .slice(0, 3);

  const categories = [
    {
      name: "Lifestyle",
      description: "Ideas for living more intentionally."
    },
    {
      name: "Design",
      description: "The beauty of thoughtful creativity."
    },
    {
      name: "Culture",
      description: "People, perspectives and everything between."
    },
    {
      name: "Wellness",
      description: "A more considered approach to wellbeing."
    }
  ];

  return (
    <main>
      <section className="home-hero">
        <div className="container home-hero-inner">
          <div className="home-hero-copy">
            <span className="eyebrow">An independent editorial space</span>
            <h1>
              Stories that
              <br />
              make you <em>think.</em>
            </h1>
            <p>
              A thoughtful collection of ideas, perspectives
              and inspiration for a life well observed.
            </p>

            <div className="home-hero-actions">
              <Link to="/explore" className="btn">
                Explore stories <ArrowUpRight size={16} />
              </Link>
              <Link to="/about" className="text-link">
                Discover Brandknew
              </Link>
            </div>
          </div>

          <div className="home-hero-visual">
            <img
              src={featuredArticle?.image}
              alt={featuredArticle?.title || "Editorial inspiration"}
            />
            <div className="hero-image-caption">
              <span>THE ART OF DISCOVERY</span>
              <span>BRANDKNEW JOURNAL</span>
            </div>
          </div>
        </div>
      </section>

      {featuredArticle && (
        <section className="editor-pick section-padding">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Handpicked for you</span>
                <h2>Editor's pick</h2>
              </div>
              <Link to="/explore" className="text-link">
                All stories <ArrowRight size={15} />
              </Link>
            </div>

            <div className="editor-pick-card">
              <div className="editor-pick-image">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                />
              </div>

              <div className="editor-pick-content">
                <span className="article-category">
                  {featuredArticle.category}
                </span>
                <h3>{featuredArticle.title}</h3>
                <p>{featuredArticle.excerpt}</p>

                <div className="article-meta">
                  <span>By {featuredArticle.author}</span>
                  <span>{featuredArticle.readTime}</span>
                </div>

                <Link
                  to={`/article/${featuredArticle.slug}`}
                  className="btn"
                >
                  Read the story <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="latest-stories section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Fresh perspectives</span>
              <h2>Latest stories</h2>
            </div>
            <Link to="/explore" className="text-link">
              View all stories <ArrowRight size={15} />
            </Link>
          </div>

          <div className="article-grid">
            {latestArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="home-categories section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Find your interest</span>
              <h2>Explore by category</h2>
            </div>
          </div>

          <div className="category-grid">
            {categories.map((category, index) => (
              <Link
                key={category.name}
                to={`/explore?category=${category.name}`}
                className="category-card"
              >
                <span className="category-number">
                  0{index + 1}
                </span>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-more-stories section-padding">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Keep discovering</span>
              <h2>More to explore</h2>
            </div>
          </div>

          <div className="article-grid">
            {articles.slice(4, 7).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
