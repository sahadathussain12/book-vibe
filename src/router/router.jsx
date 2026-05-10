// 
import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layout/MainLayout";
import Books from "../pages/books/Books";
import Homepage from "../pages/homepage/Homepage";
import Errorpage from "../pages/error/Errorpage";
import BooksDetels from "../pages/booksDetels/BooksDetels";




export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: "books",
        element: <Books />,
      },
   {
   path: "/booksDetels/:bookId",
   element: <BooksDetels />
}
    ],
    errorElement: <Errorpage />,
  },
]);