import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const BooksContext = createContext();

const BookContext = ({ children }) => {



     const [sroredBook, setStoredBook] = useState([])
     const [wishList,setWishList] = useState([])

    
    const marksAsRead = (book)=> {
        const isExestBook = sroredBook.find(bookk => bookk.bookId === book.bookId)
        if(isExestBook){
            toast.error('The book is alrady exist')
        }
        else{
            setStoredBook([...sroredBook,book])
            toast.success(`${book.bookName}is alrady exit`)
        }
        console.log(sroredBook);
    }
     
    
    // const handleWislist = (book)=> {
    //       const isExistInRead = sroredBook.find(
    //     b => b.bookId === book.bookId
    // );

    // if (isExistInRead) {
    //     toast.error('Already in read list');
    //     return;
    // }
    //     const isExestBook = wishlist.find(bookk => bookk.bookId === book.bookId)
    //     if(isExestBook){
    //         toast('The book is alrady exist')
    //     }
    //     else{
    //         setWishlist([...wishlist,book])
    //         toast(`${book.bookName}is alrady exit`)
    //     }
    //     console.log(wishlist);
    // }
    const handleWishList = (book) => {
   

    const isExistInReadList = sroredBook.find(
      (b) => b.bookId === book.bookId,
    );

    if (isExistInReadList) {
      toast.error("This book is already in read list");
      return;
    }

    const isExistBook = wishList.find(
      (book) => book.bookId === book.bookId,
    );

    if (isExistBook) {
      toast.error("The book is already exist");
    } else {
      setWishList([...wishList, book]);
      toast.success(`${book.bookName} is added to wish list`);
    }

    console.log(book,  "book");
  };

    const data = {
        marksAsRead,
        sroredBook,
        setStoredBook,
        wishList,
        setWishList,
        handleWishList
        
    };
   

    return (
        <BooksContext.Provider value={data}>
            {children}
        </BooksContext.Provider>
    );
};

export default BookContext;