import CardList from "../components/CardList";
import { useEffect, useState } from "react";
import { Spinner } from "flowbite-react";
import FilterComp from "../components/FilterComp";
import PaginationComp from "../components/PaginationComp";

const BASE_URL = "https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const onPageChange = (page) => {
    setCurrentPage(page);
    getDataBooks(search, page);
  };

  function updateSearchValue(value) {
    setSearch(value);
    getDataBooks(value, 1);
  }

  function sortProduct(type) {
    const newBooks = [...books];
    if (type == "harga termurah") newBooks.sort((a, b) => parsePrice(a) - parsePrice(b));
    else if (type == "harga termahal") newBooks.sort((a, b) => parsePrice(b) - parsePrice(a));
    else if (type == "alfabet a-z") newBooks.sort((a, b) => a.title.localeCompare(b.title));
    else if (type == "alfabet z-a") newBooks.sort((a, b) => b.title.localeCompare(a.title));
    setBooks(newBooks);
  }

  function parsePrice(book) {
    if (!book?.details?.price) return 0;
    return parseInt(book.details.price.replace(/\D/g, ""), 10) || 0;
  }

  async function getDataBooks(keyword = "", page = 1, isInitial = false) {
    if (isInitial) setLoading(true);
    try {
      const promises = Array.from({ length: 8 }, () =>
        fetch(`${BASE_URL}/random_book${keyword ? `?keyword=${encodeURIComponent(keyword)}` : ""}`).then((r) => r.json())
      );
      const results = await Promise.all(promises);
      const valid = results.filter((b) => !b.message);
      const seen = new Set();
      const unique = valid.filter((b) => {
        if (seen.has(b._id)) return false;
        seen.add(b._id);
        return true;
      });
      setBooks(unique);
    } catch (error) {
      console.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getDataBooks("", 1, true);
  }, []);

  if (loading == true) {
    return (
      <div className="block mx-auto mt-70 w-50">
        <Spinner /> Sedang memuat data...
      </div>
    );
  }

  return (
    <>
      <h1 className="font-bold text-2xl m-15">Daftar Lengkap Buku</h1>
      <FilterComp updateSearchValue={updateSearchValue} sortProduct={sortProduct} />
      <CardList data={books} type={"book"} />
      <PaginationComp currentPage={currentPage} onPageChange={onPageChange} />
    </>
  );
}