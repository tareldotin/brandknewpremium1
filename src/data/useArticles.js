
import { useEffect, useState } from "react";
import { getAllArticles } from "./articleStore";

export default function useArticles() {
  const [articles, setArticles] = useState(() => getAllArticles());

  useEffect(() => {
    const refreshArticles = () => {
      setArticles(getAllArticles());
    };

    window.addEventListener("articlesUpdated", refreshArticles);
    window.addEventListener("storage", refreshArticles);

    return () => {
      window.removeEventListener("articlesUpdated", refreshArticles);
      window.removeEventListener("storage", refreshArticles);
    };
  }, []);

  return articles;
}
