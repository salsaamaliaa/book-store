import { Card } from "flowbite-react";
import { Link } from "react-router-dom";

function getProxiedImage(url) {
  if (!url) return "";
  return `https://images.weserv.nl/?url=${encodeURIComponent(url)}`;
}
export default function CardComp({ item }) {
  const genre = item.category?.name || item._categoryLabel || "Umum";
  return (
    <Link to={`/books/category/${encodeURIComponent(genre)}`}>
      <Card
        className="max-w-sm"
        imgAlt={genre}
        imgSrc={getProxiedImage(item.cover_image)}
      >
        <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {genre}
        </h5>
      </Card>
    </Link>
  );
}