import { useEffect, useState } from "react";
import { fetchNews } from "../services/newsService";
import NewsCard from "../components/NewsCard";
import Loader from "../components/Loader";

const Dashboard = () => {
  const [allNews, setAllNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchNews("world"),
      fetchNews("national"),
      fetchNews("tech"),
    ])
      .then(([world, national, tech]) => {
        setAllNews([...world, ...national, ...tech].slice(0, 12));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Latest News</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allNews.map((item, index) => (
          <NewsCard key={index} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;