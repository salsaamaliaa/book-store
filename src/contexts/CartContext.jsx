import { createContext, useState } from "react";

export const CartContext = createContext();

function parseRupiah(priceStr) {
  if (!priceStr) return 0;
  return parseInt(priceStr.replace(/\D/g, ""), 10) || 0;
}

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  function updateCart(item, qty) {
    let existing = cart.find((data) => data._id == item._id);
    if (existing) {
      setCart((prev) =>
        prev.map((data) => {
          if (data._id == item._id) return { ...data, qty: data.qty + 1 };
          return data;
        })
      );
    } else {
      let newBook = {
        _id: item._id,
        title: item.title,
        cover_image: item.cover_image,
        author: item.author?.name || "-",
        price: item.details?.price || "Rp 0",
        priceNum: parseRupiah(item.details?.price),
        qty: qty,
      };
      setCart([...cart, newBook]);
    }
  }

  function updateQtyProduct(id, type) {
    setCart((prev) =>
      prev.map((item) => {
        if (item._id == id) {
          if (type == "+") return { ...item, qty: item.qty + 1 };
          else if (item.qty > 1) return { ...item, qty: item.qty - 1 };
        }
        return item;
      })
    );
  }

  function deleteProduct(id) {
    setCart((prev) => prev.filter((item) => item._id != id));
  }

  function deleteAll() {
    setCart([]);
  }

  function totalProduct() {
    return cart.reduce((total, item) => total + item.priceNum * item.qty, 0);
  }

  function appPrice() {
    return Math.round(totalProduct() * 0.11);
  }

  function totalPrice() {
    return totalProduct() + appPrice();
  }

  return (
    <CartContext.Provider
      value={{ cart, updateCart, updateQtyProduct, deleteProduct, deleteAll, totalProduct, appPrice, totalPrice, openModal, setOpenModal }}
    >
      {children}
    </CartContext.Provider>
  );
}