import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Books from "../pages/Books";
import Template from "../Template";
import CategoryBooks from "../pages/CategoryBooks";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Template />,
    children: [
      { path: "/",                       
        element: <App /> 
      },
      { path: "/books",                  
        element: <Books /> 
      },
      { path: "/books/category/:genre",  
        element: <CategoryBooks /> 
      },
      { path: "/cart",                   
        element: <Cart /> 
      },
      { path: "/checkout",              
        element: <Checkout /> 
      },
    ],
  },
]);