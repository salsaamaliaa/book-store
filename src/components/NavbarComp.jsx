import {
  Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle,
} from "flowbite-react";
import { FaBookOpen } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import { FiShoppingCart } from "react-icons/fi";

export default function NavbarComp() {
  const { cart } = useContext(CartContext);

  return (
    <Navbar fluid rounded>
      <Link to="/">
        <NavbarBrand>
          <FaBookOpen className="mr-3 h-6 w-6 text-cyan-500" />
          <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
            Book Store
          </span>
        </NavbarBrand>
      </Link>

      <div className="flex md:order-2 items-center gap-2">
        <div className="relative">
        
         <Link to="/cart" className="relative">
                    <FiShoppingCart className="text-2xl text-gray-700" />
                    <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                        {cart.length}
                    </span>
                </Link>
        </div>
        <NavbarToggle />
      </div>

      <NavbarCollapse>
        <Link to="/"><NavbarLink>Beranda</NavbarLink></Link> 
        <span>|</span>
        <Link to="/books"><NavbarLink>Semua Buku</NavbarLink></Link>
      </NavbarCollapse>
    </Navbar>
  );
}