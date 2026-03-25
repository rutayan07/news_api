const API_KEY = "4503a4a0612941ae9e7b40584bb7da5c";

export const fetchNews = async (category) => {
  let url = "";

  switch (category) {
    case "world":
      url = `https://newsapi.org/v2/top-headlines?category=general&language=en&apiKey=${API_KEY}`;
      break;
    case "national":
      url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=${API_KEY}`;
      break;
    case "odisha":
      url = `https://newsapi.org/v2/everything?q=odisha&apiKey=${API_KEY}`;
      break;
    case "tech":
      url = `https://newsapi.org/v2/top-headlines?category=technology&apiKey=${API_KEY}`;
      break;
    case "science":
      url = `https://newsapi.org/v2/top-headlines?category=science&apiKey=${API_KEY}`;
      break;
    default:
      url = `https://newsapi.org/v2/top-headlines?apiKey=${API_KEY}`;
  }

  const res = await fetch(url);
  const data = await res.json();
  return data.articles;
};