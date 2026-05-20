import { Card } from "flowbite-react";

function getProxiedImage(url) {
  if (!url) return "";
  return `https://images.weserv.nl/?url=${encodeURIComponent(url)}`;
}

export default function CardCommerceComp({ item, handleOpenModal }) {
  return (
    <Card
      className="max-w-sm"
      imgAlt={item.title}
      imgSrc={getProxiedImage(item.cover_image)}
    >
      <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white line-clamp-2">
        {item.title}
      </h5>
      <p className="text-sm text-gray-500 truncate">{item.author?.name}</p>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-gray-900 dark:text-white">
          {item.details?.price || "-"}
        </span>
        <div
          onClick={() => handleOpenModal(item)}
          className="cursor-pointer rounded-lg bg-cyan-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:bg-cyan-600 dark:hover:bg-cyan-700 dark:focus:ring-cyan-800"
        >
          Add to cart
        </div>
      </div>
    </Card>
  );
}