const NewsCard = ({ title, image, description, url }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition">
      <img
        src={image || "https://via.placeholder.com/400"}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="font-bold text-lg mb-2">{title}</h2>
        <p className="text-gray-600 text-sm mb-3">
          {description?.slice(0, 100)}...
        </p>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="text-blue-500 font-semibold"
        >
          Read More →
        </a>
      </div>
    </div>
  );
};

export default NewsCard;