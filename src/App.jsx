import BannerComp from "./components/BannerComp";
import { useEffect, useState } from "react";
import { Button } from "flowbite-react";
import { Link } from "react-router-dom";
import CardList from "./components/CardList";
import { Spinner } from "flowbite-react";
import ModalCheckoutComp from "./components/ModalCheckoutComp";
import { CartContext } from "./contexts/CartContext";
import { useContext } from "react";

const BASE_URL = "https://bukuacak-9bdcb4ef2605.herokuapp.com/api/v1";
const CATEGORIES = ["Fiction", "Business Management & Leadership", "Self-Improvement", "Science"];

export default function App() {
  const [categoryBooks, setCategoryBooks] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { openModal, setOpenModal } = useContext(CartContext);

  async function getCategoryBooks() {
    try {
      const promises = CATEGORIES.map((genre) =>
        fetch(`${BASE_URL}/random_book?genre=${encodeURIComponent(genre)}`).then((r) => r.json())
      );
      const results = await Promise.all(promises);
      const valid = results
        .filter((b) => !b.message)
        .map((b, i) => ({ ...b, _categoryLabel: CATEGORIES[i] }));
      setCategoryBooks(valid);
    } catch (error) {
      console.error(error.message);
    }
  }

  async function getDataBooks() {
    try {
      const promises = [1, 2, 3, 4].map(() =>
        fetch(`${BASE_URL}/random_book`).then((r) => r.json())
      );
      const results = await Promise.all(promises);
      setBooks(results.filter((b) => !b.message));
    } catch (error) {
      console.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getCategoryBooks();
    getDataBooks();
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
      <div className="mx-15 my-5">
        <BannerComp />
        <CardList data={categoryBooks} type={"category"} />
        <CardList data={books} type={"book"}>
          <div className="flex justify-between mt-15">
            <h1 className="text-2xl font-bold">Daftar Buku Populer</h1>
            <Link to="/books">
              <Button className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 text-white hover:bg-gradient-to-br focus:ring-cyan-300 dark:focus:ring-cyan-800">
                Selengkapnya
              </Button>
            </Link>
          </div>
        </CardList>
      </div>
      <ModalCheckoutComp openModal={openModal} handleCloseModal={() => setOpenModal(false)} />
    </>
  );
}